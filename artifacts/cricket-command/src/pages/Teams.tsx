import React from "react";
import { Link } from "wouter";
import { useListTeams, getListTeamsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function Teams() {
  const { data: teams, isLoading } = useListTeams({
    query: { queryKey: getListTeamsQueryKey() }
  });

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading teams...</div>;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Teams</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {teams?.map((team, i) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link href={`/teams/${team.id}`}>
              <Card className="overflow-hidden hover:ring-2 hover:ring-primary transition-all cursor-pointer h-full border-t-[6px]" style={{ borderTopColor: team.primaryColor }}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-xl font-bold">{team.name}</h2>
                      <div className="text-sm font-medium text-muted-foreground">{team.shortName}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mt-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="mr-2 h-4 w-4" />
                      {team.city}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="mr-2 h-4 w-4" />
                      {team.playerCount} Players
                    </div>
                    {team.captain && (
                      <div className="pt-3 mt-3 border-t text-sm">
                        <span className="text-muted-foreground mr-2">Captain:</span>
                        <span className="font-semibold">{team.captain}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
