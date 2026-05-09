import React from "react";
import { useGetTopBatsmen, getGetTopBatsmenQueryKey, useGetTopBowlers, getGetTopBowlersQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

export function Players() {
  const { data: topBatsmen, isLoading: loadingBatsmen } = useGetTopBatsmen({
    query: { queryKey: getGetTopBatsmenQueryKey() }
  });

  const { data: topBowlers, isLoading: loadingBowlers } = useGetTopBowlers({
    query: { queryKey: getGetTopBowlersQueryKey() }
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Players Leaderboard</h1>
      </div>

      <Tabs defaultValue="batsmen" className="w-full">
        <TabsList className="grid w-[400px] grid-cols-2">
          <TabsTrigger value="batsmen">Top Batsmen</TabsTrigger>
          <TabsTrigger value="bowlers">Top Bowlers</TabsTrigger>
        </TabsList>
        
        <TabsContent value="batsmen" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Most Runs</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingBatsmen ? (
                <div className="p-4 text-center text-muted-foreground">Loading batsmen...</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">#</TableHead>
                      <TableHead>Player</TableHead>
                      <TableHead>Team</TableHead>
                      <TableHead className="text-right">M</TableHead>
                      <TableHead className="text-right">Runs</TableHead>
                      <TableHead className="text-right">HS</TableHead>
                      <TableHead className="text-right">Avg</TableHead>
                      <TableHead className="text-right">SR</TableHead>
                      <TableHead className="text-right">100/50</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topBatsmen?.map((player, index) => (
                      <TableRow key={player.id}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell className="font-semibold">{player.name}</TableCell>
                        <TableCell>
                          <Link href={`/teams/${player.teamId}`}>
                            <Badge variant="outline" className="hover:bg-accent cursor-pointer">{player.teamShortName}</Badge>
                          </Link>
                        </TableCell>
                        <TableCell className="text-right">{player.matchesPlayed}</TableCell>
                        <TableCell className="text-right font-bold text-primary">{player.runsScored}</TableCell>
                        <TableCell className="text-right">{player.highestScore}</TableCell>
                        <TableCell className="text-right">{player.battingAverage?.toFixed(2) || '-'}</TableCell>
                        <TableCell className="text-right">{player.strikeRate?.toFixed(1) || '-'}</TableCell>
                        <TableCell className="text-right text-muted-foreground">{player.hundreds}/{player.fifties}</TableCell>
                      </TableRow>
                    ))}
                    {!topBatsmen?.length && (
                      <TableRow>
                        <TableCell colSpan={9} className="text-center text-muted-foreground py-8">No player data available.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="bowlers" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Most Wickets</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingBowlers ? (
                <div className="p-4 text-center text-muted-foreground">Loading bowlers...</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">#</TableHead>
                      <TableHead>Player</TableHead>
                      <TableHead>Team</TableHead>
                      <TableHead className="text-right">M</TableHead>
                      <TableHead className="text-right">Wickets</TableHead>
                      <TableHead className="text-right">BBI</TableHead>
                      <TableHead className="text-right">Avg</TableHead>
                      <TableHead className="text-right">Econ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topBowlers?.map((player, index) => (
                      <TableRow key={player.id}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell className="font-semibold">{player.name}</TableCell>
                        <TableCell>
                          <Link href={`/teams/${player.teamId}`}>
                            <Badge variant="outline" className="hover:bg-accent cursor-pointer">{player.teamShortName}</Badge>
                          </Link>
                        </TableCell>
                        <TableCell className="text-right">{player.matchesPlayed}</TableCell>
                        <TableCell className="text-right font-bold text-primary">{player.wicketsTaken}</TableCell>
                        <TableCell className="text-right">{player.bestBowling || '-'}</TableCell>
                        <TableCell className="text-right">{player.bowlingAverage?.toFixed(2) || '-'}</TableCell>
                        <TableCell className="text-right">{player.economyRate?.toFixed(2) || '-'}</TableCell>
                      </TableRow>
                    ))}
                    {!topBowlers?.length && (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center text-muted-foreground py-8">No player data available.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
