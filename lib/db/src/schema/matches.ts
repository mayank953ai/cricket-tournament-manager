import { pgTable, text, serial, timestamp, integer, doublePrecision, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const matchesTable = pgTable("matches", {
  id: serial("id").primaryKey(),
  team1Id: integer("team1_id").notNull(),
  team2Id: integer("team2_id").notNull(),
  venue: text("venue").notNull(),
  scheduledAt: timestamp("scheduled_at", { withTimezone: true }).notNull(),
  status: text("status").notNull().default("scheduled"), // scheduled | live | completed
  team1Score: integer("team1_score"),
  team1Wickets: integer("team1_wickets"),
  team1Overs: doublePrecision("team1_overs"),
  team2Score: integer("team2_score"),
  team2Wickets: integer("team2_wickets"),
  team2Overs: doublePrecision("team2_overs"),
  result: text("result"),
  tossWinner: text("toss_winner"),
  tossDecision: text("toss_decision"),
  team1PlayingXI: jsonb("team1_playing_xi").$type<number[]>().default([]),
  team2PlayingXI: jsonb("team2_playing_xi").$type<number[]>().default([]),
  overByOver: jsonb("over_by_over").$type<Array<{
    overNumber: number;
    runs: number;
    wickets: number;
    deliveries: string[];
    bowlerName: string;
  }>>().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertMatchSchema = createInsertSchema(matchesTable).omit({ id: true, createdAt: true });
export type InsertMatch = z.infer<typeof insertMatchSchema>;
export type Match = typeof matchesTable.$inferSelect;
