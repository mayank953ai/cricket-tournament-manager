import { useGetOverviewStats, useGetPointsTable } from "@workspace/api-client-react";
import { Activity, Trophy, Users, Calendar, CheckCircle, Clock, TrendingUp, TrendingDown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const TEAM_COLORS: Record<number, string> = {};
const PALETTE = [
  "#22c55e", "#f59e0b", "#8b5cf6", "#3b82f6",
  "#ec4899", "#f97316", "#14b8a6", "#84cc16",
];

function getTeamColor(idx: number) {
  return PALETTE[idx % PALETTE.length];
}

function StatCard({
  label,
  value,
  icon: Icon,
  live = false,
  sub,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  live?: boolean;
  sub?: string;
}) {
  return (
    <div
      className={`rounded-2xl p-4 flex flex-col gap-3 border ${
        live
          ? "bg-primary/8 border-primary/30"
          : "bg-card border-border/40"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
        <span
          className={`p-1.5 rounded-lg ${
            live ? "bg-primary/20 text-primary" : "bg-secondary/60 text-muted-foreground"
          }`}
        >
          <Icon size={14} />
        </span>
      </div>
      <div className="flex items-end gap-2">
        <span
          className={`text-4xl font-extrabold leading-none tabular-nums ${
            live ? "text-primary" : "text-foreground"
          }`}
        >
          {value}
        </span>
        {live && (
          <span className="flex items-center gap-1 mb-0.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-[10px] text-primary font-semibold">LIVE</span>
          </span>
        )}
      </div>
      {sub && (
        <span className="text-xs text-muted-foreground -mt-1">{sub}</span>
      )}
    </div>
  );
}

export default function Overview() {
  const { data: stats, isLoading: statsLoading } = useGetOverviewStats();
  const { data: table, isLoading: tableLoading } = useGetPointsTable();

  return (
    <div className="space-y-8 pb-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Tournament Overview</h1>
          <p className="text-sm text-muted-foreground mt-0.5">IPL 2026 · Season in progress</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
          </span>
          Live Season
        </div>
      </div>

      {/* Stat cards */}
      {statsLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-[108px] rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          <StatCard label="Live Now" value={stats?.inProgressMatches ?? 0} icon={Activity} live sub="matches in progress" />
          <StatCard label="Matches Today" value={stats?.matchesToday ?? 0} icon={Calendar} sub="including live" />
          <StatCard label="Total Teams" value={stats?.totalTeams ?? 0} icon={Users} sub="competing teams" />
          <StatCard label="Completed" value={stats?.completedMatches ?? 0} icon={CheckCircle} sub="matches finished" />
          <StatCard label="Scheduled" value={stats?.scheduledMatches ?? 0} icon={Clock} sub="upcoming matches" />
          <StatCard label="Players" value={stats?.totalPlayers ?? 0} icon={Trophy} sub="registered players" />
        </div>
      )}

      {/* Points Table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Points Table</h2>
          <span className="text-[11px] text-muted-foreground">Top 4 qualify for playoffs</span>
        </div>
        <div className="rounded-2xl border border-border/40 overflow-hidden bg-card">
          {/* Table header */}
          <div className="grid grid-cols-[2rem_1fr_2rem_2rem_2rem_2rem_3.5rem_2.5rem] px-4 py-2.5 bg-secondary/40 border-b border-border/30">
            {["#", "Team", "P", "W", "L", "T", "NRR", "PTS"].map((h, i) => (
              <span
                key={h}
                className={`text-[10px] font-bold uppercase tracking-widest text-muted-foreground ${
                  i > 1 ? "text-center" : ""
                } ${h === "PTS" ? "text-primary" : ""}`}
              >
                {h}
              </span>
            ))}
          </div>

          {tableLoading ? (
            <div className="p-4 space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-12 rounded-lg" />
              ))}
            </div>
          ) : (
            <div>
              {table?.map((row, i) => {
                const isPlayoff = i < 4;
                const color = getTeamColor(i);
                TEAM_COLORS[row.teamId] = color;
                const isLast = i === (table?.length ?? 0) - 1;
                return (
                  <div
                    key={row.teamId}
                    className={`grid grid-cols-[2rem_1fr_2rem_2rem_2rem_2rem_3.5rem_2.5rem] items-center px-4 py-3 transition-colors hover:bg-secondary/20 ${
                      !isLast ? "border-b border-border/20" : ""
                    } ${isPlayoff && i === 3 ? "border-b border-dashed border-primary/30" : ""}`}
                  >
                    {/* Rank */}
                    <span className="text-xs text-muted-foreground font-medium">{i + 1}</span>

                    {/* Team */}
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-[3px] h-6 rounded-full flex-shrink-0"
                        style={{ background: color }}
                      />
                      <div className="min-w-0">
                        <span className="hidden sm:block text-sm font-semibold text-foreground truncate">
                          {row.teamName}
                        </span>
                        <span className="sm:hidden text-sm font-semibold text-foreground">
                          {row.teamShortName}
                        </span>
                        {isPlayoff && (
                          <span className="hidden sm:block text-[10px] text-primary/70 font-medium">Playoffs</span>
                        )}
                      </div>
                    </div>

                    {/* Stats */}
                    <span className="text-center text-xs text-muted-foreground">{row.played}</span>
                    <span className="text-center text-xs font-semibold text-primary">{row.won}</span>
                    <span className="text-center text-xs text-muted-foreground">{row.lost}</span>
                    <span className="text-center text-xs text-muted-foreground">{row.tied}</span>

                    {/* NRR with trend icon */}
                    <div className="flex items-center justify-center gap-0.5">
                      {row.nrr >= 0
                        ? <TrendingUp size={10} className="text-primary shrink-0" />
                        : <TrendingDown size={10} className="text-destructive shrink-0" />
                      }
                      <span className={`text-[11px] tabular-nums font-medium ${row.nrr >= 0 ? "text-primary" : "text-destructive"}`}>
                        {row.nrr >= 0 ? "+" : ""}{row.nrr.toFixed(2)}
                      </span>
                    </div>

                    {/* Points */}
                    <div className="flex justify-center">
                      <span
                        className={`text-sm font-extrabold tabular-nums w-8 h-8 flex items-center justify-center rounded-lg ${
                          isPlayoff
                            ? "bg-primary/15 text-primary"
                            : "text-foreground/70"
                        }`}
                      >
                        {row.points}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-1.5 mt-2.5 px-1">
          <span className="w-4 h-[2px] bg-primary/40 rounded border-t border-dashed border-primary/40" />
          <span className="text-[10px] text-muted-foreground">Playoff qualification line</span>
        </div>
      </div>
    </div>
  );
}
