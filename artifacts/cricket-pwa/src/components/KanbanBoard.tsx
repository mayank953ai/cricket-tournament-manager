import { useState } from "react";
import {
  useListKanbanCards,
  useCreateKanbanCard,
  useUpdateKanbanCard,
  useDeleteKanbanCard,
  getListKanbanCardsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trash2, ChevronLeft, ChevronRight, Plus } from "lucide-react";

type KanbanColumn = "todo" | "in_progress" | "done";

const COLUMNS: { id: KanbanColumn; label: string; color: string }[] = [
  { id: "todo", label: "To Do", color: "border-t-slate-400" },
  { id: "in_progress", label: "In Progress", color: "border-t-amber-400" },
  { id: "done", label: "Done", color: "border-t-green-500" },
];

const COLUMN_ORDER: KanbanColumn[] = ["todo", "in_progress", "done"];

function getAdjacentColumns(col: KanbanColumn): { prev: KanbanColumn | null; next: KanbanColumn | null } {
  const idx = COLUMN_ORDER.indexOf(col);
  return {
    prev: idx > 0 ? COLUMN_ORDER[idx - 1] : null,
    next: idx < COLUMN_ORDER.length - 1 ? COLUMN_ORDER[idx + 1] : null,
  };
}

export default function KanbanBoard() {
  const qc = useQueryClient();
  const { data: cards, isLoading } = useListKanbanCards();
  const createCard = useCreateKanbanCard();
  const updateCard = useUpdateKanbanCard();
  const deleteCard = useDeleteKanbanCard();

  const [newTitle, setNewTitle] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const invalidate = () => qc.invalidateQueries({ queryKey: getListKanbanCardsQueryKey() });

  const handleAdd = async () => {
    const title = newTitle.trim();
    if (!title) return;
    setNewTitle("");
    setIsAdding(false);
    await createCard.mutateAsync({ data: { title } });
    await invalidate();
  };

  const handleMove = async (id: number, targetColumn: KanbanColumn) => {
    const columnCards = cards?.filter(c => c.column === targetColumn) ?? [];
    const nextPosition = columnCards.length > 0
      ? Math.max(...columnCards.map(c => c.position)) + 1
      : 0;
    await updateCard.mutateAsync({ id, data: { column: targetColumn, position: nextPosition } });
    await invalidate();
  };

  const handleDelete = async (id: number) => {
    await deleteCard.mutateAsync({ id });
    await invalidate();
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
        {COLUMNS.map(col => (
          <div key={col.id} className="space-y-2">
            <Skeleton className="h-6 w-24 rounded" />
            {[1, 2].map(i => <Skeleton key={i} className="h-16 rounded-xl" />)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-4 h-full overflow-y-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {COLUMNS.map(col => {
          const colCards = (cards ?? [])
            .filter(c => c.column === col.id)
            .sort((a, b) => a.position - b.position || new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

          return (
            <div key={col.id} className="flex flex-col gap-2">
              {/* Column header */}
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-foreground/80">{col.label}</h3>
                <span className="text-xs bg-secondary text-muted-foreground rounded-full px-2 py-0.5">
                  {colCards.length}
                </span>
              </div>

              {/* Cards */}
              <div className={`flex flex-col gap-2 min-h-[4rem] rounded-xl border-t-2 ${col.color} bg-secondary/30 p-2`}>
                {colCards.map(card => {
                  const { prev, next } = getAdjacentColumns(card.column as KanbanColumn);
                  return (
                    <Card key={card.id} className="bg-card border border-border/50 shadow-sm">
                      <CardContent className="p-3">
                        <p className="text-sm font-medium mb-2 break-words">{card.title}</p>
                        <div className="flex items-center justify-between gap-1">
                          <div className="flex gap-1">
                            {prev && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                                onClick={() => handleMove(card.id, prev)}
                                disabled={updateCard.isPending}
                                title={`Move to ${COLUMNS.find(c => c.id === prev)?.label}`}
                              >
                                <ChevronLeft size={12} />
                              </Button>
                            )}
                            {next && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                                onClick={() => handleMove(card.id, next)}
                                disabled={updateCard.isPending}
                                title={`Move to ${COLUMNS.find(c => c.id === next)?.label}`}
                              >
                                <ChevronRight size={12} />
                              </Button>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-muted-foreground hover:text-destructive"
                            onClick={() => handleDelete(card.id)}
                            disabled={deleteCard.isPending}
                            title="Delete card"
                          >
                            <Trash2 size={12} />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}

                {/* Add card input — only in To Do column */}
                {col.id === "todo" && (
                  <div className="mt-1">
                    {isAdding ? (
                      <div className="flex flex-col gap-2">
                        <Input
                          autoFocus
                          value={newTitle}
                          onChange={e => setNewTitle(e.target.value)}
                          placeholder="Card title..."
                          className="h-8 text-sm bg-card border-border/50"
                          onKeyDown={e => {
                            if (e.key === "Enter") handleAdd();
                            if (e.key === "Escape") { setIsAdding(false); setNewTitle(""); }
                          }}
                        />
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="h-7 text-xs flex-1"
                            onClick={handleAdd}
                            disabled={!newTitle.trim() || createCard.isPending}
                          >
                            Add
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 text-xs"
                            onClick={() => { setIsAdding(false); setNewTitle(""); }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full h-8 text-xs text-muted-foreground hover:text-foreground justify-start gap-1.5"
                        onClick={() => setIsAdding(true)}
                      >
                        <Plus size={12} />
                        Add a card
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
