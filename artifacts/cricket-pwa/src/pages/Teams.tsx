import { useState } from "react";
import { useListTeams, useGetTeam } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, ChevronRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROLE_COLORS: Record<string, string> = {
  batsman: "bg-blue-900/50 text-blue-300 border-blue-800",
  bowler: "bg-amber-900/50 text-amber-300 border-amber-800",
  all_rounder: "bg-purple-900/50 text-purple-300 border-purple-800",
  wicket_keeper: "bg-emerald-900/50 text-emerald-300 border-emerald-800",
};

const ROLE_SHORT: Record<string, string> = {
  batsman: "BAT",
  bowler: "BWL",
  all_rounder: "AR",
  wicket_keeper: "WK",
};

function TeamDetail({ teamId }: { teamId: number }) {
  const { data, isLoading } = useGetTeam(teamId);

  if (isLoading) {
    return (
      <div className="p-4 space-y-2">
        {Array.from({ length: 11 }).map((_, i) => <Skeleton key={i} className="h-10" />)}
      </div>
    );
  }

  const players = data?.players ?? [];

  return (
    <div className="border-t border-border/50">
      <div className="px-4 py-3 bg-muted/30">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Squad ({players.length} players)</p>
      </div>
      <div className="divide-y divide-border/30">
        {players.map(player => (
          <div key={player.id} className="flex items-center justify-between px-4 py-3 hover:bg-card/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground">
                {player.jerseyNumber}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{player.name}</p>
                <p className="text-xs text-muted-foreground">{player.nationality}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
                {player.runsScored > 0 && <span>{player.runsScored} runs</span>}
                {player.wicketsTaken > 0 && <span>{player.wicketsTaken} wkts</span>}
              </div>
              <Badge
                variant="outline"
                className={`text-xs px-1.5 py-0 ${ROLE_COLORS[player.role] ?? "bg-secondary text-secondary-foreground"}`}
              >
                {ROLE_SHORT[player.role] ?? player.role}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Teams() {
  const { data: teams, isLoading } = useListTeams();
  const [expandedTeam, setExpandedTeam] = useState<number | null>(null);

  const toggleTeam = (id: number) => setExpandedTeam(prev => prev === id ? null : id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Teams & Players</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{teams?.length ?? 0} teams competing this season</p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      ) : (
        <div className="space-y-3">
          {teams?.map(team => (
            <Card key={team.id} className="overflow-hidden">
              <button
                className="w-full text-left"
                onClick={() => toggleTeam(team.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {/* Team color swatch */}
                      <div
                        className="w-10 h-10 rounded-lg flex-shrink-0 border border-border/50"
                        style={{ background: team.primaryColor }}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-foreground">{team.name}</p>
                          <Badge variant="outline" className="text-xs px-1.5 border-border/50 text-muted-foreground">
                            {team.shortName}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-0.5">
                          <p className="text-xs text-muted-foreground">{team.city}</p>
                          {team.captain && (
                            <p className="text-xs text-muted-foreground">
                              Captain: <span className="text-foreground/70">{team.captain}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Users size={14} />
                        <span className="text-xs">{team.playerCount}</span>
                      </div>
                      {expandedTeam === team.id ? (
                        <ChevronDown size={16} className="text-muted-foreground" />
                      ) : (
                        <ChevronRight size={16} className="text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </CardContent>
              </button>
              {expandedTeam === team.id && <TeamDetail teamId={team.id} />}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
