import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, chatMessagesTable, teamsTable, matchesTable, playersTable } from "@workspace/db";
import {
  ListChatChannelsResponse,
  GetChannelMessagesParams,
  GetChannelMessagesResponse,
  SendMessageParams,
  SendMessageBody,
  AiQueryBody,
  AiQueryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const CHANNELS = [
  { id: "all_team", name: "All Team", type: "all_team" as const, description: "Team-wide announcements and updates" },
  { id: "management", name: "Management", type: "management" as const, description: "Coaches and management only" },
  { id: "ai_assistant", name: "AI Assistant", type: "ai_assistant" as const, description: "Ask questions about live tournament data" },
];

router.get("/chat/channels", async (req, res): Promise<void> => {
  const allMessages = await db.select({ channelId: chatMessagesTable.channelId }).from(chatMessagesTable);

  const channels = CHANNELS.map(c => ({
    ...c,
    unreadCount: 0,
  }));

  res.json(ListChatChannelsResponse.parse(channels));
});

router.get("/chat/channels/:channelId/messages", async (req, res): Promise<void> => {
  const params = GetChannelMessagesParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const messages = await db
    .select()
    .from(chatMessagesTable)
    .where(eq(chatMessagesTable.channelId, params.data.channelId))
    .orderBy(chatMessagesTable.createdAt)
    .limit(100);

  res.json(GetChannelMessagesResponse.parse(messages));
});

router.post("/chat/channels/:channelId/messages", async (req, res): Promise<void> => {
  const params = SendMessageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = SendMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [msg] = await db.insert(chatMessagesTable).values({
    channelId: params.data.channelId,
    senderName: parsed.data.senderName,
    senderRole: parsed.data.senderRole,
    content: parsed.data.content,
    isAi: false,
  }).returning();

  res.status(201).json(msg);
});

router.post("/chat/ai-query", async (req, res): Promise<void> => {
  const parsed = AiQueryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const question = parsed.data.question.toLowerCase();

  // Build context from DB
  const teams = await db.select().from(teamsTable);
  const players = await db.select().from(playersTable).limit(50);
  const liveMatches = await db.select().from(matchesTable).where(eq(matchesTable.status, "live"));
  const allMatches = await db.select().from(matchesTable);

  const teamMap = new Map(teams.map(t => [t.id, t]));

  let answer = "";

  if (question.includes("batting") || question.includes("bat") || question.includes("crease")) {
    const liveMatch = liveMatches[0];
    if (liveMatch) {
      const xi = (liveMatch.team1PlayingXI as number[]) ?? [];
      const batsmen = players.filter(p => xi.includes(p.id)).slice(0, 2);
      if (batsmen.length > 0) {
        const t = teamMap.get(liveMatch.team1Id);
        answer = `Currently batting for ${t?.shortName ?? "the team"}: ${batsmen.map(b => b.name).join(" and ")}. ${liveMatch.team1Score ?? 0}/${liveMatch.team1Wickets ?? 0} in ${liveMatch.team1Overs ?? 0} overs.`;
      } else {
        answer = `${liveMatches.length > 0 ? "Live match in progress" : "No live matches right now"}.`;
      }
    } else {
      answer = "There are no live matches in progress right now.";
    }
  } else if (question.includes("today") || question.includes("match")) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
    const todayMatches = allMatches.filter(m => { const d = new Date(m.scheduledAt); return d >= today && d < tomorrow; });
    if (todayMatches.length === 0) {
      answer = "No matches scheduled for today.";
    } else {
      const matchDescs = todayMatches.map(m => {
        const t1 = teamMap.get(m.team1Id); const t2 = teamMap.get(m.team2Id);
        return `${t1?.shortName ?? "T1"} vs ${t2?.shortName ?? "T2"} (${m.status})`;
      });
      answer = `Today's matches: ${matchDescs.join(", ")}.`;
    }
  } else if (question.includes("points") || question.includes("table") || question.includes("lead") || question.includes("top")) {
    const completedMatches = allMatches.filter(m => m.status === "completed");
    const standings = teams.map(team => {
      const tm = completedMatches.filter(m => m.team1Id === team.id || m.team2Id === team.id);
      let won = 0;
      for (const m of tm) {
        if (m.result && m.result.toLowerCase().includes(team.shortName.toLowerCase() + " won")) won++;
      }
      return { team, won, played: tm.length };
    }).sort((a, b) => b.won - a.won);

    if (standings.length > 0) {
      const leader = standings[0];
      answer = `${leader.team.name} currently leads the points table with ${leader.won * 2} points from ${leader.played} matches. Top 3: ${standings.slice(0, 3).map(s => `${s.team.shortName} (${s.won * 2} pts)`).join(", ")}.`;
    } else {
      answer = "The points table is being updated. No completed matches yet.";
    }
  } else if (question.includes("wicket") || question.includes("bowl")) {
    const topBowler = players.sort((a, b) => b.wicketsTaken - a.wicketsTaken)[0];
    if (topBowler) {
      const team = teamMap.get(topBowler.teamId);
      answer = `Top wicket taker: ${topBowler.name} (${team?.shortName ?? "?"}) with ${topBowler.wicketsTaken} wickets at an average of ${topBowler.bowlingAverage?.toFixed(2) ?? "N/A"}.`;
    } else {
      answer = "No bowling data available yet.";
    }
  } else if (question.includes("run") || question.includes("score") || question.includes("century") || question.includes("hundred")) {
    const topBatsman = players.sort((a, b) => b.runsScored - a.runsScored)[0];
    if (topBatsman) {
      const team = teamMap.get(topBatsman.teamId);
      answer = `Top run scorer: ${topBatsman.name} (${team?.shortName ?? "?"}) with ${topBatsman.runsScored} runs, batting average of ${topBatsman.battingAverage.toFixed(2)}, ${topBatsman.hundreds} century/centuries and ${topBatsman.fifties} half-centuries.`;
    } else {
      answer = "No batting data available yet.";
    }
  } else if (question.includes("team")) {
    answer = `There are ${teams.length} teams in this tournament: ${teams.map(t => t.name).join(", ")}.`;
  } else {
    answer = `I have live tournament data for ${teams.length} teams, ${players.length} players, and ${allMatches.length} matches (${liveMatches.length} live right now). Ask me about batting, bowling, today's schedule, points table, or specific teams!`;
  }

  // Save to AI assistant channel
  await db.insert(chatMessagesTable).values({
    channelId: "ai_assistant",
    senderName: "Tournament AI",
    senderRole: "ai",
    content: answer,
    isAi: true,
  });

  res.json(AiQueryResponse.parse({ answer, relatedData: null }));
});

export default router;
