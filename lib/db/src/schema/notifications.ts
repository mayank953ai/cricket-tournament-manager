import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const notificationsTable = pgTable("notifications", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // score_milestone | wicket | match_start
  title: text("title").notNull(),
  message: text("message").notNull(),
  matchId: integer("match_id"),
  playerId: integer("player_id"),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const notificationPreferencesTable = pgTable("notification_preferences", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().default("default"),
  scoreMilestones: boolean("score_milestones").notNull().default(true),
  wicketAlerts: boolean("wicket_alerts").notNull().default(true),
  matchStartAlerts: boolean("match_start_alerts").notNull().default(true),
  fiftyAlerts: boolean("fifty_alerts").notNull().default(true),
  centuryAlerts: boolean("century_alerts").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertNotificationSchema = createInsertSchema(notificationsTable).omit({ id: true, createdAt: true });
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notificationsTable.$inferSelect;
