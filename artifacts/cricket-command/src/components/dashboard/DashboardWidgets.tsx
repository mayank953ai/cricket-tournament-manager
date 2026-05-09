import React from "react";
import { Link } from "wouter";
import { 
  useGetTodayMatches, 
  getGetTodayMatchesQueryKey,
  useGetPointsTable,
  getGetPointsTableQueryKey
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";

export function LiveMatches() {
  const { data: matches, isLoading } = useGetTodayMatches({
    query: { queryKey: getGetTodayMatchesQueryKey() }
  });

  if (isLoading) return <div className="p-4 text-center">Loading matches...</div>;
  if (!matches?.length) return <div className="p-4 text-center text-muted-foreground">No matches today.</div>;

  return (
    <div className="space-y-4">
      {matches.map((match) => (
        <Link key={match.id} href={`/matches/${match.id}`}>
          <div className="border rounded-lg p-4 hover:border-primary transition-colors cursor-pointer block bg-card">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-muted-foreground">{match.venue}</span>
              <Badge variant={match.status === 'live' ? 'destructive' : 'secondary'}>
                {match.status.toUpperCase()}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between font-semibold">
                <span>{match.team1ShortName}</span>
                <span>{match.team1Score != null ? `${match.team1Score}/${match.team1Wickets} (${match.team1Overs})` : '-'}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>{match.team2ShortName}</span>
                <span>{match.team2Score != null ? `${match.team2Score}/${match.team2Wickets} (${match.team2Overs})` : '-'}</span>
              </div>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              {match.result || (match.tossWinner ? `${match.tossWinner} chose to ${match.tossDecision}` : format(new Date(match.scheduledAt), 'h:mm a'))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Standings() {
  const { data: standings, isLoading } = useGetPointsTable({
    query: { queryKey: getGetPointsTableQueryKey() }
  });

  if (isLoading) return <div className="p-4 text-center">Loading standings...</div>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[50px]">Pos</TableHead>
          <TableHead>Team</TableHead>
          <TableHead className="text-right">P</TableHead>
          <TableHead className="text-right">W</TableHead>
          <TableHead className="text-right">L</TableHead>
          <TableHead className="text-right">Pts</TableHead>
          <TableHead className="text-right">NRR</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {standings?.map((team, index) => (
          <TableRow key={team.teamId}>
            <TableCell className="font-medium">{index + 1}</TableCell>
            <TableCell>
              <Link href={`/teams/${team.teamId}`} className="hover:underline font-semibold text-primary">
                {team.teamShortName}
              </Link>
            </TableCell>
            <TableCell className="text-right">{team.played}</TableCell>
            <TableCell className="text-right">{team.won}</TableCell>
            <TableCell className="text-right">{team.lost}</TableCell>
            <TableCell className="text-right font-bold">{team.points}</TableCell>
            <TableCell className="text-right">{team.nrr.toFixed(3)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
