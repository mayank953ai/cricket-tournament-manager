import React, { useState } from "react";
import { useListNotifications, getListNotificationsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ListNotificationsType } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Bell, Trophy, Zap, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export function Notifications() {
  const [filter, setFilter] = useState<ListNotificationsType>(ListNotificationsType.all);

  const queryParams = { type: filter };
  const { data: notifications, isLoading } = useListNotifications(queryParams, {
    query: { queryKey: getListNotificationsQueryKey(queryParams) }
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'score_milestone': return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 'wicket': return <Zap className="h-5 w-5 text-destructive" />;
      case 'match_start': return <AlertCircle className="h-5 w-5 text-primary" />;
      default: return <Bell className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const types = [
    { label: 'All', value: ListNotificationsType.all },
    { label: 'Milestones', value: ListNotificationsType.score_milestone },
    { label: 'Wickets', value: ListNotificationsType.wicket },
    { label: 'Match Updates', value: ListNotificationsType.match_start },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Notifications</h1>
        
        <div className="flex gap-2 bg-card p-1 border rounded-md">
          {types.map(type => (
            <Button 
              key={type.value}
              variant={filter === type.value ? "default" : "ghost"}
              size="sm"
              onClick={() => setFilter(type.value)}
              className="text-xs"
            >
              {type.label}
            </Button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center p-8 text-muted-foreground">Loading notifications...</div>
      ) : notifications?.length === 0 ? (
        <div className="text-center p-12 bg-card border rounded-lg text-muted-foreground">
          <Bell className="mx-auto h-8 w-8 mb-3 opacity-20" />
          No notifications to display.
        </div>
      ) : (
        <div className="space-y-3">
          {notifications?.map((notification, i) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className={notification.isRead ? 'bg-background/50' : 'bg-card border-l-4 border-l-primary'}>
                <CardContent className="p-4 flex gap-4">
                  <div className="mt-1 flex-shrink-0 bg-muted rounded-full p-2 h-10 w-10 flex items-center justify-center">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className={`font-semibold ${!notification.isRead && 'text-foreground'}`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {format(new Date(notification.createdAt), "MMM d, h:mm a")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {notification.message}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
