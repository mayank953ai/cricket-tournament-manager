import { pgTable, text, serial, timestamp, integer, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const playersTable = pgTable("players", {
  id: serial("id").primaryKey(),
  teamId: integer("team_id").notNull(),
  name: text("name").notNull(),
  jerseyNumber: integer("jersey_number").notNull(),
  role: text("role").notNull().default("batsman"), // batsman | bowler | all_rounder | wicket_keeper
  battingStyle: text("batting_style").notNull().default("right_hand"), // right_hand | left_hand
  bowlingStyle: text("bowling_style"), // nullable
  nationality: text("nationality").notNull().default("Indian"),
  runsScored: integer("runs_scored").notNull().default(0),
  wicketsTaken: integer("wickets_taken").notNull().default(0),
  matchesPlayed: integer("matches_played").notNull().default(0),
  battingAverage: doublePrecision("batting_average").notNull().default(0),
  strikeRate: doublePrecision("strike_rate").notNull().default(0),
  highestScore: integer("highest_score").notNull().default(0),
  fifties: integer("fifties").notNull().default(0),
  hundreds: integer("hundreds").notNull().default(0),
  bowlingAverage: doublePrecision("bowling_average"),
  economyRate: doublePrecision("economy_rate"),
  bestBowling: text("best_bowling"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPlayerSchema = createInsertSchema(playersTable).omit({ id: true, createdAt: true });
export type InsertPlayer = z.infer<typeof insertPlayerSchema>;
export type Player = typeof playersTable.$inferSelect;
