import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import { db, kanbanCardsTable } from "@workspace/db";
import {
  CreateKanbanCardBody,
  UpdateKanbanCardParams,
  UpdateKanbanCardBody,
  DeleteKanbanCardParams,
  ListKanbanCardsResponse,
  UpdateKanbanCardResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/kanban/cards", async (req, res): Promise<void> => {
  const cards = await db
    .select()
    .from(kanbanCardsTable)
    .orderBy(asc(kanbanCardsTable.column), asc(kanbanCardsTable.position), asc(kanbanCardsTable.createdAt));

  res.json(ListKanbanCardsResponse.parse(cards));
});

router.post("/kanban/cards", async (req, res): Promise<void> => {
  const parsed = CreateKanbanCardBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const existing = await db
    .select({ position: kanbanCardsTable.position })
    .from(kanbanCardsTable)
    .where(eq(kanbanCardsTable.column, "todo"))
    .orderBy(asc(kanbanCardsTable.position));

  const nextPosition = existing.length > 0
    ? Math.max(...existing.map(c => c.position)) + 1
    : 0;

  const [card] = await db
    .insert(kanbanCardsTable)
    .values({
      title: parsed.data.title,
      column: "todo",
      position: nextPosition,
    })
    .returning();

  res.status(201).json(card);
});

router.patch("/kanban/cards/:id", async (req, res): Promise<void> => {
  const params = UpdateKanbanCardParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateKanbanCardBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updates: Partial<typeof kanbanCardsTable.$inferInsert> = {};
  if (parsed.data.title !== undefined) updates.title = parsed.data.title;
  if (parsed.data.column !== undefined) updates.column = parsed.data.column;
  if (parsed.data.position !== undefined) updates.position = parsed.data.position;

  const [card] = await db
    .update(kanbanCardsTable)
    .set(updates)
    .where(eq(kanbanCardsTable.id, params.data.id))
    .returning();

  if (!card) {
    res.status(404).json({ error: "Card not found" });
    return;
  }

  res.json(UpdateKanbanCardResponse.parse(card));
});

router.delete("/kanban/cards/:id", async (req, res): Promise<void> => {
  const params = DeleteKanbanCardParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  await db.delete(kanbanCardsTable).where(eq(kanbanCardsTable.id, params.data.id));

  res.status(204).send();
});

export default router;
