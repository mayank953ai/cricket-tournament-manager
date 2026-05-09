import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, notificationsTable, notificationPreferencesTable } from "@workspace/db";
import {
  ListNotificationsResponse,
  ListNotificationsQueryParams,
  GetNotificationPreferencesResponse,
  UpdateNotificationPreferencesBody,
  UpdateNotificationPreferencesResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/notifications", async (req, res): Promise<void> => {
  const query = ListNotificationsQueryParams.safeParse(req.query);
  let notifications = await db.select().from(notificationsTable).orderBy(notificationsTable.createdAt);

  if (query.success && query.data.type && query.data.type !== "all") {
    notifications = notifications.filter(n => n.type === query.data.type);
  }

  res.json(ListNotificationsResponse.parse(notifications));
});

router.get("/notifications/preferences", async (req, res): Promise<void> => {
  let [prefs] = await db
    .select()
    .from(notificationPreferencesTable)
    .where(eq(notificationPreferencesTable.userId, "default"));

  if (!prefs) {
    [prefs] = await db.insert(notificationPreferencesTable).values({
      userId: "default",
      scoreMilestones: true,
      wicketAlerts: true,
      matchStartAlerts: true,
      fiftyAlerts: true,
      centuryAlerts: true,
    }).returning();
  }

  res.json(GetNotificationPreferencesResponse.parse(prefs));
});

router.patch("/notifications/preferences", async (req, res): Promise<void> => {
  const parsed = UpdateNotificationPreferencesBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  let [existing] = await db
    .select()
    .from(notificationPreferencesTable)
    .where(eq(notificationPreferencesTable.userId, "default"));

  if (!existing) {
    [existing] = await db.insert(notificationPreferencesTable).values({
      userId: "default",
      ...parsed.data,
    }).returning();
  } else {
    const updateData: Record<string, unknown> = {};
    if (parsed.data.scoreMilestones !== undefined) updateData.scoreMilestones = parsed.data.scoreMilestones;
    if (parsed.data.wicketAlerts !== undefined) updateData.wicketAlerts = parsed.data.wicketAlerts;
    if (parsed.data.matchStartAlerts !== undefined) updateData.matchStartAlerts = parsed.data.matchStartAlerts;
    if (parsed.data.fiftyAlerts !== undefined) updateData.fiftyAlerts = parsed.data.fiftyAlerts;
    if (parsed.data.centuryAlerts !== undefined) updateData.centuryAlerts = parsed.data.centuryAlerts;
    updateData.updatedAt = new Date();
    [existing] = await db
      .update(notificationPreferencesTable)
      .set(updateData)
      .where(eq(notificationPreferencesTable.userId, "default"))
      .returning();
  }

  res.json(UpdateNotificationPreferencesResponse.parse(existing));
});

export default router;
