import React from "react";
import { useParams, Link } from "wouter";
import { useGetMatch, getGetMatchQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function MatchDetail() {
  const { matchId } = useParams<{ matchId: string }>();
  const id = parseInt(matchId || "0", 10);

  const { data: match, isLoading } = useGetMatch(id, {
    query: {
      enabled: !!id,
      queryKey: getGetMatchQueryKey(id)
    }
  });

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading match details...</div>;
  if (!match) return <div className="p-8 text-center text-muted-foreground">Match not found.</div>;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/matches" className="p-2 hover:bg-accent rounded-full transition-colors">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {match.team1Name} vs {match.team2Name}
            </h1>
            <Badge variant={match.status === 'live' ? 'destructive' : match.status === 'completed' ? 'secondary' : 'outline'}>
              {match.status.toUpperCase()}
            </Badge>
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Match {match.id} • {match.venue} • {format(new Date(match.scheduledAt), "MMM d, yyyy 'at' h:mm a")}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-t-4 border-t-primary">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold">{match.team1Name}</h2>
              <div className="text-sm text-muted-foreground">{match.team1ShortName}</div>
              <div className="mt-4">
                {match.team1Score != null ? (
                  <div className="text-5xl font-black">
                    {match.team1Score}<span className="text-2xl text-muted-foreground font-medium">/{match.team1Wickets}</span>
                    <div className="text-base text-muted-foreground font-medium mt-1">({match.team1Overs} overs)</div>
                  </div>
                ) : (
                  <div className="text-xl text-muted-foreground font-medium py-4">Yet to bat</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-secondary-foreground">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold">{match.team2Name}</h2>
              <div className="text-sm text-muted-foreground">{match.team2ShortName}</div>
              <div className="mt-4">
                {match.team2Score != null ? (
                  <div className="text-5xl font-black">
                    {match.team2Score}<span className="text-2xl text-muted-foreground font-medium">/{match.team2Wickets}</span>
                    <div className="text-base text-muted-foreground font-medium mt-1">({match.team2Overs} overs)</div>
                  </div>
                ) : (
                  <div className="text-xl text-muted-foreground font-medium py-4">Yet to bat</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {(match.result || match.tossWinner) && (
        <div className="text-center text-lg font-semibold text-primary py-2">
          {match.result || `${match.tossWinner} won the toss and elected to ${match.tossDecision}`}
        </div>
      )}

      {match.status === 'live' && match.currentBatsmen && match.currentBatsmen.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Current Batters</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Batter</TableHead>
                    <TableHead className="text-right">R</TableHead>
                    <TableHead className="text-right">B</TableHead>
                    <TableHead className="text-right">4s</TableHead>
                    <TableHead className="text-right">6s</TableHead>
                    <TableHead className="text-right">SR</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {match.currentBatsmen.map((batsman, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-semibold">
                        {batsman.playerName} {batsman.isOnStrike ? '*' : ''}
                      </TableCell>
                      <TableCell className="text-right font-bold">{batsman.runs}</TableCell>
                      <TableCell className="text-right">{batsman.balls}</TableCell>
                      <TableCell className="text-right">{batsman.fours}</TableCell>
                      <TableCell className="text-right">{batsman.sixes}</TableCell>
                      <TableCell className="text-right">{batsman.strikeRate.toFixed(1)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {match.currentBowler && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Current Bowler</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Bowler</TableHead>
                      <TableHead className="text-right">O</TableHead>
                      <TableHead className="text-right">R</TableHead>
                      <TableHead className="text-right">W</TableHead>
                      <TableHead className="text-right">Econ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-semibold">{match.currentBowler.playerName}</TableCell>
                      <TableCell className="text-right">{match.currentBowler.overs}</TableCell>
                      <TableCell className="text-right">{match.currentBowler.runs}</TableCell>
                      <TableCell className="text-right font-bold">{match.currentBowler.wickets}</TableCell>
                      <TableCell className="text-right">
                        {match.currentBowler.overs ? (match.currentBowler.runs! / match.currentBowler.overs).toFixed(2) : '0.00'}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {match.overByOver && match.overByOver.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Over by Over</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {match.overByOver.map((over) => (
                <div key={over.overNumber} className="flex flex-col sm:flex-row gap-4 p-4 border rounded-lg items-center">
                  <div className="flex-none text-center sm:text-left min-w-[80px]">
                    <div className="text-sm font-semibold">Over {over.overNumber}</div>
                    <div className="text-xs text-muted-foreground">{over.runs} runs</div>
                  </div>
                  <div className="flex-1 flex gap-2 flex-wrap items-center">
                    {over.deliveries.map((delivery, dIdx) => (
                      <div 
                        key={dIdx} 
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border
                          ${delivery === 'W' || delivery.includes('W') ? 'bg-destructive text-destructive-foreground border-destructive' : 
                            delivery === '4' || delivery === '6' ? 'bg-primary/20 border-primary text-primary' : 
                            'bg-muted border-border text-muted-foreground'}
                        `}
                      >
                        {delivery}
                      </div>
                    ))}
                  </div>
                  <div className="flex-none text-sm font-medium text-right text-muted-foreground min-w-[120px]">
                    {over.bowlerName}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{match.team1Name} XI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {match.team1PlayingXI?.map((player) => (
                <div key={player.id} className="flex justify-between items-center py-2 border-b last:border-0">
                  <span className="font-medium">{player.name}</span>
                  <span className="text-xs text-muted-foreground capitalize">{player.role.replace('_', ' ')}</span>
                </div>
              ))}
              {!match.team1PlayingXI?.length && <div className="text-muted-foreground text-sm py-2">Playing XI not announced</div>}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>{match.team2Name} XI</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {match.team2PlayingXI?.map((player) => (
                <div key={player.id} className="flex justify-between items-center py-2 border-b last:border-0">
                  <span className="font-medium">{player.name}</span>
                  <span className="text-xs text-muted-foreground capitalize">{player.role.replace('_', ' ')}</span>
                </div>
              ))}
              {!match.team2PlayingXI?.length && <div className="text-muted-foreground text-sm py-2">Playing XI not announced</div>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
