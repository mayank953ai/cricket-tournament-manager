import { useState } from "react";
import { useListNotifications, useGetNotificationPreferences, useUpdateNotificationPreferences } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { formatDistanceToNow } from "date-fns";
import { Bell, Zap, Trophy, Radio } from "lucide-react";

const TYPE_CONFIG = {
  score_milestone: {
    label: "Score Milestone",
    icon: Trophy,
    badgeClass: "bg-amber-900/30 text-amber-300 border-amber-800/50",
    dotClass: "bg-amber-400",
  },
  wicket: {
    label: "Wicket",
    icon: Zap,
    badgeClass: "bg-destructive/20 text-destructive border-destructive/30",
    dotClass: "bg-destructive",
  },
  match_start: {
    label: "Match Start",
    icon: Radio,
    badgeClass: "bg-primary/20 text-primary border-primary/30",
    dotClass: "bg-primary",
  },
};

export default function Notifications() {
  const [filter, setFilter] = useState<"all" | "score_milestone" | "wicket" | "match_start">("all");
  const { data: notifications, isLoading } = useListNotifications({ type: filter });
  const { data: prefs } = useGetNotificationPreferences();
  const updatePrefs = useUpdateNotificationPreferences();

  const unreadCount = notifications?.filter(n => !n.isRead).length ?? 0;

  const handleToggle = (key: string, value: boolean) => {
    updatePrefs.mutate({ data: { [key]: value } } as Parameters<typeof updatePrefs.mutate>[0]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Tournament alerts and updates</p>
        </div>
        {unreadCount > 0 && (
          <Badge className="bg-primary/20 text-primary border-primary/40 border">
            {unreadCount} unread
          </Badge>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(["all", "score_milestone", "wicket", "match_start"] as const).map(f => {
          const cfg = f !== "all" ? TYPE_CONFIG[f] : null;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex-shrink-0 capitalize ${
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {f === "all" ? "All" : cfg?.label}
            </button>
          );
        })}
      </div>

      {/* Notifications list */}
      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      ) : (
        <div className="space-y-2">
          {notifications?.map(notif => {
            const cfg = TYPE_CONFIG[notif.type as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.match_start;
            const Icon = cfg.icon;
            return (
              <Card key={notif.id} className={`${!notif.isRead ? "border-border/70 bg-card" : "bg-card/50 border-border/30"}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 p-2 rounded-lg ${cfg.badgeClass.replace("text-", "").replace("border-", "")}`} style={{ background: "transparent" }}>
                      <Icon size={16} className={cfg.badgeClass.split(" ").find(c => c.startsWith("text-")) ?? "text-muted-foreground"} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-foreground">{notif.title}</p>
                        <Badge variant="outline" className={`text-xs px-1.5 py-0 ${cfg.badgeClass}`}>
                          {cfg.label}
                        </Badge>
                        {!notif.isRead && (
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dotClass}`} />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{notif.message}</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">
                        {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {notifications?.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No notifications yet.
            </div>
          )}
        </div>
      )}

      {/* Preferences */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Bell size={16} />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { key: "scoreMilestones", label: "Score Milestones", description: "Fifties, centuries and records" },
            { key: "wicketAlerts", label: "Wicket Alerts", description: "Every dismissal" },
            { key: "matchStartAlerts", label: "Match Start Alerts", description: "When matches begin" },
            { key: "fiftyAlerts", label: "Half Century Alerts", description: "50+ run milestones" },
            { key: "centuryAlerts", label: "Century Alerts", description: "100+ run milestones" },
          ].map(({ key, label, description }) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <Label htmlFor={key} className="text-sm font-medium cursor-pointer">{label}</Label>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
              <Switch
                id={key}
                checked={(prefs as Record<string, boolean> | undefined)?.[key] ?? true}
                onCheckedChange={val => handleToggle(key, val)}
                disabled={updatePrefs.isPending}
              />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
