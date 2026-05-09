import React, { useState, useRef, useEffect } from "react";
import { 
  Activity, Users, Trophy, Bell, MessageSquare, 
  Settings, ChevronRight, BarChart3, Search, Play, 
  CheckCircle2, Clock, Shield, Target, Zap, 
  Swords, Send, Radio, Info, AlertTriangle
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const themeStyles = {
  "--background": "0 0% 97%",
  "--foreground": "220 20% 10%",
  "--card": "0 0% 100%",
  "--card-foreground": "220 20% 10%",
  "--popover": "0 0% 100%",
  "--popover-foreground": "220 20% 10%",
  "--primary": "142 72% 29%",
  "--primary-foreground": "0 0% 100%",
  "--secondary": "0 0% 93%",
  "--secondary-foreground": "220 20% 10%",
  "--muted": "0 0% 93%",
  "--muted-foreground": "220 10% 46%",
  "--accent": "142 72% 29%",
  "--accent-foreground": "0 0% 100%",
  "--destructive": "0 84.2% 60.2%",
  "--destructive-foreground": "0 0% 98%",
  "--border": "220 13% 88%",
  "--input": "220 13% 88%",
  "--ring": "142 72% 29%",
  "--radius": "0.5rem",
} as React.CSSProperties;

// --- Mock Data ---

const overviewStats = [
  { label: "Matches Today", value: "3", icon: Activity },
  { label: "Total Teams", value: "8", icon: Users },
  { label: "Completed", value: "12", icon: CheckCircle2 },
  { label: "Live", value: "2", icon: Radio, highlight: true },
  { label: "Scheduled", value: "4", icon: Clock },
];

const teamProgressData = [
  { name: "MI", played: 4, won: 3, lost: 1 },
  { name: "CSK", played: 4, won: 2, lost: 2 },
  { name: "RCB", played: 3, won: 2, lost: 1 },
  { name: "DC", played: 3, won: 1, lost: 2 },
  { name: "GT", played: 3, won: 3, lost: 0 },
  { name: "LSG", played: 3, won: 1, lost: 2 },
];

const teamsData = [
  { id: "mi", name: "Mumbai Indians", city: "Mumbai", captain: "Hardik Pandya", color: "bg-blue-600",
    squad: [
      { name: "Rohit Sharma", role: "Batter" },
      { name: "Ishan Kishan", role: "Wicket Keeper" },
      { name: "Suryakumar Yadav", role: "Batter" },
      { name: "Jasprit Bumrah", role: "Bowler" },
    ]
  },
  { id: "csk", name: "Chennai Super Kings", city: "Chennai", captain: "Ruturaj Gaikwad", color: "bg-yellow-500",
    squad: [
      { name: "MS Dhoni", role: "Wicket Keeper" },
      { name: "Ravindra Jadeja", role: "All-Rounder" },
      { name: "Shivam Dube", role: "All-Rounder" },
      { name: "Matheesha Pathirana", role: "Bowler" },
    ]
  },
  { id: "rcb", name: "Royal Challengers", city: "Bengaluru", captain: "Faf du Plessis", color: "bg-red-600",
    squad: [
      { name: "Virat Kohli", role: "Batter" },
      { name: "Glenn Maxwell", role: "All-Rounder" },
      { name: "Mohammed Siraj", role: "Bowler" },
      { name: "Dinesh Karthik", role: "Wicket Keeper" },
    ]
  },
  { id: "gt", name: "Gujarat Titans", city: "Ahmedabad", captain: "Shubman Gill", color: "bg-indigo-500",
    squad: [
      { name: "Rashid Khan", role: "Bowler" },
      { name: "David Miller", role: "Batter" },
      { name: "Wriddhiman Saha", role: "Wicket Keeper" },
      { name: "Rahul Tewatia", role: "All-Rounder" },
    ]
  },
];

const notificationsData = [
  { id: 1, type: "milestone", title: "Virat Kohli HUNDRED!", desc: "102 off 68 balls against RR", time: "2m ago" },
  { id: 2, type: "wicket", title: "Bumrah dismissed Rohit - LBW", desc: "Big wicket in the powerplay! 145kmph yorker.", time: "12m ago" },
  { id: 3, type: "start", title: "Match Started", desc: "Toss: DC won the toss and elected to field", time: "45m ago" },
  { id: 4, type: "milestone", title: "Fifty for SKY", desc: "52* off 28 balls, striking at 185.7", time: "1h ago" },
];

const initialChatMessages = [
  { id: 1, sender: "Director", text: "Are the broadcast feeds for match 14 stable?", time: "14:02" },
  { id: 2, sender: "Ops", text: "Yes, all 8 camera angles are online. Drone feed is on standby.", time: "14:04" },
];

const aiChatMessages = [
  { id: 1, sender: "User", text: "Who is batting for MI?", time: "14:15" },
  { id: 2, sender: "AI Assistant", text: "Hardik Pandya (52* off 31) and SKY (38* off 22) are currently batting. MI need 24 off 10 balls.", time: "14:15" },
];

export default function Dashboard() {
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState(aiChatMessages);

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    
    setAiMessages([
      ...aiMessages, 
      { id: Date.now(), sender: "User", text: aiInput, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
    ]);
    
    setTimeout(() => {
      setAiMessages(prev => [
        ...prev,
        { id: Date.now() + 1, sender: "AI Assistant", text: "Analyzing live data... The current win probability has shifted to 68% in favor of the batting team based on historical chase data.", time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
      ]);
    }, 1000);
    
    setAiInput("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary overflow-hidden flex" style={themeStyles}>
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col h-screen shrink-0 relative z-10">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-background font-bold">
            <Swords size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight uppercase text-primary">CricOS</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono">Command Center</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <SidebarItem icon={Activity} label="Overview" active />
          <SidebarItem icon={Users} label="Teams & Players" />
          <SidebarItem icon={Radio} label="Live Matches" badge="2" />
          <SidebarItem icon={Bell} label="Notifications" />
          <SidebarItem icon={MessageSquare} label="Comms" />
        </nav>
        
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-black/5 cursor-pointer transition-colors">
            <Avatar className="h-9 w-9 border border-border">
              <AvatarFallback className="bg-secondary text-xs">DIR</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">Director Alpha</p>
              <p className="text-xs text-muted-foreground truncate">Global Access</p>
            </div>
            <Settings size={16} className="text-muted-foreground" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden relative scroll-smooth pb-20">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto p-8 space-y-10 relative z-10">
          
          {/* Header */}
          <header className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-light tracking-tight">System <span className="font-bold text-primary">Overview</span></h2>
              <p className="text-muted-foreground text-sm font-mono mt-1">LATTITUDE: 19.0760 N | LONGITUDE: 72.8777 E</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-primary text-primary font-mono bg-primary/10 py-1.5 px-3">
                <Radio className="w-3 h-3 mr-2 animate-pulse" />
                SYSTEM ONLINE
              </Badge>
              <span className="font-mono text-sm text-muted-foreground">
                {new Date().toISOString().split('T')[0]} | 14:22:04
              </span>
            </div>
          </header>

          {/* Section 1: Overview */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-border pb-2">
              <Activity className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-medium tracking-tight">Real-time Stats</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {overviewStats.map((stat, i) => (
                <Card key={i} className={`bg-card/50 backdrop-blur border-border ${stat.highlight ? 'border-primary/50 ring-1 ring-primary/20' : ''}`}>
                  <CardContent className="p-5 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <stat.icon className={`w-5 h-5 ${stat.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                      {stat.highlight && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                    </div>
                    <div>
                      <p className="text-3xl font-bold font-mono">{stat.value}</p>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-card/50 backdrop-blur border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Tournament Progress by Team</CardTitle>
              </CardHeader>
              <CardContent className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={teamProgressData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                    <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} width={40} />
                    <Tooltip 
                      cursor={{fill: '#00000008'}}
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#1a202c', borderRadius: '4px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                    />
                    <Bar dataKey="won" stackId="a" fill="hsl(var(--primary))" name="Won" radius={[0, 0, 0, 0]} barSize={20} />
                    <Bar dataKey="lost" stackId="a" fill="#e11d48" name="Lost" radius={[0, 4, 4, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-10">
              
              {/* Section 3: Match View */}
              <section className="space-y-6">
                <div className="flex items-center gap-2 border-b border-border pb-2">
                  <Radio className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-medium tracking-tight">Live Matches</h3>
                </div>

                <Card className="bg-card border-primary/30 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                  <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700 pointer-events-none" />
                  
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="border-primary bg-primary/10 text-primary uppercase text-[10px] tracking-widest px-2 py-0.5">Live</Badge>
                      <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Match 42 • Wankhede Stadium</span>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 text-primary hover:text-primary hover:bg-primary/10">View Center</Button>
                  </CardHeader>
                  
                  <CardContent className="space-y-6 pt-4">
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg">MI</div>
                          <span className="text-3xl font-bold font-mono">186/4</span>
                          <span className="text-sm text-muted-foreground font-mono mt-2">(18.2)</span>
                        </div>
                        <div className="flex items-center gap-3 opacity-60">
                          <div className="w-8 h-8 rounded bg-yellow-500 flex items-center justify-center font-bold text-white text-xs">CSK</div>
                          <span className="text-xl font-bold font-mono">Yet to bat</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider text-[10px]">Current Run Rate</p>
                        <p className="text-2xl font-mono text-primary">10.14</p>
                      </div>
                    </div>

                    <div className="bg-background/50 rounded-md p-4 border border-border">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Current Over (19th)</span>
                        <span className="text-xs font-mono">Bowler: M. Pathirana</span>
                      </div>
                      <div className="flex gap-2">
                        <OverBall result="0" />
                        <OverBall result="4" />
                        <OverBall result="W" isWicket />
                        <OverBall result="1" />
                        <OverBall result="2" />
                        <OverBall result="6" isBoundary />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm pt-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Batting</p>
                        <div className="space-y-1 font-mono">
                          <div className="flex justify-between"><span className="text-primary font-bold">H. Pandya*</span> <span>52 (31)</span></div>
                          <div className="flex justify-between"><span>S. Yadav</span> <span>38 (22)</span></div>
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Bowling</p>
                        <div className="space-y-1 font-mono">
                          <div className="flex justify-between"><span className="text-primary font-bold">M. Pathirana*</span> <span>3.2-0-34-2</span></div>
                          <div className="flex justify-between"><span>R. Jadeja</span> <span>4.0-0-28-1</span></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-card/50 border-border">
                    <CardHeader className="p-4 pb-2">
                      <Badge variant="outline" className="w-fit text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Scheduled</Badge>
                      <CardTitle className="text-sm font-medium">RCB vs GT</CardTitle>
                      <CardDescription className="text-xs">M. Chinnaswamy Stadium • 19:30 IST</CardDescription>
                    </CardHeader>
                  </Card>
                  <Card className="bg-card/50 border-border opacity-70">
                    <CardHeader className="p-4 pb-2">
                      <Badge variant="outline" className="w-fit text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Completed</Badge>
                      <CardTitle className="text-sm font-medium">DC vs LSG</CardTitle>
                      <CardDescription className="text-xs text-primary">DC won by 14 runs</CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </section>

              {/* Section 2: Teams & Players */}
              <section className="space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-medium tracking-tight">Active Franchises</h3>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 text-xs border-border bg-background hover:bg-white/5">View All</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {teamsData.map((team) => (
                    <Card 
                      key={team.id} 
                      className={`bg-card/50 border-border overflow-hidden cursor-pointer hover:border-primary/50 transition-colors ${selectedTeam === team.id ? 'ring-1 ring-primary/50 border-primary/50' : ''}`}
                      onClick={() => setSelectedTeam(selectedTeam === team.id ? null : team.id)}
                    >
                      <div className={`h-2 w-full ${team.color}`} />
                      <CardHeader className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg font-bold">{team.name}</CardTitle>
                            <CardDescription className="text-xs uppercase tracking-wider">{team.city}</CardDescription>
                          </div>
                          <Badge variant="secondary" className="bg-background font-mono text-[10px]">{team.id.toUpperCase()}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Captain</span>
                          <span className="font-medium">{team.captain}</span>
                        </div>
                        
                        {selectedTeam === team.id && (
                          <div className="mt-4 pt-4 border-t border-border space-y-3 animate-in fade-in slide-in-from-top-2">
                            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Key Squad</p>
                            {team.squad.map((player, idx) => (
                              <div key={idx} className="flex justify-between items-center text-sm">
                                <span>{player.name}</span>
                                <Badge variant="outline" className="text-[10px] font-mono border-border bg-background">{player.role}</Badge>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

            </div>

            {/* Side Column */}
            <div className="space-y-10">
              
              {/* Section 4: Notifications */}
              <section className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <div className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-medium tracking-tight">Alert Feed</h3>
                  </div>
                  <div className="flex gap-2">
                    <Switch id="alerts-toggle" defaultChecked className="data-[state=checked]:bg-primary" />
                  </div>
                </div>

                <Card className="bg-card/50 border-border">
                  <ScrollArea className="h-[350px]">
                    <div className="p-4 space-y-4">
                      {notificationsData.map((notif) => (
                        <div key={notif.id} className="flex gap-3 relative pb-4 border-b border-border/50 last:border-0 last:pb-0">
                          <div className="mt-1">
                            {notif.type === 'milestone' && <Trophy className="w-4 h-4 text-yellow-500" />}
                            {notif.type === 'wicket' && <Zap className="w-4 h-4 text-red-500" />}
                            {notif.type === 'start' && <Play className="w-4 h-4 text-primary" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                              <p className="text-sm font-bold text-foreground">{notif.title}</p>
                              <span className="text-[10px] text-muted-foreground font-mono">{notif.time}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">{notif.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </Card>
              </section>

              {/* Section 5: Chat */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-medium tracking-tight">Secure Comms</h3>
                </div>

                <Card className="bg-card/50 border-border flex flex-col h-[500px]">
                  <Tabs defaultValue="ai" className="flex flex-col h-full">
                    <div className="px-4 pt-4 border-b border-border pb-2">
                      <TabsList className="bg-background border border-border w-full justify-start grid grid-cols-3">
                        <TabsTrigger value="all" className="text-xs data-[state=active]:bg-card data-[state=active]:text-foreground">All Team</TabsTrigger>
                        <TabsTrigger value="mgmt" className="text-xs data-[state=active]:bg-card data-[state=active]:text-foreground">Mgmt</TabsTrigger>
                        <TabsTrigger value="ai" className="text-xs data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:border-primary/50 border border-transparent">AI Intel</TabsTrigger>
                      </TabsList>
                    </div>

                    <TabsContent value="all" className="flex-1 flex flex-col m-0 data-[state=active]:flex h-full">
                      <ScrollArea className="flex-1 p-4">
                        <div className="space-y-4">
                          {initialChatMessages.map(msg => (
                            <ChatMessage key={msg.id} {...msg} />
                          ))}
                        </div>
                      </ScrollArea>
                      <ChatInput value={chatInput} onChange={setChatInput} placeholder="Message All Team..." />
                    </TabsContent>

                    <TabsContent value="mgmt" className="flex-1 flex flex-col m-0 h-full">
                      <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm font-mono flex-col gap-2">
                        <Shield className="w-8 h-8 opacity-20" />
                        No active secure sessions
                      </div>
                    </TabsContent>

                    <TabsContent value="ai" className="flex-1 flex flex-col m-0 data-[state=active]:flex h-full">
                      <ScrollArea className="flex-1 p-4">
                        <div className="space-y-4">
                          <div className="bg-primary/5 border border-primary/20 rounded-md p-3 text-xs text-primary/80 mb-6 flex items-start gap-2">
                            <Info className="w-4 h-4 shrink-0 mt-0.5" />
                            <p>Tactical AI Assistant is online. Ask questions about live match data, historical stats, or broadcast feeds.</p>
                          </div>
                          {aiMessages.map(msg => (
                            <ChatMessage key={msg.id} {...msg} isAi={msg.sender === "AI Assistant"} />
                          ))}
                        </div>
                      </ScrollArea>
                      <div className="p-3 bg-background border-t border-border mt-auto">
                        <form onSubmit={handleAiSubmit} className="relative flex items-center">
                          <Input 
                            value={aiInput}
                            onChange={(e) => setAiInput(e.target.value)}
                            placeholder="Query AI Assistant..." 
                            className="bg-card border-border pr-10 text-sm focus-visible:ring-primary/50"
                          />
                          <Button type="submit" size="icon" variant="ghost" className="absolute right-1 w-8 h-8 text-primary hover:text-primary hover:bg-primary/10" disabled={!aiInput.trim()}>
                            <Send className="w-4 h-4" />
                          </Button>
                        </form>
                      </div>
                    </TabsContent>
                  </Tabs>
                </Card>
              </section>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- Subcomponents ---

function SidebarItem({ icon: Icon, label, active, badge }: { icon: any, label: string, active?: boolean, badge?: string }) {
  return (
    <div className={`flex items-center justify-between px-3 py-2.5 rounded-md cursor-pointer transition-colors group ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-black/5 hover:text-foreground'}`}>
      <div className="flex items-center gap-3">
        <Icon className={`w-4 h-4 ${active ? 'text-primary' : ''}`} />
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge ? (
        <Badge variant="default" className="bg-primary text-primary-foreground h-5 px-1.5 min-w-[20px] flex items-center justify-center text-[10px] font-mono rounded-sm">
          {badge}
        </Badge>
      ) : active ? (
        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
      ) : null}
    </div>
  );
}

function OverBall({ result, isBoundary, isWicket }: { result: string, isBoundary?: boolean, isWicket?: boolean }) {
  let bgColor = "bg-background border-border text-foreground";
  if (result === "0") bgColor = "bg-background border-border text-muted-foreground";
  if (isBoundary) bgColor = "bg-primary/20 border-primary/50 text-primary font-bold";
  if (isWicket) bgColor = "bg-red-500/20 border-red-500/50 text-red-500 font-bold";
  
  return (
    <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-mono shadow-sm ${bgColor}`}>
      {result === "0" ? "•" : result}
    </div>
  );
}

function ChatMessage({ sender, text, time, isAi }: { sender: string, text: string, time: string, isAi?: boolean }) {
  const isMe = sender === "User";
  
  return (
    <div className={`flex flex-col gap-1 ${isMe ? 'items-end' : 'items-start'}`}>
      <div className="flex items-center gap-2">
        <span className={`text-[10px] font-mono uppercase tracking-wider ${isAi ? 'text-primary font-bold' : 'text-muted-foreground'}`}>{sender}</span>
        <span className="text-[10px] text-muted-foreground opacity-50">{time}</span>
      </div>
      <div className={`text-sm p-3 rounded-lg max-w-[85%] ${
        isMe 
          ? 'bg-secondary text-secondary-foreground rounded-tr-none' 
          : isAi 
            ? 'bg-primary/10 border border-primary/20 text-foreground rounded-tl-none font-mono text-xs leading-relaxed' 
            : 'bg-card border border-border text-foreground rounded-tl-none'
      }`}>
        {text}
      </div>
    </div>
  );
}

function ChatInput({ value, onChange, placeholder }: { value: string, onChange: (v: string) => void, placeholder: string }) {
  return (
    <div className="p-3 bg-background border-t border-border mt-auto">
      <div className="relative flex items-center">
        <Input 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder} 
          className="bg-card border-border pr-10 text-sm focus-visible:ring-primary/50"
        />
        <Button size="icon" variant="ghost" className="absolute right-1 w-8 h-8 text-muted-foreground hover:text-foreground">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
