import React, { useState } from "react";
import { useParams, Link } from "wouter";
import { useGetTeam, getGetTeamQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, ChevronLeft } from "lucide-react";

export function TeamDetail() {
  const { teamId } = useParams<{ teamId: string }>();
  const id = parseInt(teamId || "0", 10);
  
  const { data: team, isLoading } = useGetTeam(id, {
    query: {
      enabled: !!id,
      queryKey: getGetTeamQueryKey(id)
    }
  });

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading team details...</div>;
  if (!team) return <div className="p-8 text-center text-muted-foreground">Team not found.</div>;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/teams" className="p-2 hover:bg-accent rounded-full transition-colors">
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            {team.name}
            <Badge variant="outline" className="text-sm" style={{ borderColor: team.primaryColor, color: team.primaryColor }}>
              {team.shortName}
            </Badge>
          </h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {team.city}</span>
            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {team.players?.length || 0} Players</span>
            {team.captain && <span className="font-medium text-foreground">Captain: {team.captain}</span>}
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Squad</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60px]">No.</TableHead>
                <TableHead>Player</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">M</TableHead>
                <TableHead className="text-right">Runs</TableHead>
                <TableHead className="text-right">Avg</TableHead>
                <TableHead className="text-right">SR</TableHead>
                <TableHead className="text-right">Wkts</TableHead>
                <TableHead className="text-right">Econ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {team.players?.map((player) => (
                <TableRow key={player.id}>
                  <TableCell className="font-medium">{player.jerseyNumber}</TableCell>
                  <TableCell className="font-semibold">{player.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="capitalize">
                      {player.role.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{player.matchesPlayed}</TableCell>
                  <TableCell className="text-right">{player.runsScored}</TableCell>
                  <TableCell className="text-right">{player.battingAverage?.toFixed(2) || '-'}</TableCell>
                  <TableCell className="text-right">{player.strikeRate?.toFixed(1) || '-'}</TableCell>
                  <TableCell className="text-right">{player.wicketsTaken}</TableCell>
                  <TableCell className="text-right">{player.economyRate?.toFixed(2) || '-'}</TableCell>
                </TableRow>
              ))}
              {(!team.players || team.players.length === 0) && (
                <TableRow>
                  <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                    No players found in squad.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
