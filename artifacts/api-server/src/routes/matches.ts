import { Router, type IRouter } from "express";
import { eq, and } from "drizzle-orm";
import { db, matchesTable, teamsTable, playersTable } from "@workspace/db";
import {
  ListMatchesResponse,
  ListMatchesQueryParams,
  CreateMatchBody,
  GetTodayMatchesResponse,
  GetMatchParams,
  GetMatchResponse,
  UpdateMatchScoreParams,
  UpdateMatchScoreBody,
  UpdateMatchScoreResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

async function enrichMatch(match: typeof matchesTable.$inferSelect) {
  const [team1] = await db.select().from(teamsTable).where(eq(teamsTable.id, match.team1Id));
  const [team2] = await db.select().from(teamsTable).where(eq(teamsTable.id, match.team2Id));
  return {
    ...match,
    team1Name: team1?.name ?? "Unknown",
    team1ShortName: team1?.shortName ?? "T1",
    team2Name: team2?.name ?? "Unknown",
    team2ShortName: team2?.shortName ?? "T2",
  };
}

router.get("/matches/today", async (req, res): Promise<void> => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const matches = await db.select().from(matchesTable);
  const teams = await db.select().from(teamsTable);
  const teamMap = new Map(teams.map(t => [t.id, t]));

  const todayMatches = matches
    .filter(m => {
      const d = new Date(m.scheduledAt);
      return d >= today && d < tomorrow;
    })
    .map(m => ({
      ...m,
      team1Name: teamMap.get(m.team1Id)?.name ?? "Unknown",
      team1ShortName: teamMap.get(m.team1Id)?.shortName ?? "T1",
      team2Name: teamMap.get(m.team2Id)?.name ?? "Unknown",
      team2ShortName: teamMap.get(m.team2Id)?.shortName ?? "T2",
    }));

  res.json(GetTodayMatchesResponse.parse(todayMatches));
});

router.get("/matches", async (req, res): Promise<void> => {
  const query = ListMatchesQueryParams.safeParse(req.query);
  const teams = await db.select().from(teamsTable);
  const teamMap = new Map(teams.map(t => [t.id, t]));

  let matches = await db.select().from(matchesTable).orderBy(matchesTable.scheduledAt);

  if (query.success) {
    if (query.data.status) {
      matches = matches.filter(m => m.status === query.data.status);
    }
    if (query.data.teamId) {
      matches = matches.filter(m => m.team1Id === query.data.teamId || m.team2Id === query.data.teamId);
    }
  }

  const result = matches.map(m => ({
    ...m,
    team1Name: teamMap.get(m.team1Id)?.name ?? "Unknown",
    team1ShortName: teamMap.get(m.team1Id)?.shortName ?? "T1",
    team2Name: teamMap.get(m.team2Id)?.name ?? "Unknown",
    team2ShortName: teamMap.get(m.team2Id)?.shortName ?? "T2",
  }));

  res.json(ListMatchesResponse.parse(result));
});

router.post("/matches", async (req, res): Promise<void> => {
  const parsed = CreateMatchBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [match] = await db.insert(matchesTable).values(parsed.data).returning();
  const enriched = await enrichMatch(match);
  res.status(201).json(enriched);
});

router.get("/matches/:matchId", async (req, res): Promise<void> => {
  const params = GetMatchParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [match] = await db.select().from(matchesTable).where(eq(matchesTable.id, params.data.matchId));
  if (!match) {
    res.status(404).json({ error: "Match not found" });
    return;
  }

  const [team1] = await db.select().from(teamsTable).where(eq(teamsTable.id, match.team1Id));
  const [team2] = await db.select().from(teamsTable).where(eq(teamsTable.id, match.team2Id));

  const xi1Ids = (match.team1PlayingXI as number[]) ?? [];
  const xi2Ids = (match.team2PlayingXI as number[]) ?? [];

  const allPlayers = await db.select().from(playersTable);
  const teamMap = new Map([[team1?.id ?? 0, team1], [team2?.id ?? 0, team2]]);

  const enrichPlayer = (p: typeof playersTable.$inferSelect) => ({
    ...p,
    teamName: teamMap.get(p.teamId)?.name ?? "Unknown",
    teamShortName: teamMap.get(p.teamId)?.shortName ?? "???",
  });

  const team1PlayingXI = allPlayers.filter(p => xi1Ids.includes(p.id)).map(enrichPlayer);
  const team2PlayingXI = allPlayers.filter(p => xi2Ids.includes(p.id)).map(enrichPlayer);

  const overByOver = (match.overByOver as Array<{
    overNumber: number; runs: number; wickets: number; deliveries: string[]; bowlerName: string;
  }>) ?? [];

  const detail = {
    ...match,
    team1Name: team1?.name ?? "Unknown",
    team1ShortName: team1?.shortName ?? "T1",
    team2Name: team2?.name ?? "Unknown",
    team2ShortName: team2?.shortName ?? "T2",
    team1PlayingXI,
    team2PlayingXI,
    overByOver,
    currentBatsmen: [],
    currentBowler: null,
  };

  res.json(GetMatchResponse.parse(detail));
});

router.patch("/matches/:matchId/score", async (req, res): Promise<void> => {
  const params = UpdateMatchScoreParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateMatchScoreBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData: Record<string, unknown> = {};
  if (parsed.data.team1Score !== undefined) updateData.team1Score = parsed.data.team1Score;
  if (parsed.data.team1Wickets !== undefined) updateData.team1Wickets = parsed.data.team1Wickets;
  if (parsed.data.team1Overs !== undefined) updateData.team1Overs = parsed.data.team1Overs;
  if (parsed.data.team2Score !== undefined) updateData.team2Score = parsed.data.team2Score;
  if (parsed.data.team2Wickets !== undefined) updateData.team2Wickets = parsed.data.team2Wickets;
  if (parsed.data.team2Overs !== undefined) updateData.team2Overs = parsed.data.team2Overs;
  if (parsed.data.status !== undefined) updateData.status = parsed.data.status;
  if (parsed.data.result !== undefined) updateData.result = parsed.data.result;

  const [match] = await db
    .update(matchesTable)
    .set(updateData)
    .where(eq(matchesTable.id, params.data.matchId))
    .returning();

  if (!match) {
    res.status(404).json({ error: "Match not found" });
    return;
  }

  const [team1] = await db.select().from(teamsTable).where(eq(teamsTable.id, match.team1Id));
  const [team2] = await db.select().from(teamsTable).where(eq(teamsTable.id, match.team2Id));

  const detail = {
    ...match,
    team1Name: team1?.name ?? "Unknown",
    team1ShortName: team1?.shortName ?? "T1",
    team2Name: team2?.name ?? "Unknown",
    team2ShortName: team2?.shortName ?? "T2",
    team1PlayingXI: [],
    team2PlayingXI: [],
    overByOver: (match.overByOver as []) ?? [],
    currentBatsmen: [],
    currentBowler: null,
  };

  res.json(UpdateMatchScoreResponse.parse(detail));
});

export default router;
