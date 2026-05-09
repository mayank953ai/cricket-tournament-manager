import { Router, type IRouter } from "express";
import { eq, count, sql } from "drizzle-orm";
import { db, teamsTable, matchesTable, playersTable } from "@workspace/db";
import {
  GetOverviewStatsResponse,
  GetPointsTableResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/overview/stats", async (req, res): Promise<void> => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [totalTeamsResult] = await db.select({ count: count() }).from(teamsTable);
  const [totalPlayersResult] = await db.select({ count: count() }).from(playersTable);

  const allMatches = await db.select({ status: matchesTable.status, scheduledAt: matchesTable.scheduledAt }).from(matchesTable);

  const matchesToday = allMatches.filter(m => {
    const d = new Date(m.scheduledAt);
    return d >= today && d < tomorrow;
  }).length;

  const completedMatches = allMatches.filter(m => m.status === "completed").length;
  const inProgressMatches = allMatches.filter(m => m.status === "live").length;
  const scheduledMatches = allMatches.filter(m => m.status === "scheduled").length;

  const stats = {
    matchesToday,
    totalTeams: totalTeamsResult.count,
    completedMatches,
    inProgressMatches,
    scheduledMatches,
    totalPlayers: totalPlayersResult.count,
    totalMatches: allMatches.length,
  };

  res.json(GetOverviewStatsResponse.parse(stats));
});

router.get("/overview/points-table", async (req, res): Promise<void> => {
  const teams = await db.select().from(teamsTable);
  const allMatches = await db.select().from(matchesTable).where(eq(matchesTable.status, "completed"));

  const table = teams.map(team => {
    const teamMatches = allMatches.filter(m => m.team1Id === team.id || m.team2Id === team.id);
    let won = 0, lost = 0, tied = 0;

    for (const match of teamMatches) {
      if (!match.result) continue;
      const resultLower = match.result.toLowerCase();
      if (resultLower.includes(team.shortName.toLowerCase() + " won") || resultLower.includes(team.name.toLowerCase() + " won")) {
        won++;
      } else if (resultLower.includes("tie") || resultLower.includes("no result")) {
        tied++;
      } else {
        lost++;
      }
    }

    const points = won * 2 + tied;
    const nrr = teamMatches.length > 0 ? parseFloat(((won - lost) * 0.2).toFixed(3)) : 0;

    return {
      teamId: team.id,
      teamName: team.name,
      teamShortName: team.shortName,
      played: teamMatches.length,
      won,
      lost,
      tied,
      points,
      nrr,
    };
  });

  table.sort((a, b) => b.points - a.points || b.nrr - a.nrr);
  res.json(GetPointsTableResponse.parse(table));
});

export default router;
