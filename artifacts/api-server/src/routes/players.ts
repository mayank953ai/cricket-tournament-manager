import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, playersTable, teamsTable } from "@workspace/db";
import {
  ListPlayersResponse,
  ListPlayersQueryParams,
  CreatePlayerBody,
  GetPlayerParams,
  GetPlayerResponse,
  GetTopBatsmenResponse,
  GetTopBowlersResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

async function enrichPlayerWithTeam(player: typeof playersTable.$inferSelect) {
  const [team] = await db.select().from(teamsTable).where(eq(teamsTable.id, player.teamId));
  return {
    ...player,
    teamName: team?.name ?? "Unknown",
    teamShortName: team?.shortName ?? "???",
  };
}

router.get("/players/top-batsmen", async (req, res): Promise<void> => {
  const players = await db.select().from(playersTable).orderBy(desc(playersTable.runsScored)).limit(10);
  const teams = await db.select().from(teamsTable);
  const teamMap = new Map(teams.map(t => [t.id, t]));
  const result = players.map(p => ({
    ...p,
    teamName: teamMap.get(p.teamId)?.name ?? "Unknown",
    teamShortName: teamMap.get(p.teamId)?.shortName ?? "???",
  }));
  res.json(GetTopBatsmenResponse.parse(result));
});

router.get("/players/top-bowlers", async (req, res): Promise<void> => {
  const players = await db
    .select()
    .from(playersTable)
    .where(eq(playersTable.role, "bowler"))
    .orderBy(desc(playersTable.wicketsTaken))
    .limit(10);
  const teams = await db.select().from(teamsTable);
  const teamMap = new Map(teams.map(t => [t.id, t]));
  const result = players.map(p => ({
    ...p,
    teamName: teamMap.get(p.teamId)?.name ?? "Unknown",
    teamShortName: teamMap.get(p.teamId)?.shortName ?? "???",
  }));
  res.json(GetTopBowlersResponse.parse(result));
});

router.get("/players", async (req, res): Promise<void> => {
  const query = ListPlayersQueryParams.safeParse(req.query);
  const teams = await db.select().from(teamsTable);
  const teamMap = new Map(teams.map(t => [t.id, t]));

  let players;
  if (query.success && query.data.teamId) {
    players = await db.select().from(playersTable).where(eq(playersTable.teamId, query.data.teamId));
  } else {
    players = await db.select().from(playersTable).orderBy(playersTable.name);
  }

  const result = players.map(p => ({
    ...p,
    teamName: teamMap.get(p.teamId)?.name ?? "Unknown",
    teamShortName: teamMap.get(p.teamId)?.shortName ?? "???",
  }));
  res.json(ListPlayersResponse.parse(result));
});

router.post("/players", async (req, res): Promise<void> => {
  const parsed = CreatePlayerBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [player] = await db.insert(playersTable).values(parsed.data).returning();
  const enriched = await enrichPlayerWithTeam(player);
  res.status(201).json(enriched);
});

router.get("/players/:playerId", async (req, res): Promise<void> => {
  const params = GetPlayerParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [player] = await db.select().from(playersTable).where(eq(playersTable.id, params.data.playerId));
  if (!player) {
    res.status(404).json({ error: "Player not found" });
    return;
  }
  const enriched = await enrichPlayerWithTeam(player);
  res.json(GetPlayerResponse.parse(enriched));
});

export default router;
