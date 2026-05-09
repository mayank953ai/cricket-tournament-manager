import React, { useState } from 'react';
import { 
  Activity, 
  Users, 
  Swords, 
  Bell, 
  MessageSquare,
  Trophy,
  ChevronRight,
  CircleDot,
  Flame,
  Bot
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'teams', label: 'Teams', icon: Users },
    { id: 'matches', label: 'Matches', icon: Swords },
    { id: 'notifications', label: 'Alerts', icon: Bell },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-[#050914] text-white font-sans selection:bg-[#10b981] selection:text-white pb-24">
      {/* Floating Navigation */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-1 p-1.5 rounded-full bg-[#0a1628]/90 backdrop-blur-md border border-white/10 shadow-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeTab === tab.id 
                  ? "bg-[#10b981] text-[#050914] shadow-[0_0_15px_rgba(16,185,129,0.4)]" 
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span className={cn(
                "hidden md:block transition-all",
                activeTab === tab.id ? "opacity-100" : "opacity-0 w-0 overflow-hidden"
              )}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 pt-8 pb-12">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <Trophy className="w-8 h-8 text-[#f59e0b]" />
              <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">CricOS Stadium</span>
            </h1>
            <p className="text-white/50 text-sm mt-1 uppercase tracking-widest font-semibold">T20 Premier League 2024</p>
          </div>
          
          <div className="flex items-center gap-3 bg-[#0a1628] px-4 py-2 rounded-full border border-white/5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-sm font-bold tracking-wider text-red-500">LIVE</span>
          </div>
        </header>

        {/* Tab Content */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'teams' && <TeamsTab />}
          {activeTab === 'matches' && <MatchesTab />}
          {activeTab === 'notifications' && <NotificationsTab />}
          {activeTab === 'chat' && <ChatTab />}
        </div>
      </main>
    </div>
  );
}

function OverviewTab() {
  return (
    <div className="space-y-8">
      {/* Live Match Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0a1628] to-[#050914] border border-white/10 p-1">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#10b981]/50 to-transparent"></div>
        
        <div className="bg-[#050914]/50 backdrop-blur-sm rounded-[22px] p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <Badge variant="outline" className="border-red-500/30 text-red-500 bg-red-500/10 gap-2 px-3 py-1 animate-pulse">
              <CircleDot className="w-3 h-3" /> INNINGS 2
            </Badge>
            <span className="text-white/40 text-sm font-medium">Match 42 • Wankhede Stadium</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6 flex-1 justify-end w-full">
              <div className="text-right">
                <h3 className="text-2xl md:text-4xl font-black tracking-tight">MUMBAI</h3>
                <p className="text-white/60 text-sm mt-1">184/5 (20.0)</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                <span className="text-2xl font-black">MI</span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center shrink-0">
              <div className="text-[#f59e0b] font-black text-xl mb-1">VS</div>
              <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-center">
                <div className="text-3xl font-black text-[#10b981]">112/3</div>
                <div className="text-white/50 text-xs tracking-wider mt-1">12.4 OVERS</div>
              </div>
              <div className="text-sm mt-3 text-white/70 font-medium">CRR: 8.96 • REQ: 9.77</div>
            </div>

            <div className="flex items-center gap-6 flex-1 justify-start w-full">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500 flex items-center justify-center shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                <span className="text-2xl font-black text-black">CSK</span>
              </div>
              <div className="text-left">
                <h3 className="text-2xl md:text-4xl font-black tracking-tight">CHENNAI</h3>
                <p className="text-[#10b981] text-sm mt-1 font-semibold">Need 73 from 44</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Tournament Runs" value="14,289" icon={Flame} color="text-orange-500" />
        <StatCard title="Total Sixes" value="482" icon={Activity} color="text-blue-500" />
        <StatCard title="Wickets Fallen" value="312" icon={CircleDot} color="text-red-500" />
      </div>

      <Card className="bg-[#0a1628] border-white/10">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h3 className="font-bold text-lg text-white">Points Table</h3>
          <button className="text-[#10b981] text-sm font-medium hover:underline flex items-center">
            View Full <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        <div className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase bg-[#050914] text-white/50 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 font-semibold">Team</th>
                  <th className="px-6 py-4 font-semibold text-center">P</th>
                  <th className="px-6 py-4 font-semibold text-center">W</th>
                  <th className="px-6 py-4 font-semibold text-center">L</th>
                  <th className="px-6 py-4 font-semibold text-center">Pts</th>
                  <th className="px-6 py-4 font-semibold text-right">NRR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: 'Mumbai Indians', color: 'bg-blue-600', p: 10, w: 7, l: 3, pts: 14, nrr: '+0.842' },
                  { name: 'Chennai Super Kings', color: 'bg-yellow-500', p: 10, w: 6, l: 4, pts: 12, nrr: '+0.612' },
                  { name: 'Royal Challengers', color: 'bg-red-600', p: 11, w: 6, l: 5, pts: 12, nrr: '-0.115' },
                  { name: 'Delhi Capitals', color: 'bg-blue-400', p: 10, w: 5, l: 5, pts: 10, nrr: '+0.234' },
                ].map((team, i) => (
                  <tr key={team.name} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 font-medium flex items-center gap-3">
                      <span className="text-white/30 w-4">{i + 1}</span>
                      <div className={cn("w-2 h-2 rounded-full", team.color)} />
                      <span className="text-white group-hover:text-[#10b981] transition-colors">{team.name}</span>
                    </td>
                    <td className="px-6 py-4 text-center text-white/70">{team.p}</td>
                    <td className="px-6 py-4 text-center text-white/70">{team.w}</td>
                    <td className="px-6 py-4 text-center text-white/70">{team.l}</td>
                    <td className="px-6 py-4 text-center font-bold text-white">{team.pts}</td>
                    <td className="px-6 py-4 text-right font-mono text-white/70">{team.nrr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <div className="bg-[#0a1628] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white/50 text-sm font-medium mb-1">{title}</p>
          <h4 className="text-3xl font-black text-white">{value}</h4>
        </div>
        <div className={cn("p-3 rounded-xl bg-white/5", color)}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

function TeamsTab() {
  const teams = [
    { name: "Mumbai", code: "MI", color: "from-blue-600 to-blue-900", accent: "bg-blue-500" },
    { name: "Chennai", code: "CSK", color: "from-yellow-400 to-yellow-600", accent: "bg-yellow-400" },
    { name: "Bangalore", code: "RCB", color: "from-red-600 to-slate-900", accent: "bg-red-500" },
  ];

  const players = [
    { name: "V. Kohli", role: "Batter", num: "18", team: "RCB", img: "https://i.pravatar.cc/150?u=kohli" },
    { name: "R. Sharma", role: "Batter", num: "45", team: "MI", img: "https://i.pravatar.cc/150?u=rohit" },
    { name: "M. Dhoni", role: "Wk-Batter", num: "07", team: "CSK", img: "https://i.pravatar.cc/150?u=dhoni" },
    { name: "J. Bumrah", role: "Bowler", num: "93", team: "MI", img: "https://i.pravatar.cc/150?u=bumrah" },
    { name: "R. Jadeja", role: "All-Rounder", num: "08", team: "CSK", img: "https://i.pravatar.cc/150?u=jadeja" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-[#10b981] rounded-full"></div>
          Franchises
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {teams.map(team => (
            <div key={team.name} className={cn(
              "relative overflow-hidden rounded-2xl p-6 border border-white/10 cursor-pointer group bg-gradient-to-br",
              team.color
            )}>
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity group-hover:scale-110 duration-500">
                <span className="text-8xl font-black italic -mr-4 -mt-4 block">{team.code}</span>
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-1 text-white shadow-sm">{team.name}</h3>
                <p className="text-white/80 font-medium">24 Squad Members</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <div className="w-1 h-6 bg-[#10b981] rounded-full"></div>
          Star Players
        </h2>
        <ScrollArea className="w-full whitespace-nowrap pb-4">
          <div className="flex w-max space-x-4">
            {players.map(player => (
              <div key={player.name} className="w-[200px] shrink-0 bg-[#0a1628] rounded-2xl border border-white/10 overflow-hidden group hover:border-[#10b981]/50 transition-colors">
                <div className="h-32 bg-gradient-to-b from-white/10 to-transparent relative flex items-center justify-center">
                  <span className="absolute right-2 top-2 text-4xl font-black text-white/5 italic">{player.num}</span>
                  <Avatar className="w-20 h-20 border-4 border-[#0a1628] shadow-xl">
                    <AvatarImage src={player.img} />
                    <AvatarFallback className="bg-[#10b981] text-[#050914] font-bold">{player.name[0]}</AvatarFallback>
                  </Avatar>
                </div>
                <div className="p-4 text-center pb-6">
                  <h4 className="font-bold text-lg mb-1">{player.name}</h4>
                  <Badge variant="secondary" className="bg-white/5 text-white/70 hover:bg-white/10 text-xs font-medium">
                    {player.role}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="bg-white/5" />
        </ScrollArea>
      </div>
    </div>
  );
}

function MatchesTab() {
  return (
    <div className="space-y-8">
      {/* Scoreboard Style Live Header */}
      <div className="bg-[#0a1628] border border-white/10 rounded-3xl overflow-hidden">
        <div className="bg-[#050914] p-4 text-center border-b border-white/5 flex justify-between items-center">
          <span className="text-white/40 text-xs font-bold tracking-widest uppercase">Match 42 • Live</span>
          <span className="text-red-500 text-xs font-bold tracking-widest uppercase animate-pulse">● In Play</span>
        </div>
        
        <div className="p-8 pb-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 text-right">
              <h2 className="text-3xl font-black text-white mb-2">MI</h2>
              <div className="text-xl text-white/60 font-medium">184/5 <span className="text-sm">(20.0)</span></div>
            </div>
            
            <div className="px-6 py-4 bg-[#050914] rounded-2xl border border-white/5 shadow-inner flex flex-col items-center min-w-[160px]">
              <div className="text-[#10b981] text-4xl font-black font-mono">112/3</div>
              <div className="text-white/50 font-mono mt-1 text-sm">Ovs: 12.4</div>
            </div>
            
            <div className="flex-1 text-left">
              <h2 className="text-3xl font-black text-white mb-2">CSK</h2>
              <div className="text-[#f59e0b] text-sm font-bold uppercase tracking-wider">Batting</div>
            </div>
          </div>
        </div>

        {/* Over Ticker */}
        <div className="p-6 pt-0">
          <div className="flex items-center gap-3">
            <span className="text-white/40 text-sm font-bold whitespace-nowrap">THIS OVER:</span>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {['1', '0', '4', 'W', '6', '1'].map((run, i) => (
                <div key={i} className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 border",
                  run === 'W' ? "bg-red-500/20 text-red-500 border-red-500/50" : 
                  run === '6' || run === '4' ? "bg-[#10b981]/20 text-[#10b981] border-[#10b981]/50" : 
                  "bg-white/5 text-white/80 border-white/10"
                )}>
                  {run}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Batting Card */}
        <Card className="bg-[#0a1628] border-white/10 overflow-hidden">
          <div className="p-4 bg-white/5 border-b border-white/10 text-sm font-bold text-white/80">Batters</div>
          <table className="w-full text-sm text-left">
            <thead className="text-xs bg-[#050914] text-white/40">
              <tr>
                <th className="px-4 py-2 font-medium">Batter</th>
                <th className="px-4 py-2 font-medium text-right">R</th>
                <th className="px-4 py-2 font-medium text-right">B</th>
                <th className="px-4 py-2 font-medium text-right">SR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="bg-white/5">
                <td className="px-4 py-3 font-medium text-white flex items-center gap-2">
                  S. Dube <span className="text-[#10b981] text-xs font-bold">*</span>
                </td>
                <td className="px-4 py-3 text-right font-bold text-white">45</td>
                <td className="px-4 py-3 text-right text-white/60">22</td>
                <td className="px-4 py-3 text-right text-white/60 font-mono">204.5</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white flex items-center gap-2">
                  R. Gaikwad <span className="text-[#10b981] text-xs font-bold">*</span>
                </td>
                <td className="px-4 py-3 text-right font-bold text-white">32</td>
                <td className="px-4 py-3 text-right text-white/60">28</td>
                <td className="px-4 py-3 text-right text-white/60 font-mono">114.2</td>
              </tr>
            </tbody>
          </table>
        </Card>

        {/* Bowling Card */}
        <Card className="bg-[#0a1628] border-white/10 overflow-hidden">
          <div className="p-4 bg-white/5 border-b border-white/10 text-sm font-bold text-white/80">Bowlers</div>
          <table className="w-full text-sm text-left">
            <thead className="text-xs bg-[#050914] text-white/40">
              <tr>
                <th className="px-4 py-2 font-medium">Bowler</th>
                <th className="px-4 py-2 font-medium text-right">O</th>
                <th className="px-4 py-2 font-medium text-right">M</th>
                <th className="px-4 py-2 font-medium text-right">R</th>
                <th className="px-4 py-2 font-medium text-right">W</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr className="bg-white/5">
                <td className="px-4 py-3 font-medium text-white flex items-center gap-2">
                  J. Bumrah <span className="text-[#f59e0b] text-xs font-bold">●</span>
                </td>
                <td className="px-4 py-3 text-right text-white/60">2.4</td>
                <td className="px-4 py-3 text-right text-white/60">0</td>
                <td className="px-4 py-3 text-right text-white/60">18</td>
                <td className="px-4 py-3 text-right font-bold text-white">1</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-white flex items-center gap-2">
                  G. Coetzee
                </td>
                <td className="px-4 py-3 text-right text-white/60">3.0</td>
                <td className="px-4 py-3 text-right text-white/60">0</td>
                <td className="px-4 py-3 text-right text-white/60">34</td>
                <td className="px-4 py-3 text-right font-bold text-white">2</td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

function NotificationsTab() {
  const notifications = [
    { type: 'wicket', title: 'WICKET!', msg: 'Kohli b Bumrah 42(30). Huge moment in the match!', time: '2m ago', color: 'border-red-500 text-red-500 bg-red-500/10' },
    { type: 'milestone', title: 'FIFTY', msg: 'Suryakumar Yadav brings up his half-century in just 24 balls.', time: '15m ago', color: 'border-[#f59e0b] text-[#f59e0b] bg-[#f59e0b]/10' },
    { type: 'start', title: 'MATCH START', msg: 'MI vs CSK is now live. MI won the toss and elected to bat.', time: '1h ago', color: 'border-[#10b981] text-[#10b981] bg-[#10b981]/10' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Badge variant="outline" className="bg-[#10b981]/10 text-[#10b981] border-[#10b981]/50 px-4 py-1.5 rounded-full cursor-pointer hover:bg-[#10b981]/20">All Alerts</Badge>
        <Badge variant="outline" className="bg-white/5 text-white/60 border-white/10 px-4 py-1.5 rounded-full cursor-pointer hover:bg-white/10">Wickets</Badge>
        <Badge variant="outline" className="bg-white/5 text-white/60 border-white/10 px-4 py-1.5 rounded-full cursor-pointer hover:bg-white/10">Milestones</Badge>
        <Badge variant="outline" className="bg-white/5 text-white/60 border-white/10 px-4 py-1.5 rounded-full cursor-pointer hover:bg-white/10">Match Updates</Badge>
      </div>

      <div className="space-y-4">
        {notifications.map((notif, i) => (
          <div key={i} className={cn(
            "p-5 rounded-2xl border bg-[#0a1628]/50 backdrop-blur-sm relative overflow-hidden group hover:bg-[#0a1628] transition-colors",
            notif.color.split(' ')[0]
          )}>
            <div className={cn("absolute left-0 top-0 bottom-0 w-1", notif.color.split(' ')[2])}></div>
            <div className="flex justify-between items-start mb-2">
              <h4 className={cn("font-black tracking-wide", notif.color.split(' ')[1])}>{notif.title}</h4>
              <span className="text-xs text-white/40 font-medium">{notif.time}</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">{notif.msg}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatTab() {
  return (
    <div className="max-w-3xl mx-auto h-[600px] flex flex-col bg-[#0a1628] rounded-3xl border border-white/10 overflow-hidden">
      <div className="flex border-b border-white/10 bg-[#050914]">
        <button className="flex-1 py-4 text-sm font-bold text-[#10b981] border-b-2 border-[#10b981]"># Global Match Chat</button>
        <button className="flex-1 py-4 text-sm font-bold text-white/40 hover:text-white/80 transition-colors"># Ask AI Expert</button>
      </div>
      
      <ScrollArea className="flex-1 p-6">
        <div className="space-y-6">
          <ChatMessage 
            name="CricketFan99" 
            role="fan"
            avatar="C"
            time="10:24 PM" 
            msg="That yorker from Bumrah was absolutely unplayable 🔥"
          />
          <ChatMessage 
            name="TacticalCoach" 
            role="analyst"
            avatar="T"
            time="10:25 PM" 
            msg="Notice the change in seam position. He's bowling the scrambled seam slower ball now to grip the surface."
          />
          <ChatMessage 
            name="CricBot" 
            role="ai"
            avatar={<Bot className="w-5 h-5 text-[#10b981]" />}
            time="10:26 PM" 
            msg="Historically, MS Dhoni strikes at 165.4 against Jasprit Bumrah in the death overs (16-20). This matchup heavily favors the batter."
          />
          <ChatMessage 
            name="MIForever" 
            role="fan"
            avatar="M"
            time="10:27 PM" 
            msg="We need a wicket here or the game is gone!"
          />
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-white/10 bg-[#050914]">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Share your thoughts on the match..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-5 pr-12 text-white placeholder:text-white/30 focus:outline-none focus:border-[#10b981]/50 focus:ring-1 focus:ring-[#10b981]/50 transition-all"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-[#10b981] text-[#050914] hover:bg-[#10b981]/90 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 ml-0.5"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function ChatMessage({ name, role, avatar, time, msg }: any) {
  const isAI = role === 'ai';
  const isAnalyst = role === 'analyst';

  return (
    <div className="flex gap-4">
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0",
        isAI ? "bg-[#10b981]/20 text-[#10b981]" : 
        isAnalyst ? "bg-blue-500/20 text-blue-400" : 
        "bg-white/10 text-white/70"
      )}>
        {avatar}
      </div>
      <div>
        <div className="flex items-baseline gap-2 mb-1">
          <span className={cn(
            "font-bold text-sm",
            isAI ? "text-[#10b981]" : 
            isAnalyst ? "text-blue-400" : 
            "text-white/90"
          )}>{name}</span>
          <span className="text-xs text-white/30">{time}</span>
        </div>
        <p className="text-white/80 text-sm leading-relaxed">{msg}</p>
      </div>
    </div>
  );
}
