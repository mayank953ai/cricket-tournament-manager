import React from "react";
import { 
  useGetOverviewStats, 
  getGetOverviewStatsQueryKey 
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Activity, Users, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { LiveMatches, Standings } from "@/components/dashboard/DashboardWidgets";

export function Dashboard() {
  const { data: stats, isLoading } = useGetOverviewStats({
    query: {
      queryKey: getGetOverviewStatsQueryKey()
    }
  });

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground" data-testid="dashboard-loading">Loading...</div>;
  }

  const overviewCards = [
    {
      title: "Matches Today",
      value: stats?.matchesToday ?? 0,
      icon: Calendar,
      trend: "Scheduled & Live",
    },
    {
      title: "In Progress",
      value: stats?.inProgressMatches ?? 0,
      icon: Activity,
      trend: "Currently playing",
    },
    {
      title: "Total Teams",
      value: stats?.totalTeams ?? 0,
      icon: Trophy,
      trend: "Tournament registered",
    },
    {
      title: "Total Players",
      value: stats?.totalPlayers ?? 0,
      icon: Users,
      trend: "Across all teams",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {overviewCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card data-testid={`stat-card-${card.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>
                <card.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {card.trend}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 min-h-[400px]">
          <CardHeader>
            <CardTitle>Live & Upcoming</CardTitle>
          </CardHeader>
          <CardContent>
            <LiveMatches />
          </CardContent>
        </Card>
        <Card className="col-span-3 min-h-[400px]">
          <CardHeader>
            <CardTitle>Points Table</CardTitle>
          </CardHeader>
          <CardContent>
            <Standings />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
