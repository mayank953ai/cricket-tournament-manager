import React, { useState } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid
} from "recharts";
import {
  LayoutDashboard, Users, Trophy, Bell, MessageSquare,
  Settings, Filter, ChevronDown, ChevronRight, CheckCircle2,
  AlertCircle, Info, Send, Menu
} from "lucide-react";

import { cn } from "@/lib/utils";

// Sample Data
const POINTS_TABLE = [
  { rank: 1, team: "Mumbai Meteors", p: 14, w: 10, l: 4, t: 0, nrr: "+1.245", pts: 20 },
  { rank: 2, team: "Delhi Dashers", p: 14, w: 9, l: 5, t: 0, nrr: "+0.845", pts: 18 },
  { rank: 3, team: "Chennai Cyclones", p: 14, w: 8, l: 6, t: 0, nrr: "+0.321", pts: 16 },
  { rank: 4, team: "Kolkata Knights", p: 14, w: 7, l: 7, t: 0, nrr: "-0.125", pts: 14 },
];

const TEAM_PROGRESS = [
  { name: "MUM", matches: 14, won: 10, lost: 4 },
  { name: "DEL", matches: 14, won: 9, lost: 5 },
  { name: "CHE", matches: 14, won: 8, lost: 6 },
  { name: "KOL", matches: 14, won: 7, lost: 7 },
];

const TEAMS = [
  {
    id: "t1", name: "Mumbai Meteors", city: "Mumbai", players: 15, captain: "R. Sharma",
    squad: [
      { id: "p1", name: "R. Sharma", role: "Batter", bat: "RHB", bowl: "OB", runs: 452, wkts: 0, avg: 34.5, sr: 145.2 },
      { id: "p2", name: "J. Bumrah", role: "Bowler", bat: "RHB", bowl: "RAF", runs: 24, wkts: 22, avg: 8.5, sr: 110.0 },
    ]
  },
  {
    id: "t2", name: "Delhi Dashers", city: "Delhi", players: 16, captain: "R. Pant",
    squad: [
      { id: "p3", name: "R. Pant", role: "WK-Batter", bat: "LHB", bowl: "-", runs: 398, wkts: 0, avg: 42.1, sr: 158.4 },
      { id: "p4", name: "A. Patel", role: "All-rounder", bat: "LHB", bowl: "SLA", runs: 215, wkts: 14, avg: 24.2, sr: 135.5 },
    ]
  }
];

const MATCHES = [
  { id: "m1", date: "2024-03-10", teams: "MUM vs DEL", venue: "Wankhede", status: "Completed", score: "MUM 185/4 (20), DEL 170/8 (20)", overs: [
    [".", "1", "W", "4", "2", "."],
    ["6", "4", "4", "1", "W", "1"]
  ] },
  { id: "m2", date: "2024-03-11", teams: "CHE vs KOL", venue: "Chepauk", status: "Live", score: "CHE 145/2 (15.4), KOL 0/0 (0)", overs: [
    ["1", "1", "2", ".", "4", "1"]
  ] },
];

const NOTIFICATIONS = [
  { id: 1, time: "10:45 AM", type: "success", msg: "Match 45 (MUM vs DEL) data sync completed." },
  { id: 2, time: "09:30 AM", type: "warning", msg: "High traffic alert: Database read latency > 50ms." },
  { id: 3, time: "08:15 AM", type: "info", msg: "New player registry uploaded for Kolkata Knights." },
];

const CHAT_MESSAGES = [
  { id: 1, sender: "System", isAI: true, time: "11:00 AM", text: "Match prediction model updated." },
  { id: 2, sender: "Analyst_Dave", isAI: false, time: "11:05 AM", text: "Can we run the scenario for CHE winning next 2?" },
  { id: 3, sender: "CricAI", isAI: true, time: "11:06 AM", text: "If CHE wins next 2 matches, their qualification probability increases to 87.4%." },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);
  const [expandedMatch, setExpandedMatch] = useState<string | null>(null);

  return (
    <div className="flex h-screen w-full bg-[#111827] text-slate-300 font-sans overflow-hidden selection:bg-[#22c55e] selection:text-white">
      {/* Sidebar */}
      <div className="w-16 md:w-64 bg-[#1f2937] border-r border-slate-800 flex flex-col transition-all duration-300 z-10 flex-shrink-0">
        <div className="h-14 flex items-center justify-center md:justify-start px-0 md:px-4 border-b border-slate-800">
          <div className="w-8 h-8 bg-[#22c55e] rounded flex items-center justify-center text-white font-bold tracking-tighter">
            CO
          </div>
          <span className="hidden md:block ml-3 font-bold text-white tracking-wide text-sm">CRICOS DATA</span>
        </div>
        
        <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
          <NavItem active={activeTab === "overview"} onClick={() => setActiveTab("overview")} icon={<LayoutDashboard size={18} />} label="Overview" />
          <NavItem active={activeTab === "teams"} onClick={() => setActiveTab("teams")} icon={<Users size={18} />} label="Teams & Players" />
          <NavItem active={activeTab === "matches"} onClick={() => setActiveTab("matches")} icon={<Trophy size={18} />} label="Match View" />
          <NavItem active={activeTab === "notifications"} onClick={() => setActiveTab("notifications")} icon={<Bell size={18} />} label="Notifications" />
          <NavItem active={activeTab === "chat"} onClick={() => setActiveTab("chat")} icon={<MessageSquare size={18} />} label="AI Analyst Chat" />
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#111827]">
        {/* Header */}
        <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6 flex-shrink-0">
          <h1 className="text-lg font-semibold text-slate-100 capitalize">{activeTab.replace('-', ' ')}</h1>
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-2 text-[#22c55e]">
              <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
              SYSTEM OPERATIONAL
            </div>
            <div className="text-slate-500">v4.0.1</div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6 custom-scrollbar">
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "teams" && (
            <TeamsTab expandedTeam={expandedTeam} setExpandedTeam={setExpandedTeam} />
          )}
          {activeTab === "matches" && (
            <MatchesTab expandedMatch={expandedMatch} setExpandedMatch={setExpandedMatch} />
          )}
          {activeTab === "notifications" && <NotificationsTab />}
          {activeTab === "chat" && <ChatTab />}
        </main>
      </div>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
        active 
          ? "bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20" 
          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
      )}
    >
      {icon}
      <span className="hidden md:block font-medium">{label}</span>
    </button>
  );
}

function OverviewTab() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Stat Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="TOTAL MATCHES" value="45" sub="15 remaining" />
        <StatCard title="AVG 1ST INNS SCORE" value="168.4" sub="+4.2 from last season" trend="up" />
        <StatCard title="WICKET SPLIT" value="68% Pace" sub="32% Spin" />
        <StatCard title="API LATENCY" value="24ms" sub="P99: 45ms" trend="good" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Points Table */}
        <div className="lg:col-span-2 bg-[#1f2937] border border-slate-800 rounded-lg p-4">
          <h2 className="text-sm font-semibold text-slate-100 mb-4 uppercase tracking-wider">Tournament Standings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 font-mono uppercase bg-slate-900/50">
                <tr>
                  <th className="px-3 py-2 rounded-tl-md">Rnk</th>
                  <th className="px-3 py-2">Team</th>
                  <th className="px-3 py-2 text-right">P</th>
                  <th className="px-3 py-2 text-right">W</th>
                  <th className="px-3 py-2 text-right">L</th>
                  <th className="px-3 py-2 text-right">T</th>
                  <th className="px-3 py-2 text-right">NRR</th>
                  <th className="px-3 py-2 text-right font-bold text-[#22c55e] rounded-tr-md">Pts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 font-mono">
                {POINTS_TABLE.map((row) => (
                  <tr key={row.rank} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-3 py-2">{row.rank}</td>
                    <td className="px-3 py-2 text-slate-200 font-sans">{row.team}</td>
                    <td className="px-3 py-2 text-right">{row.p}</td>
                    <td className="px-3 py-2 text-right text-emerald-400">{row.w}</td>
                    <td className="px-3 py-2 text-right text-red-400">{row.l}</td>
                    <td className="px-3 py-2 text-right">{row.t}</td>
                    <td className="px-3 py-2 text-right">{row.nrr}</td>
                    <td className="px-3 py-2 text-right font-bold text-slate-100">{row.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-[#1f2937] border border-slate-800 rounded-lg p-4 flex flex-col">
          <h2 className="text-sm font-semibold text-slate-100 mb-4 uppercase tracking-wider">Win/Loss Distribution</h2>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TEAM_PROGRESS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 10, fontFamily: 'monospace' }} />
                <Tooltip 
                  cursor={{ fill: '#334155', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '4px', fontFamily: 'monospace', fontSize: '12px' }}
                />
                <Bar dataKey="won" stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} />
                <Bar dataKey="lost" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, sub, trend }: any) {
  return (
    <div className="bg-[#1f2937] border border-slate-800 rounded-lg p-4">
      <div className="text-[10px] font-mono text-slate-500 uppercase mb-1">{title}</div>
      <div className="text-2xl font-mono text-slate-100 font-bold mb-1 tracking-tight">{value}</div>
      <div className={cn(
        "text-xs font-mono",
        trend === 'up' ? "text-emerald-400" : trend === 'good' ? "text-[#22c55e]" : "text-slate-500"
      )}>
        {sub}
      </div>
    </div>
  );
}

function TeamsTab({ expandedTeam, setExpandedTeam }: any) {
  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-semibold text-slate-100 uppercase tracking-wider">Franchise Roster Data</h2>
        <div className="relative">
          <Filter size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
          <input 
            type="text" 
            placeholder="Filter teams..." 
            className="bg-[#1f2937] border border-slate-800 rounded-md pl-8 pr-3 py-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]"
          />
        </div>
      </div>

      <div className="bg-[#1f2937] border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 font-mono uppercase bg-slate-900/50 border-b border-slate-800">
            <tr>
              <th className="w-8 px-3 py-3"></th>
              <th className="px-3 py-3">Team Name</th>
              <th className="px-3 py-3">City Base</th>
              <th className="px-3 py-3 text-right">Squad Size</th>
              <th className="px-3 py-3">Captain</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {TEAMS.map((team) => (
              <React.Fragment key={team.id}>
                <tr 
                  className={cn("hover:bg-slate-800/30 transition-colors cursor-pointer", expandedTeam === team.id && "bg-slate-800/30")}
                  onClick={() => setExpandedTeam(expandedTeam === team.id ? null : team.id)}
                >
                  <td className="px-3 py-3 text-slate-500">
                    {expandedTeam === team.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </td>
                  <td className="px-3 py-3 font-medium text-slate-200">{team.name}</td>
                  <td className="px-3 py-3 text-slate-400">{team.city}</td>
                  <td className="px-3 py-3 text-right font-mono">{team.players}</td>
                  <td className="px-3 py-3 text-slate-400">{team.captain}</td>
                </tr>
                {expandedTeam === team.id && (
                  <tr>
                    <td colSpan={5} className="p-0 border-b-2 border-[#22c55e]">
                      <div className="bg-[#0f172a] p-4 inset-shadow-sm">
                        <table className="w-full text-xs text-left">
                          <thead className="text-[10px] text-slate-500 font-mono uppercase border-b border-slate-800">
                            <tr>
                              <th className="pb-2">Player</th>
                              <th className="pb-2">Role</th>
                              <th className="pb-2">Bat</th>
                              <th className="pb-2">Bowl</th>
                              <th className="pb-2 text-right">Runs</th>
                              <th className="pb-2 text-right">Wkts</th>
                              <th className="pb-2 text-right">Avg</th>
                              <th className="pb-2 text-right">SR</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/30 font-mono text-slate-300">
                            {team.squad.map(player => (
                              <tr key={player.id} className="hover:bg-slate-800/20">
                                <td className="py-2 font-sans text-slate-200">{player.name}</td>
                                <td className="py-2 text-slate-400">{player.role}</td>
                                <td className="py-2">{player.bat}</td>
                                <td className="py-2">{player.bowl}</td>
                                <td className="py-2 text-right text-emerald-400">{player.runs}</td>
                                <td className="py-2 text-right text-emerald-400">{player.wkts}</td>
                                <td className="py-2 text-right">{player.avg}</td>
                                <td className="py-2 text-right">{player.sr}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MatchesTab({ expandedMatch, setExpandedMatch }: any) {
  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <h2 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-6">Fixture Log</h2>
      
      <div className="bg-[#1f2937] border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 font-mono uppercase bg-slate-900/50 border-b border-slate-800">
            <tr>
              <th className="w-8 px-3 py-3"></th>
              <th className="px-3 py-3">Date</th>
              <th className="px-3 py-3">Matchup</th>
              <th className="px-3 py-3">Venue</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3 text-right">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {MATCHES.map((match) => (
              <React.Fragment key={match.id}>
                <tr 
                  className={cn("hover:bg-slate-800/30 transition-colors cursor-pointer", expandedMatch === match.id && "bg-slate-800/30")}
                  onClick={() => setExpandedMatch(expandedMatch === match.id ? null : match.id)}
                >
                  <td className="px-3 py-3 text-slate-500">
                    {expandedMatch === match.id ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </td>
                  <td className="px-3 py-3 font-mono text-slate-400">{match.date}</td>
                  <td className="px-3 py-3 font-medium text-slate-200">{match.teams}</td>
                  <td className="px-3 py-3 text-slate-400">{match.venue}</td>
                  <td className="px-3 py-3">
                    <span className={cn(
                      "px-2 py-0.5 text-[10px] font-mono rounded uppercase tracking-wider border",
                      match.status === 'Live' ? "bg-red-500/10 text-red-500 border-red-500/20" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                    )}>
                      {match.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-slate-300">{match.score}</td>
                </tr>
                {expandedMatch === match.id && (
                  <tr>
                    <td colSpan={6} className="p-0 border-b-2 border-indigo-500/30">
                      <div className="bg-[#0f172a] p-4 inset-shadow-sm flex flex-col gap-3">
                        <div className="text-[10px] text-slate-500 font-mono uppercase">Delivery Log (Recent Overs)</div>
                        <div className="flex flex-col gap-2">
                          {match.overs.map((over, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                              <span className="text-xs font-mono text-slate-500 w-8">OV {idx+1}</span>
                              <div className="flex gap-1.5">
                                {over.map((ball, i) => (
                                  <BallBadge key={i} ball={ball} />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BallBadge({ ball }: { ball: string }) {
  let bg = "bg-slate-700 text-slate-300 border-slate-600";
  
  if (ball === "W") bg = "bg-red-500/20 text-red-400 border-red-500/30";
  else if (ball === "4") bg = "bg-blue-500/20 text-blue-400 border-blue-500/30";
  else if (ball === "6") bg = "bg-purple-500/20 text-purple-400 border-purple-500/30";
  else if (ball !== ".") bg = "bg-[#22c55e]/20 text-[#22c55e] border-[#22c55e]/30";
  
  return (
    <div className={cn(
      "w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono border",
      bg
    )}>
      {ball}
    </div>
  );
}

function NotificationsTab() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-100 uppercase tracking-wider">System Logs</h2>
        <select className="bg-[#1f2937] border border-slate-800 rounded-md px-3 py-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-[#22c55e]">
          <option>All Severity</option>
          <option>Critical</option>
          <option>Warning</option>
          <option>Info</option>
        </select>
      </div>

      <div className="bg-[#1f2937] border border-slate-800 rounded-lg flex flex-col">
        {NOTIFICATIONS.map((notif, i) => (
          <div key={notif.id} className={cn(
            "p-4 flex gap-4 items-start hover:bg-slate-800/30 transition-colors",
            i !== NOTIFICATIONS.length - 1 && "border-b border-slate-800/50"
          )}>
            <div className="pt-0.5">
              {notif.type === 'success' && <CheckCircle2 size={16} className="text-emerald-500" />}
              {notif.type === 'warning' && <AlertCircle size={16} className="text-amber-500" />}
              {notif.type === 'info' && <Info size={16} className="text-blue-500" />}
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-300">{notif.msg}</p>
              <span className="text-[10px] font-mono text-slate-500 mt-1 block">{notif.time} • SYSTEM</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-[#1f2937] border border-slate-800 rounded-lg p-5 mt-8">
        <h3 className="text-xs font-semibold text-slate-100 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Log Preferences</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Match Data Sync Alerts</span>
            <div className="w-8 h-4 bg-[#22c55e] rounded-full relative cursor-pointer">
              <div className="w-3 h-3 bg-white rounded-full absolute right-0.5 top-0.5"></div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Database Latency Warnings</span>
            <div className="w-8 h-4 bg-[#22c55e] rounded-full relative cursor-pointer">
              <div className="w-3 h-3 bg-white rounded-full absolute right-0.5 top-0.5"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatTab() {
  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)] bg-[#1f2937] border border-slate-800 rounded-lg flex overflow-hidden">
      {/* Channels */}
      <div className="w-48 md:w-64 border-r border-slate-800 flex flex-col bg-[#111827]/50">
        <div className="p-3 border-b border-slate-800">
          <div className="text-xs font-mono text-slate-500 uppercase tracking-wider font-semibold">Channels</div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-3 py-2 text-sm text-[#22c55e] bg-[#22c55e]/10 rounded font-medium cursor-pointer"># predictions</div>
          <div className="px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 rounded cursor-pointer"># match-logs</div>
          <div className="px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 rounded cursor-pointer"># player-stats</div>
        </div>
      </div>
      
      {/* Thread */}
      <div className="flex-1 flex flex-col bg-[#1f2937]">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between shadow-sm">
          <div className="font-mono text-sm font-semibold text-slate-200"># predictions</div>
          <div className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">AI ASSISTANT ACTIVE</div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {CHAT_MESSAGES.map((msg) => (
            <div key={msg.id} className="flex gap-3">
              <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center flex-shrink-0 text-slate-400 border border-slate-700">
                {msg.isAI ? <MessageSquare size={14} className={cn(msg.sender === 'CricAI' && "text-[#22c55e]")}/> : <Users size={14} />}
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className={cn("text-xs font-semibold", msg.isAI ? "text-[#22c55e]" : "text-indigo-400")}>{msg.sender}</span>
                  {msg.isAI && <span className="text-[9px] bg-[#22c55e]/20 text-[#22c55e] px-1 rounded uppercase tracking-widest font-mono border border-[#22c55e]/30">AI</span>}
                  <span className="text-[10px] text-slate-500 font-mono">{msg.time}</span>
                </div>
                <div className="text-sm text-slate-300 leading-relaxed bg-slate-800/50 p-2.5 rounded-md rounded-tl-none border border-slate-800/50">
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-slate-800 bg-[#111827]/30">
          <div className="relative flex items-center">
            <input 
              type="text" 
              placeholder="Query CricAI or team members..." 
              className="w-full bg-[#0f172a] border border-slate-700 rounded-md pl-4 pr-10 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e] placeholder:text-slate-600 transition-shadow"
            />
            <button className="absolute right-2 p-1.5 bg-[#22c55e] text-[#111827] rounded hover:bg-[#16a34a] transition-colors">
              <Send size={14} className="ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
