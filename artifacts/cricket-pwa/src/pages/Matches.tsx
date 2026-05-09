import { useState } from "react";
import { useListMatches, useGetMatch } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { MapPin, ChevronRight, ChevronDown, Radio } from "lucide-react";

interface Match {
  id: number;
  status: string;
  venue: string;
  scheduledAt: Date | string;
  team1Id: number;
  team1Name: string;
  team1ShortName: string;
  team1Score?: number | null;
  team1Wickets?: number | null;
  team1Overs?: number | null;
  team2Id: number;
  team2Name: string;
  team2ShortName: string;
  team2Score?: number | null;
  team2Wickets?: number | null;
  team2Overs?: number | null;
  result?: string | null;
  tossWinner?: string | null;
  tossDecision?: string | null;
}

function DeliveryBadge({ d }: { d: string }) {
  const cls =
    d === "W" ? "ball-W" :
    d === "4" ? "ball-4" :
    d === "6" ? "ball-6" :
    d === "0" ? "ball-0" :
    "ball-1";
  return <span className={`ball-dot ${cls}`}>{d}</span>;
}

function OverByOver({ matchId }: { matchId: number }) {
  const { data, isLoading } = useGetMatch(matchId);

  if (isLoading) return <Skeleton className="h-24 mx-4 my-3" />;

  const overs = data?.overByOver ?? [];
  const xi1 = data?.team1PlayingXI ?? [];
  const xi2 = data?.team2PlayingXI ?? [];

  return (
    <div className="border-t border-border/50 p-4 space-y-4">
      {/* Score summary */}
      {(data?.team1Score != null || data?.team2Score != null) && (
        <div className="grid grid-cols-2 gap-3">
          {data?.team1Score != null && (
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">{data.team1ShortName}</p>
              <p className="text-2xl font-bold text-foreground tabular-nums">
                {data.team1Score}/{data.team1Wickets ?? 0}
              </p>
              <p className="text-xs text-muted-foreground">{data.team1Overs ?? 0} overs</p>
            </div>
          )}
          {data?.team2Score != null && (
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">{data.team2ShortName}</p>
              <p className="text-2xl font-bold text-foreground tabular-nums">
                {data.team2Score}/{data.team2Wickets ?? 0}
              </p>
              <p className="text-xs text-muted-foreground">{data.team2Overs ?? 0} overs</p>
            </div>
          )}
        </div>
      )}

      {/* Over by over */}
      {overs.length > 0 && (
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-2">Over by Over</p>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {overs.map(over => (
              <div key={over.overNumber} className="flex items-start gap-3">
                <span className="text-xs text-muted-foreground w-10 pt-1 flex-shrink-0">
                  Ov {over.overNumber}
                </span>
                <div className="flex flex-wrap gap-1">
                  {over.deliveries.map((d, i) => (
                    <DeliveryBadge key={i} d={d} />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground pt-1 ml-auto flex-shrink-0">
                  {over.runs}R{over.wickets > 0 ? ` ${over.wickets}W` : ""}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Playing XI */}
      {xi1.length > 0 && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-2">{data?.team1ShortName} XI</p>
            <div className="space-y-1">
              {xi1.map(p => (
                <div key={p.id} className="flex items-center gap-2 text-xs">
                  <span className="w-4 text-muted-foreground text-center">{p.jerseyNumber}</span>
                  <span className="text-foreground/80">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
          {xi2.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-2">{data?.team2ShortName} XI</p>
              <div className="space-y-1">
                {xi2.map(p => (
                  <div key={p.id} className="flex items-center gap-2 text-xs">
                    <span className="w-4 text-muted-foreground text-center">{p.jerseyNumber}</span>
                    <span className="text-foreground/80">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MatchCard({ match, defaultExpand = false }: { match: Match; defaultExpand?: boolean }) {
  const [expanded, setExpanded] = useState(defaultExpand);

  const isLive = match.status === "live";
  const isCompleted = match.status === "completed";

  const statusBadge = isLive
    ? <Badge className="gap-1 bg-primary/20 text-primary border-primary/40 border text-xs"><span className="w-1.5 h-1.5 rounded-full bg-primary live-pulse" />Live</Badge>
    : isCompleted
    ? <Badge variant="outline" className="text-xs border-border/50 text-muted-foreground">Completed</Badge>
    : <Badge variant="outline" className="text-xs border-border/50 text-muted-foreground">Scheduled</Badge>;

  return (
    <Card className={`overflow-hidden ${isLive ? "border-primary/30" : ""}`}>
      <button className="w-full text-left" onClick={() => setExpanded(p => !p)}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            {statusBadge}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin size={11} />
              <span className="hidden sm:inline">{match.venue}</span>
              <span className="sm:hidden">{match.venue.split(",")[0]}</span>
            </div>
            {expanded ? <ChevronDown size={14} className="text-muted-foreground" /> : <ChevronRight size={14} className="text-muted-foreground" />}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className={`font-semibold ${isLive ? "text-foreground" : "text-foreground/80"}`}>
                {match.team1Name}
              </p>
              {match.team1Score != null && (
                <p className="text-lg font-bold text-foreground tabular-nums">
                  {match.team1Score}/{match.team1Wickets ?? 0}
                  <span className="text-sm font-normal text-muted-foreground ml-1">({match.team1Overs})</span>
                </p>
              )}
            </div>
            <div className="flex flex-col items-center px-3">
              <span className="text-xs text-muted-foreground font-medium">VS</span>
              {!isLive && !isCompleted && (
                <span className="text-xs text-muted-foreground mt-0.5">
                  {format(new Date(match.scheduledAt), "HH:mm")}
                </span>
              )}
            </div>
            <div className="flex-1 text-right">
              <p className={`font-semibold ${isLive ? "text-foreground" : "text-foreground/80"}`}>
                {match.team2Name}
              </p>
              {match.team2Score != null && (
                <p className="text-lg font-bold text-foreground tabular-nums">
                  {match.team2Score}/{match.team2Wickets ?? 0}
                  <span className="text-sm font-normal text-muted-foreground ml-1">({match.team2Overs})</span>
                </p>
              )}
            </div>
          </div>

          {match.result && (
            <p className="text-xs text-primary mt-2 font-medium">{match.result}</p>
          )}
          {!match.result && !isLive && (
            <p className="text-xs text-muted-foreground mt-2">
              {format(new Date(match.scheduledAt), "EEE, d MMM yyyy · HH:mm")}
            </p>
          )}
        </CardContent>
      </button>
      {expanded && <OverByOver matchId={match.id} />}
    </Card>
  );
}

export default function Matches() {
  const [filter, setFilter] = useState<"all" | "live" | "scheduled" | "completed">("all");
  const { data: matches, isLoading } = useListMatches({ status: filter === "all" ? undefined : filter });

  const liveCount = matches?.filter(m => m.status === "live").length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold">Matches</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{matches?.length ?? 0} matches</p>
        </div>
        {liveCount > 0 && (
          <Badge className="gap-1 bg-primary/20 text-primary border-primary/40 border">
            <span className="w-1.5 h-1.5 rounded-full bg-primary live-pulse" />
            {liveCount} Live
          </Badge>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(["all", "live", "scheduled", "completed"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors capitalize flex-shrink-0 ${
              filter === f
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
        </div>
      ) : (
        <div className="space-y-3">
          {matches?.map((match: Match) => (
            <MatchCard
              key={match.id}
              match={match}
              defaultExpand={match.status === "live"}
            />
          ))}
          {matches?.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No matches found for this filter.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
