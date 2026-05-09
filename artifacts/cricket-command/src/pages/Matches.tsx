import React, { useState } from "react";
import { Link } from "wouter";
import { useListMatches, getListMatchesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { ListMatchesStatus } from "@workspace/api-client-react";
import { motion } from "framer-motion";

export function Matches() {
  const [filter, setFilter] = useState<ListMatchesStatus | 'all'>('all');
  
  const queryParams = filter === 'all' ? {} : { status: filter };
  const { data: matches, isLoading } = useListMatches(queryParams, {
    query: { queryKey: getListMatchesQueryKey(queryParams) }
  });

  const statuses = [
    { label: 'All', value: 'all' },
    { label: 'Live', value: ListMatchesStatus.live },
    { label: 'Scheduled', value: ListMatchesStatus.scheduled },
    { label: 'Completed', value: ListMatchesStatus.completed },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Matches</h1>
        
        <div className="flex gap-2 bg-card p-1 border rounded-md">
          {statuses.map(status => (
            <Button 
              key={status.value}
              variant={filter === status.value ? "default" : "ghost"}
              size="sm"
              onClick={() => setFilter(status.value as any)}
              className="text-xs"
            >
              {status.label}
            </Button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center p-8 text-muted-foreground">Loading matches...</div>
      ) : matches?.length === 0 ? (
        <div className="text-center p-8 bg-card border rounded-lg text-muted-foreground">No matches found for this filter.</div>
      ) : (
        <div className="grid gap-4">
          {matches?.map((match, i) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/matches/${match.id}`}>
                <Card className="hover:border-primary transition-colors cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="text-sm text-muted-foreground">
                        Match {match.id} • {match.venue} • {format(new Date(match.scheduledAt), "MMM d, yyyy 'at' h:mm a")}
                      </div>
                      <Badge variant={
                        match.status === 'live' ? 'destructive' : 
                        match.status === 'completed' ? 'secondary' : 'outline'
                      }>
                        {match.status.toUpperCase()}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 items-center text-center gap-4">
                      <div className="flex flex-col items-end">
                        <span className="text-xl font-bold">{match.team1Name}</span>
                        <span className="text-sm text-muted-foreground">{match.team1ShortName}</span>
                        {match.team1Score != null && (
                          <div className="text-3xl font-bold mt-2 text-foreground">
                            {match.team1Score}<span className="text-lg text-muted-foreground font-normal">/{match.team1Wickets}</span>
                            <div className="text-xs text-muted-foreground font-normal mt-1">({match.team1Overs} ov)</div>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col items-center justify-center text-muted-foreground font-medium text-sm">
                        VS
                      </div>

                      <div className="flex flex-col items-start">
                        <span className="text-xl font-bold">{match.team2Name}</span>
                        <span className="text-sm text-muted-foreground">{match.team2ShortName}</span>
                        {match.team2Score != null && (
                          <div className="text-3xl font-bold mt-2 text-foreground">
                            {match.team2Score}<span className="text-lg text-muted-foreground font-normal">/{match.team2Wickets}</span>
                            <div className="text-xs text-muted-foreground font-normal mt-1">({match.team2Overs} ov)</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {(match.result || match.tossWinner) && (
                      <div className="mt-4 text-center text-sm font-medium text-primary">
                        {match.result || `${match.tossWinner} won the toss and elected to ${match.tossDecision}`}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
