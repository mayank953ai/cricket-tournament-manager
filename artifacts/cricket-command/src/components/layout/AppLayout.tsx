import React from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Trophy, 
  Users, 
  UserCircle, 
  Bell, 
  MessageSquare,
  Activity,
  Sun,
  Moon
} from "lucide-react";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="flex items-center justify-center w-8 h-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navigation = [
    { name: "Overview", href: "/", icon: LayoutDashboard },
    { name: "Matches", href: "/matches", icon: Trophy },
    { name: "Teams", href: "/teams", icon: Users },
    { name: "Players", href: "/players", icon: UserCircle },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Chat", href: "/chat", icon: MessageSquare },
  ];

  return (
    <div className="flex h-screen bg-muted/30">
      <aside className="hidden md:flex w-64 flex-col border-r bg-background">
        <div className="flex h-14 items-center gap-2 border-b px-4">
          <Activity className="h-6 w-6 text-primary" />
          <span className="font-semibold tracking-tight text-primary flex-1">Command Center</span>
          <ThemeToggle />
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.name} href={item.href} className="block">
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent",
                    isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                  data-testid={`nav-${item.name.toLowerCase()}`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6 md:hidden">
          <span className="font-semibold tracking-tight text-primary flex-1">Command Center</span>
          <ThemeToggle />
        </header>
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
