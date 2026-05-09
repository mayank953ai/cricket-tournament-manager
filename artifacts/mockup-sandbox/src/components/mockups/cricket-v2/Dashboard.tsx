import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Bell,
  MessageSquare,
  Trophy,
  Users,
  Activity,
  ChevronDown,
  Sparkles,
  Search,
  Settings,
  Send,
  MoreHorizontal,
  ChevronRight,
} from "lucide-react";

const chartData = [
  { name: "Mumbai Indians", matches: 14 },
  { name: "Chennai Super Kings", matches: 14 },
  { name: "Royal Challengers", matches: 12 },
  { name: "Kolkata Knight Riders", matches: 11 },
  { name: "Delhi Capitals", matches: 9 },
];

const teamData = [
  {
    id: "mi",
    name: "Mumbai Indians",
    color: "#004BA0",
    played: 14,
    won: 10,
    squad: [
      { name: "R. Sharma", role: "BAT" },
      { name: "J. Bumrah", role: "BWL" },
      { name: "S. Yadav", role: "BAT" },
      { name: "H. Pandya", role: "AR" },
      { name: "I. Kishan", role: "WK" },
    ],
  },
  {
    id: "csk",
    name: "Chennai Super Kings",
    color: "#FFFF3C",
    played: 14,
    won: 9,
    squad: [
      { name: "M. Dhoni", role: "WK" },
      { name: "R. Jadeja", role: "AR" },
      { name: "R. Gaikwad", role: "BAT" },
      { name: "D. Chahar", role: "BWL" },
      { name: "M. Ali", role: "AR" },
    ],
  },
];

const notifications = [
  {
    id: 1,
    type: "milestone",
    message: "Virat Kohli reaches 50 off 32 balls.",
    time: "2m ago",
    match: "RCB vs CSK",
  },
  {
    id: 2,
    type: "wicket",
    message: "WICKET! J. Bumrah bowled R. Gaikwad.",
    time: "10m ago",
    match: "MI vs CSK",
  },
  {
    id: 3,
    type: "start",
    message: "Match starts: Delhi Capitals won the toss and elected to field.",
    time: "1h ago",
    match: "DC vs KKR",
  },
];

const messages = [
  {
    id: 1,
    sender: "Admin User",
    text: "Can we get an injury update on Pandya?",
    isAI: false,
    time: "10:24 AM",
  },
  {
    id: 2,
    sender: "AI Assistant",
    text: "Hardik Pandya reported minor stiffness in his right shoulder following the last match. He is currently being evaluated by the medical staff, but is expected to be fit for tomorrow's game.",
    isAI: true,
    time: "10:25 AM",
  },
  {
    id: 3,
    sender: "Admin User",
    text: "Thanks. What are his stats against CSK in the last 5 matches?",
    isAI: false,
    time: "10:26 AM",
  },
  {
    id: 4,
    sender: "AI Assistant",
    text: "In the last 5 matches against CSK, Hardik Pandya has scored 142 runs at a strike rate of 154.3, and taken 6 wickets with an economy of 7.8.",
    isAI: true,
    time: "10:26 AM",
  },
];

export default function Dashboard() {
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0f1117] text-[#f5f0e8] font-sans selection:bg-[#15803d] selection:text-white pb-12">
      {/* Top Navigation */}
      <nav className="border-b border-white/10 bg-[#0f1117]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#15803d]" />
              CRICOS <span className="text-[#15803d]">EDITORIAL</span>
            </div>
            <div className="hidden md:flex space-x-6 text-sm font-medium text-white/60">
              <a href="#" className="text-white hover:text-white transition-colors">
                Dashboard
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Matches
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Teams
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Settings
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/5">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/60 hover:text-white hover:bg-white/5 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-[#15803d] rounded-full"></span>
            </Button>
            <Avatar className="w-8 h-8 border border-white/20">
              <AvatarImage src="" />
              <AvatarFallback className="bg-[#1c2030] text-xs">AD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-8 space-y-12">
        <Tabs defaultValue="overview" className="w-full">
          <div className="flex items-center justify-between mb-8">
            <TabsList className="bg-[#1c2030] border border-white/5 p-1">
              <TabsTrigger value="overview" className="data-[state=active]:bg-[#15803d] data-[state=active]:text-white text-white/60">Overview</TabsTrigger>
              <TabsTrigger value="match" className="data-[state=active]:bg-[#15803d] data-[state=active]:text-white text-white/60">Match View</TabsTrigger>
              <TabsTrigger value="teams" className="data-[state=active]:bg-[#15803d] data-[state=active]:text-white text-white/60">Teams</TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-[#15803d] data-[state=active]:text-white text-white/60">Notifications</TabsTrigger>
              <TabsTrigger value="chat" className="data-[state=active]:bg-[#15803d] data-[state=active]:text-white text-white/60">AI Assistant</TabsTrigger>
            </TabsList>
            <div className="text-sm text-white/40">Last updated: Just now</div>
          </div>

          {/* OVERVIEW TAB */}
          <TabsContent value="overview" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-[#1c2030] border-white/5 shadow-2xl overflow-hidden relative group">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#15803d]"></div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-white/60 text-sm font-medium uppercase tracking-wider">Matches Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold text-white tracking-tighter">04</div>
                </CardContent>
              </Card>
              <Card className="bg-[#1c2030] border-white/5 shadow-2xl overflow-hidden relative group">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#15803d]"></div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-white/60 text-sm font-medium uppercase tracking-wider">Live Now</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold text-white tracking-tighter flex items-center gap-3">
                    02
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-[#1c2030] border-white/5 shadow-2xl overflow-hidden relative">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white/60 text-sm font-medium uppercase tracking-wider">Teams Active</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold text-white tracking-tighter">12</div>
                </CardContent>
              </Card>
              <Card className="bg-[#1c2030] border-white/5 shadow-2xl overflow-hidden relative">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white/60 text-sm font-medium uppercase tracking-wider">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold text-white tracking-tighter">48</div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-[#1c2030] border-white/5 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl font-semibold tracking-tight text-white">Match Distribution</CardTitle>
                <CardDescription className="text-white/50">Number of matches played per team</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 0, bottom: 0, left: 40 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} />
                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#0f1117', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                    <Bar dataKey="matches" fill="#15803d" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* MATCH VIEW TAB */}
          <TabsContent value="match" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Card className="bg-[#1c2030] border-white/5 shadow-2xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4">
                    <Badge variant="outline" className="border-red-500 text-red-400 bg-red-500/10 font-mono tracking-widest">LIVE</Badge>
                  </div>
                  <CardContent className="p-8 md:p-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="text-center md:text-left space-y-2">
                        <div className="text-white/60 font-semibold tracking-wider text-sm uppercase">Mumbai Indians</div>
                        <div className="text-7xl font-bold text-white tracking-tighter tabular-nums">186 <span className="text-3xl text-white/40">/ 4</span></div>
                        <div className="text-white/60 font-mono">Overs: <span className="text-white">18.2</span></div>
                      </div>
                      
                      <div className="text-center font-serif text-white/40 italic text-xl">vs</div>

                      <div className="text-center md:text-right space-y-2 opacity-60">
                        <div className="text-white/60 font-semibold tracking-wider text-sm uppercase">Chennai Super Kings</div>
                        <div className="text-7xl font-bold text-white tracking-tighter tabular-nums">0 <span className="text-3xl text-white/40">/ 0</span></div>
                        <div className="text-white/60 font-mono">Yet to bat</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#1c2030] border-white/5 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold tracking-tight text-white">Current Batters</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader className="border-white/10 hover:bg-transparent">
                        <TableRow className="border-white/10 hover:bg-transparent">
                          <TableHead className="text-white/40">Batter</TableHead>
                          <TableHead className="text-right text-white/40">R</TableHead>
                          <TableHead className="text-right text-white/40">B</TableHead>
                          <TableHead className="text-right text-white/40">4s</TableHead>
                          <TableHead className="text-right text-white/40">6s</TableHead>
                          <TableHead className="text-right text-white/40">SR</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow className="border-white/5 hover:bg-white/5">
                          <TableCell className="font-medium text-white flex items-center gap-2">S. Yadav <span className="w-1.5 h-1.5 bg-[#15803d] rounded-full"></span></TableCell>
                          <TableCell className="text-right text-white font-mono">68</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">42</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">6</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">3</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">161.9</TableCell>
                        </TableRow>
                        <TableRow className="border-white/5 hover:bg-white/5">
                          <TableCell className="font-medium text-white">H. Pandya</TableCell>
                          <TableCell className="text-right text-white font-mono">24</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">12</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">2</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">1</TableCell>
                          <TableCell className="text-right text-white/60 font-mono">200.0</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold tracking-tight text-white mb-4">Upcoming Schedule</h3>
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="bg-[#1c2030] border-white/5 shadow-xl hover:border-white/10 transition-colors cursor-pointer">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="text-xs font-mono text-white/40">TOMORROW, 19:30</div>
                        <div className="font-semibold text-white">DC vs KKR</div>
                        <div className="text-sm text-white/60">Eden Gardens</div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/20" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* TEAMS TAB */}
          <TabsContent value="teams" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {teamData.map((team) => (
                <Card 
                  key={team.id} 
                  className="bg-[#1c2030] border-white/5 shadow-2xl overflow-hidden relative cursor-pointer transition-all hover:bg-white/[0.02]"
                  onClick={() => setExpandedTeam(expandedTeam === team.id ? null : team.id)}
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full" style={{ backgroundColor: team.color }}></div>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold tracking-tight text-white">{team.name}</CardTitle>
                      <CardDescription className="text-white/50 mt-1">Played {team.played} • Won {team.won}</CardDescription>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-white/40 transition-transform ${expandedTeam === team.id ? 'rotate-180' : ''}`} />
                  </CardHeader>
                  
                  {expandedTeam === team.id && (
                    <CardContent className="animate-in slide-in-from-top-2 duration-200">
                      <div className="pt-4 border-t border-white/5">
                        <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Starting Squad</h4>
                        <div className="space-y-3">
                          {team.squad.map((player, i) => (
                            <div key={i} className="flex items-center justify-between p-2 rounded hover:bg-white/5">
                              <span className="text-white font-medium">{player.name}</span>
                              <Badge variant="outline" className="border-white/10 text-white/70 text-xs font-mono">
                                {player.role}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* NOTIFICATIONS TAB */}
          <TabsContent value="notifications" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {notifications.map((notif) => (
                  <div key={notif.id} className="bg-[#1c2030] border border-white/5 p-4 rounded-xl flex items-start gap-4 shadow-xl relative overflow-hidden group">
                    <div className={`absolute top-0 left-0 w-1 h-full ${
                      notif.type === 'milestone' ? 'bg-[#15803d]' : 
                      notif.type === 'wicket' ? 'bg-amber-500' : 'bg-blue-500'
                    }`}></div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-widest text-white/40">{notif.match}</span>
                        <span className="text-xs text-white/40">{notif.time}</span>
                      </div>
                      <p className="text-white font-medium">{notif.message}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-white/20 hover:text-white hover:bg-white/5 -mr-2">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <div>
                <Card className="bg-[#1c2030] border-white/5 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold tracking-tight text-white">Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="text-sm font-medium text-white">Score Milestones</label>
                        <p className="text-xs text-white/50">50s, 100s, team 100s</p>
                      </div>
                      <Switch defaultChecked className="data-[state=checked]:bg-[#15803d]" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="text-sm font-medium text-white">Wickets</label>
                        <p className="text-xs text-white/50">Fall of wickets</p>
                      </div>
                      <Switch defaultChecked className="data-[state=checked]:bg-[#15803d]" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <label className="text-sm font-medium text-white">Match Status</label>
                        <p className="text-xs text-white/50">Toss, Innings break</p>
                      </div>
                      <Switch defaultChecked className="data-[state=checked]:bg-[#15803d]" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* CHAT TAB */}
          <TabsContent value="chat" className="h-[600px] animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-[#1c2030] border-white/5 shadow-2xl h-full flex flex-col relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#15803d]/10 to-transparent pointer-events-none"></div>
              <CardHeader className="border-b border-white/5 pb-4 bg-[#1c2030]/80 backdrop-blur-sm z-10">
                <CardTitle className="flex items-center gap-2 text-white">
                  <Sparkles className="w-5 h-5 text-[#15803d]" />
                  CricOS Editorial AI
                </CardTitle>
                <CardDescription className="text-white/50">Ask about player stats, historical data, or current match context.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-4 max-w-[80%] ${msg.isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}>
                    <Avatar className={`w-8 h-8 shrink-0 ${msg.isAI ? 'bg-[#15803d]/20 border border-[#15803d]/50' : 'bg-white/10'}`}>
                      {msg.isAI ? (
                        <Sparkles className="w-4 h-4 text-[#15803d] m-auto" />
                      ) : (
                        <AvatarFallback className="text-xs bg-transparent text-white">AD</AvatarFallback>
                      )}
                    </Avatar>
                    <div className={`space-y-1 ${msg.isAI ? '' : 'text-right'}`}>
                      <div className="flex items-center gap-2 text-xs text-white/40 justify-start">
                        {msg.isAI ? (
                          <><span>{msg.sender}</span><span>•</span><span>{msg.time}</span></>
                        ) : (
                          <div className="flex justify-end gap-2 w-full"><span>{msg.time}</span><span>•</span><span>{msg.sender}</span></div>
                        )}
                      </div>
                      <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.isAI 
                          ? 'bg-gradient-to-br from-[#1c2030] to-[#1a231f] border border-[#15803d]/20 text-white relative' 
                          : 'bg-white/10 text-white'
                      }`}>
                        {msg.isAI && <div className="absolute inset-0 rounded-2xl shadow-[0_0_15px_rgba(21,128,61,0.1)] pointer-events-none"></div>}
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
              <div className="p-4 border-t border-white/5 bg-[#1c2030]">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask AI about stats, rules, or insights..." 
                    className="w-full bg-[#0f1117] border border-white/10 rounded-full py-3 pl-5 pr-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#15803d] focus:ring-1 focus:ring-[#15803d] transition-all"
                  />
                  <Button size="icon" className="absolute right-1 top-1 bottom-1 h-auto w-10 rounded-full bg-[#15803d] hover:bg-[#166534] text-white">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
