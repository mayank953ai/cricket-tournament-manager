import { Router, type IRouter } from "express";
import { eq, count } from "drizzle-orm";
import { db, teamsTable, playersTable } from "@workspace/db";
import {
  ListTeamsResponse,
  CreateTeamBody,
  GetTeamParams,
  GetTeamResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/teams", async (req, res): Promise<void> => {
  const teams = await db.select().from(teamsTable).orderBy(teamsTable.name);

  const playerCounts = await db
    .select({ teamId: playersTable.teamId, count: count() })
    .from(playersTable)
    .groupBy(playersTable.teamId);

  const countMap = new Map(playerCounts.map(p => [p.teamId, p.count]));

  const result = teams.map(t => ({
    ...t,
    playerCount: countMap.get(t.id) ?? 0,
  }));

  res.json(ListTeamsResponse.parse(result));
});

router.post("/teams", async (req, res): Promise<void> => {
  const parsed = CreateTeamBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [team] = await db.insert(teamsTable).values(parsed.data).returning();
  res.status(201).json({ ...team, playerCount: 0 });
});

router.get("/teams/:teamId", async (req, res): Promise<void> => {
  const params = GetTeamParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [team] = await db.select().from(teamsTable).where(eq(teamsTable.id, params.data.teamId));
  if (!team) {
    res.status(404).json({ error: "Team not found" });
    return;
  }

  const players = await db.select().from(playersTable).where(eq(playersTable.teamId, team.id));

  const playersWithTeam = players.map(p => ({
    ...p,
    teamName: team.name,
    teamShortName: team.shortName,
  }));

  res.json(GetTeamResponse.parse({ ...team, players: playersWithTeam }));
});

export default router;
