import { db } from "@workspace/db";
import {
  teamsTable,
  playersTable,
  matchesTable,
  notificationsTable,
  chatMessagesTable,
} from "@workspace/db";

async function seed() {
  console.log("Seeding cricket tournament data...");

  // Teams
  const teams = await db.insert(teamsTable).values([
    { name: "Mumbai Indians", shortName: "MI", city: "Mumbai", primaryColor: "#004BA0", secondaryColor: "#D1AB3E", captain: "Rohit Sharma" },
    { name: "Chennai Super Kings", shortName: "CSK", city: "Chennai", primaryColor: "#FFFF00", secondaryColor: "#0081E9", captain: "MS Dhoni" },
    { name: "Royal Challengers Bangalore", shortName: "RCB", city: "Bangalore", primaryColor: "#EC1C24", secondaryColor: "#000000", captain: "Virat Kohli" },
    { name: "Kolkata Knight Riders", shortName: "KKR", city: "Kolkata", primaryColor: "#3A225D", secondaryColor: "#B3A123", captain: "Shreyas Iyer" },
    { name: "Delhi Capitals", shortName: "DC", city: "Delhi", primaryColor: "#0078BC", secondaryColor: "#EF1C25", captain: "David Warner" },
    { name: "Sunrisers Hyderabad", shortName: "SRH", city: "Hyderabad", primaryColor: "#F7A721", secondaryColor: "#E95B10", captain: "Pat Cummins" },
    { name: "Rajasthan Royals", shortName: "RR", city: "Jaipur", primaryColor: "#254AA5", secondaryColor: "#FF69B4", captain: "Sanju Samson" },
    { name: "Punjab Kings", shortName: "PBKS", city: "Chandigarh", primaryColor: "#ED1F27", secondaryColor: "#A7A9AC", captain: "Shikhar Dhawan" },
  ]).returning();

  console.log(`Inserted ${teams.length} teams`);

  // Players for MI (id=1) and CSK (id=2)
  const miTeam = teams.find(t => t.shortName === "MI")!;
  const cskTeam = teams.find(t => t.shortName === "CSK")!;
  const rcbTeam = teams.find(t => t.shortName === "RCB")!;
  const kkrTeam = teams.find(t => t.shortName === "KKR")!;
  const dcTeam = teams.find(t => t.shortName === "DC")!;
  const srhTeam = teams.find(t => t.shortName === "SRH")!;
  const rrTeam = teams.find(t => t.shortName === "RR")!;
  const pbksTeam = teams.find(t => t.shortName === "PBKS")!;

  const players = await db.insert(playersTable).values([
    // MI players
    { teamId: miTeam.id, name: "Rohit Sharma", jerseyNumber: 45, role: "batsman", battingStyle: "right_hand", runsScored: 412, matchesPlayed: 10, battingAverage: 41.2, strikeRate: 138.5, highestScore: 87, fifties: 3, hundreds: 0 },
    { teamId: miTeam.id, name: "Ishan Kishan", jerseyNumber: 32, role: "wicket_keeper", battingStyle: "left_hand", runsScored: 387, matchesPlayed: 10, battingAverage: 38.7, strikeRate: 152.3, highestScore: 81, fifties: 2, hundreds: 0 },
    { teamId: miTeam.id, name: "Suryakumar Yadav", jerseyNumber: 73, role: "batsman", battingStyle: "right_hand", runsScored: 498, matchesPlayed: 10, battingAverage: 55.3, strikeRate: 168.2, highestScore: 103, fifties: 3, hundreds: 1 },
    { teamId: miTeam.id, name: "Hardik Pandya", jerseyNumber: 33, role: "all_rounder", battingStyle: "right_hand", bowlingStyle: "right_arm_fast_medium", runsScored: 278, wicketsTaken: 11, matchesPlayed: 10, battingAverage: 34.7, strikeRate: 147.8, highestScore: 62, fifties: 1, hundreds: 0, bowlingAverage: 25.8, economyRate: 8.9 },
    { teamId: miTeam.id, name: "Jasprit Bumrah", jerseyNumber: 93, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_fast", runsScored: 15, wicketsTaken: 18, matchesPlayed: 10, battingAverage: 5.0, strikeRate: 75.0, highestScore: 8, bowlingAverage: 18.2, economyRate: 6.8, bestBowling: "4/14" },
    { teamId: miTeam.id, name: "Kieron Pollard", jerseyNumber: 55, role: "all_rounder", battingStyle: "right_hand", bowlingStyle: "right_arm_medium_fast", runsScored: 201, wicketsTaken: 7, matchesPlayed: 10, battingAverage: 28.7, strikeRate: 163.4, highestScore: 55, fifties: 1, hundreds: 0, bowlingAverage: 33.1, economyRate: 9.2 },
    { teamId: miTeam.id, name: "Tim David", jerseyNumber: 8, role: "batsman", battingStyle: "right_hand", runsScored: 189, matchesPlayed: 9, battingAverage: 31.5, strikeRate: 178.3, highestScore: 45, fifties: 0, hundreds: 0 },
    { teamId: miTeam.id, name: "Tilak Varma", jerseyNumber: 9, role: "batsman", battingStyle: "left_hand", runsScored: 256, matchesPlayed: 10, battingAverage: 32.0, strikeRate: 141.7, highestScore: 61, fifties: 2, hundreds: 0 },
    { teamId: miTeam.id, name: "Kumar Kartikeya", jerseyNumber: 17, role: "bowler", battingStyle: "right_hand", bowlingStyle: "left_arm_chinaman", runsScored: 12, wicketsTaken: 13, matchesPlayed: 10, battingAverage: 4.0, strikeRate: 60.0, highestScore: 6, bowlingAverage: 22.3, economyRate: 7.6, bestBowling: "3/22" },
    { teamId: miTeam.id, name: "Ramandeep Singh", jerseyNumber: 7, role: "all_rounder", battingStyle: "right_hand", bowlingStyle: "right_arm_medium", runsScored: 132, wicketsTaken: 8, matchesPlayed: 10, battingAverage: 22.0, strikeRate: 145.1, highestScore: 38, bowlingAverage: 29.5, economyRate: 9.1 },
    { teamId: miTeam.id, name: "Piyush Chawla", jerseyNumber: 11, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_leg_spin", runsScored: 8, wicketsTaken: 10, matchesPlayed: 10, battingAverage: 4.0, strikeRate: 57.1, highestScore: 5, bowlingAverage: 27.4, economyRate: 7.8, bestBowling: "3/19" },

    // CSK players
    { teamId: cskTeam.id, name: "MS Dhoni", jerseyNumber: 7, role: "wicket_keeper", battingStyle: "right_hand", runsScored: 298, matchesPlayed: 10, battingAverage: 49.7, strikeRate: 169.3, highestScore: 58, fifties: 2, hundreds: 0 },
    { teamId: cskTeam.id, name: "Ruturaj Gaikwad", jerseyNumber: 31, role: "batsman", battingStyle: "right_hand", runsScored: 521, matchesPlayed: 10, battingAverage: 52.1, strikeRate: 149.2, highestScore: 108, fifties: 3, hundreds: 1 },
    { teamId: cskTeam.id, name: "Devon Conway", jerseyNumber: 19, role: "batsman", battingStyle: "left_hand", runsScored: 378, matchesPlayed: 10, battingAverage: 37.8, strikeRate: 139.4, highestScore: 79, fifties: 3, hundreds: 0 },
    { teamId: cskTeam.id, name: "Shivam Dube", jerseyNumber: 25, role: "all_rounder", battingStyle: "left_hand", bowlingStyle: "right_arm_medium", runsScored: 267, wicketsTaken: 5, matchesPlayed: 10, battingAverage: 33.4, strikeRate: 158.9, highestScore: 72, fifties: 2, hundreds: 0, bowlingAverage: 38.2, economyRate: 9.6 },
    { teamId: cskTeam.id, name: "Deepak Chahar", jerseyNumber: 90, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_medium_swing", runsScored: 21, wicketsTaken: 16, matchesPlayed: 10, battingAverage: 7.0, strikeRate: 77.8, highestScore: 10, bowlingAverage: 21.3, economyRate: 7.1, bestBowling: "4/13" },
    { teamId: cskTeam.id, name: "Ravindra Jadeja", jerseyNumber: 8, role: "all_rounder", battingStyle: "left_hand", bowlingStyle: "left_arm_orthodox", runsScored: 187, wicketsTaken: 12, matchesPlayed: 10, battingAverage: 26.7, strikeRate: 143.8, highestScore: 47, bowlingAverage: 24.6, economyRate: 7.3, bestBowling: "3/18" },
    { teamId: cskTeam.id, name: "Ambati Rayudu", jerseyNumber: 3, role: "batsman", battingStyle: "right_hand", runsScored: 214, matchesPlayed: 9, battingAverage: 26.7, strikeRate: 135.4, highestScore: 56, fifties: 1, hundreds: 0 },
    { teamId: cskTeam.id, name: "Tushar Deshpande", jerseyNumber: 29, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_fast_medium", runsScored: 10, wicketsTaken: 14, matchesPlayed: 10, battingAverage: 5.0, strikeRate: 50.0, highestScore: 7, bowlingAverage: 24.1, economyRate: 8.4, bestBowling: "3/21" },
    { teamId: cskTeam.id, name: "Mitchell Santner", jerseyNumber: 72, role: "all_rounder", battingStyle: "left_hand", bowlingStyle: "left_arm_orthodox", runsScored: 122, wicketsTaken: 9, matchesPlayed: 10, battingAverage: 20.3, strikeRate: 131.2, highestScore: 34, bowlingAverage: 26.7, economyRate: 7.5 },
    { teamId: cskTeam.id, name: "Ben Stokes", jerseyNumber: 55, role: "all_rounder", battingStyle: "left_hand", bowlingStyle: "right_arm_fast_medium", runsScored: 198, wicketsTaken: 6, matchesPlayed: 8, battingAverage: 28.3, strikeRate: 152.3, highestScore: 67, fifties: 1, hundreds: 0, bowlingAverage: 32.8, economyRate: 9.3 },

    // RCB players
    { teamId: rcbTeam.id, name: "Virat Kohli", jerseyNumber: 18, role: "batsman", battingStyle: "right_hand", runsScored: 587, matchesPlayed: 10, battingAverage: 65.2, strikeRate: 151.3, highestScore: 113, fifties: 3, hundreds: 2 },
    { teamId: rcbTeam.id, name: "Faf du Plessis", jerseyNumber: 13, role: "batsman", battingStyle: "right_hand", runsScored: 421, matchesPlayed: 10, battingAverage: 42.1, strikeRate: 148.8, highestScore: 96, fifties: 3, hundreds: 0 },
    { teamId: rcbTeam.id, name: "Glenn Maxwell", jerseyNumber: 32, role: "all_rounder", battingStyle: "right_hand", bowlingStyle: "right_arm_off_spin", runsScored: 312, wicketsTaken: 8, matchesPlayed: 10, battingAverage: 35.0, strikeRate: 179.3, highestScore: 74, fifties: 2, hundreds: 0, bowlingAverage: 29.5, economyRate: 8.7 },
    { teamId: rcbTeam.id, name: "Mohammed Siraj", jerseyNumber: 73, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_fast_medium", runsScored: 18, wicketsTaken: 15, matchesPlayed: 10, battingAverage: 6.0, strikeRate: 66.7, highestScore: 9, bowlingAverage: 22.8, economyRate: 7.9, bestBowling: "4/21" },

    // KKR
    { teamId: kkrTeam.id, name: "Shreyas Iyer", jerseyNumber: 7, role: "batsman", battingStyle: "right_hand", runsScored: 445, matchesPlayed: 10, battingAverage: 44.5, strikeRate: 144.2, highestScore: 96, fifties: 4, hundreds: 0 },
    { teamId: kkrTeam.id, name: "Andre Russell", jerseyNumber: 12, role: "all_rounder", battingStyle: "right_hand", bowlingStyle: "right_arm_fast_medium", runsScored: 298, wicketsTaken: 13, matchesPlayed: 10, battingAverage: 37.2, strikeRate: 188.6, highestScore: 65, fifties: 2, hundreds: 0, bowlingAverage: 23.5, economyRate: 9.8, bestBowling: "3/24" },
    { teamId: kkrTeam.id, name: "Sunil Narine", jerseyNumber: 11, role: "all_rounder", battingStyle: "left_hand", bowlingStyle: "right_arm_off_spin", runsScored: 312, wicketsTaken: 11, matchesPlayed: 10, battingAverage: 34.7, strikeRate: 165.3, highestScore: 71, fifties: 2, hundreds: 0, bowlingAverage: 21.9, economyRate: 6.7 },

    // DC
    { teamId: dcTeam.id, name: "David Warner", jerseyNumber: 31, role: "batsman", battingStyle: "left_hand", runsScored: 456, matchesPlayed: 10, battingAverage: 45.6, strikeRate: 152.0, highestScore: 92, fifties: 4, hundreds: 0 },
    { teamId: dcTeam.id, name: "Axar Patel", jerseyNumber: 20, role: "all_rounder", battingStyle: "left_hand", bowlingStyle: "left_arm_orthodox", runsScored: 187, wicketsTaken: 14, matchesPlayed: 10, battingAverage: 23.4, strikeRate: 139.6, highestScore: 51, fifties: 1, hundreds: 0, bowlingAverage: 20.5, economyRate: 7.2 },
    { teamId: dcTeam.id, name: "Anrich Nortje", jerseyNumber: 9, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_fast", runsScored: 11, wicketsTaken: 17, matchesPlayed: 10, battingAverage: 5.5, strikeRate: 55.0, highestScore: 6, bowlingAverage: 19.7, economyRate: 7.4, bestBowling: "4/16" },

    // SRH
    { teamId: srhTeam.id, name: "Pat Cummins", jerseyNumber: 30, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_fast", runsScored: 45, wicketsTaken: 16, matchesPlayed: 10, battingAverage: 9.0, strikeRate: 100.0, highestScore: 18, bowlingAverage: 21.4, economyRate: 7.6, bestBowling: "3/19" },
    { teamId: srhTeam.id, name: "Heinrich Klaasen", jerseyNumber: 42, role: "wicket_keeper", battingStyle: "right_hand", runsScored: 412, matchesPlayed: 10, battingAverage: 41.2, strikeRate: 172.5, highestScore: 89, fifties: 3, hundreds: 0 },
    { teamId: srhTeam.id, name: "Mayank Agarwal", jerseyNumber: 8, role: "batsman", battingStyle: "right_hand", runsScored: 378, matchesPlayed: 10, battingAverage: 37.8, strikeRate: 148.6, highestScore: 78, fifties: 3, hundreds: 0 },

    // RR
    { teamId: rrTeam.id, name: "Sanju Samson", jerseyNumber: 9, role: "wicket_keeper", battingStyle: "right_hand", runsScored: 467, matchesPlayed: 10, battingAverage: 46.7, strikeRate: 155.7, highestScore: 99, fifties: 4, hundreds: 0 },
    { teamId: rrTeam.id, name: "Jos Buttler", jerseyNumber: 6, role: "batsman", battingStyle: "right_hand", runsScored: 521, matchesPlayed: 10, battingAverage: 52.1, strikeRate: 161.2, highestScore: 116, fifties: 3, hundreds: 1 },
    { teamId: rrTeam.id, name: "Yuzvendra Chahal", jerseyNumber: 3, role: "bowler", battingStyle: "right_hand", bowlingStyle: "right_arm_leg_spin", runsScored: 9, wicketsTaken: 20, matchesPlayed: 10, battingAverage: 4.5, strikeRate: 56.2, highestScore: 5, bowlingAverage: 17.6, economyRate: 7.2, bestBowling: "5/22" },

    // PBKS
    { teamId: pbksTeam.id, name: "Shikhar Dhawan", jerseyNumber: 25, role: "batsman", battingStyle: "left_hand", runsScored: 389, matchesPlayed: 10, battingAverage: 38.9, strikeRate: 136.5, highestScore: 83, fifties: 3, hundreds: 0 },
    { teamId: pbksTeam.id, name: "Liam Livingstone", jerseyNumber: 23, role: "all_rounder", battingStyle: "right_hand", bowlingStyle: "right_arm_leg_spin", runsScored: 312, wicketsTaken: 9, matchesPlayed: 10, battingAverage: 34.7, strikeRate: 171.4, highestScore: 83, fifties: 2, hundreds: 0, bowlingAverage: 28.3, economyRate: 8.4 },
    { teamId: pbksTeam.id, name: "Arshdeep Singh", jerseyNumber: 2, role: "bowler", battingStyle: "left_hand", bowlingStyle: "left_arm_fast_medium", runsScored: 12, wicketsTaken: 18, matchesPlayed: 10, battingAverage: 6.0, strikeRate: 60.0, highestScore: 8, bowlingAverage: 19.8, economyRate: 7.4, bestBowling: "4/11" },
  ]).returning();

  console.log(`Inserted ${players.length} players`);

  // Refresh team refs
  const now = new Date();
  const makeDate = (offsetDays: number, hour = 19, minute = 30) => {
    const d = new Date(now);
    d.setDate(d.getDate() + offsetDays);
    d.setHours(hour, minute, 0, 0);
    return d;
  };

  const miId = miTeam.id; const cskId = cskTeam.id;
  const rcbId = rcbTeam.id; const kkrId = kkrTeam.id;
  const dcId = dcTeam.id; const srhId = srhTeam.id;
  const rrId = rrTeam.id; const pbksId = pbksTeam.id;

  const miPlayers = players.filter(p => p.teamId === miId);
  const cskPlayers = players.filter(p => p.teamId === cskId);

  const miXI = miPlayers.slice(0, 11).map(p => p.id);
  const cskXI = cskPlayers.slice(0, 11).map(p => p.id);

  const matches = await db.insert(matchesTable).values([
    // Completed matches
    {
      team1Id: miId, team2Id: cskId, venue: "Wankhede Stadium, Mumbai",
      scheduledAt: makeDate(-7), status: "completed",
      team1Score: 189, team1Wickets: 4, team1Overs: 20,
      team2Score: 176, team2Wickets: 8, team2Overs: 20,
      result: "MI won by 13 runs", tossWinner: "MI", tossDecision: "bat",
    },
    {
      team1Id: rcbId, team2Id: kkrId, venue: "M Chinnaswamy Stadium, Bangalore",
      scheduledAt: makeDate(-6), status: "completed",
      team1Score: 201, team1Wickets: 3, team1Overs: 20,
      team2Score: 198, team2Wickets: 9, team2Overs: 20,
      result: "RCB won by 3 runs", tossWinner: "KKR", tossDecision: "field",
    },
    {
      team1Id: dcId, team2Id: srhId, venue: "Arun Jaitley Stadium, Delhi",
      scheduledAt: makeDate(-5), status: "completed",
      team1Score: 167, team1Wickets: 8, team1Overs: 20,
      team2Score: 171, team2Wickets: 5, team2Overs: 18.4,
      result: "SRH won by 5 wickets", tossWinner: "DC", tossDecision: "bat",
    },
    {
      team1Id: rrId, team2Id: pbksId, venue: "Sawai Mansingh Stadium, Jaipur",
      scheduledAt: makeDate(-4), status: "completed",
      team1Score: 213, team1Wickets: 6, team1Overs: 20,
      team2Score: 186, team2Wickets: 9, team2Overs: 20,
      result: "RR won by 27 runs", tossWinner: "RR", tossDecision: "bat",
    },
    {
      team1Id: cskId, team2Id: rcbId, venue: "MA Chidambaram Stadium, Chennai",
      scheduledAt: makeDate(-3), status: "completed",
      team1Score: 176, team1Wickets: 7, team1Overs: 20,
      team2Score: 178, team2Wickets: 4, team2Overs: 19.1,
      result: "RCB won by 6 wickets", tossWinner: "CSK", tossDecision: "bat",
    },
    {
      team1Id: kkrId, team2Id: dcId, venue: "Eden Gardens, Kolkata",
      scheduledAt: makeDate(-2), status: "completed",
      team1Score: 185, team1Wickets: 5, team1Overs: 20,
      team2Score: 181, team2Wickets: 7, team2Overs: 20,
      result: "KKR won by 4 runs", tossWinner: "DC", tossDecision: "field",
    },
    // Live match today
    {
      team1Id: miId, team2Id: rcbId, venue: "Wankhede Stadium, Mumbai",
      scheduledAt: makeDate(0, 15, 30), status: "live",
      team1Score: 186, team1Wickets: 4, team1Overs: 18.2,
      team2Score: null, team2Wickets: null, team2Overs: null,
      result: null, tossWinner: "RCB", tossDecision: "field",
      team1PlayingXI: miXI,
      team2PlayingXI: cskXI,
      overByOver: [
        { overNumber: 1, runs: 8, wickets: 0, deliveries: ["1", "1", "0", "4", "1", "1"], bowlerName: "Mohammed Siraj" },
        { overNumber: 2, runs: 12, wickets: 0, deliveries: ["2", "1", "6", "1", "1", "1"], bowlerName: "Mohammed Siraj" },
        { overNumber: 3, runs: 6, wickets: 1, deliveries: ["0", "1", "W", "1", "2", "2"], bowlerName: "Glenn Maxwell" },
        { overNumber: 4, runs: 14, wickets: 0, deliveries: ["4", "1", "1", "4", "2", "2"], bowlerName: "Glenn Maxwell" },
        { overNumber: 5, runs: 9, wickets: 0, deliveries: ["1", "1", "4", "1", "0", "2"], bowlerName: "Harshal Patel" },
        { overNumber: 6, runs: 18, wickets: 0, deliveries: ["6", "4", "1", "4", "1", "2"], bowlerName: "Harshal Patel" },
        { overNumber: 7, runs: 7, wickets: 1, deliveries: ["1", "W", "1", "2", "1", "2"], bowlerName: "Yuzuvendra Chahal" },
        { overNumber: 8, runs: 11, wickets: 0, deliveries: ["4", "1", "0", "2", "1", "3"], bowlerName: "Wanindu Hasaranga" },
        { overNumber: 9, runs: 10, wickets: 0, deliveries: ["1", "2", "1", "4", "0", "2"], bowlerName: "Wanindu Hasaranga" },
        { overNumber: 10, runs: 13, wickets: 0, deliveries: ["6", "1", "0", "2", "1", "3"], bowlerName: "Mohammed Siraj" },
        { overNumber: 11, runs: 8, wickets: 0, deliveries: ["2", "1", "1", "0", "2", "2"], bowlerName: "Mohammed Siraj" },
        { overNumber: 12, runs: 12, wickets: 0, deliveries: ["4", "1", "2", "1", "0", "4"], bowlerName: "Glenn Maxwell" },
        { overNumber: 13, runs: 15, wickets: 1, deliveries: ["6", "2", "1", "W", "1", "5"], bowlerName: "Harshal Patel" },
        { overNumber: 14, runs: 9, wickets: 0, deliveries: ["1", "2", "0", "4", "1", "1"], bowlerName: "Harshal Patel" },
        { overNumber: 15, runs: 14, wickets: 0, deliveries: ["4", "1", "4", "1", "2", "2"], bowlerName: "Wanindu Hasaranga" },
        { overNumber: 16, runs: 11, wickets: 0, deliveries: ["1", "6", "1", "0", "2", "1"], bowlerName: "Mohammed Siraj" },
        { overNumber: 17, runs: 16, wickets: 0, deliveries: ["4", "1", "6", "1", "2", "2"], bowlerName: "Glenn Maxwell" },
        { overNumber: 18, runs: 9, wickets: 1, deliveries: ["2", "1", "1", "W", "1", "4"], bowlerName: "Mohammed Siraj" },
        { overNumber: 19, runs: 5, wickets: 0, deliveries: ["1", "1", "2", "0", "1"], bowlerName: "Harshal Patel" },
      ],
    },
    // Scheduled matches
    {
      team1Id: srhId, team2Id: rrId, venue: "Rajiv Gandhi Intl Stadium, Hyderabad",
      scheduledAt: makeDate(0, 19, 30), status: "scheduled",
    },
    {
      team1Id: cskId, team2Id: kkrId, venue: "MA Chidambaram Stadium, Chennai",
      scheduledAt: makeDate(1), status: "scheduled",
    },
    {
      team1Id: dcId, team2Id: pbksId, venue: "Arun Jaitley Stadium, Delhi",
      scheduledAt: makeDate(2), status: "scheduled",
    },
    {
      team1Id: miId, team2Id: srhId, venue: "Wankhede Stadium, Mumbai",
      scheduledAt: makeDate(3), status: "scheduled",
    },
    {
      team1Id: rcbId, team2Id: rrId, venue: "M Chinnaswamy Stadium, Bangalore",
      scheduledAt: makeDate(4), status: "scheduled",
    },
  ]).returning();

  console.log(`Inserted ${matches.length} matches`);

  // Notifications
  await db.insert(notificationsTable).values([
    { type: "score_milestone", title: "Century Alert!", message: "Virat Kohli smashes 113* off 71 balls for RCB vs CSK", matchId: matches.find(m => m.team1Id === rcbId)?.id, isRead: false },
    { type: "wicket", title: "Wicket!", message: "Jasprit Bumrah bowled out Shikhar Dhawan for 0 — MI vs PBKS", isRead: false },
    { type: "match_start", title: "Match Starting Soon", message: "MI vs RCB at Wankhede Stadium — Toss in 30 minutes", matchId: matches.find(m => m.status === "live")?.id, isRead: false },
    { type: "score_milestone", title: "Half Century!", message: "Suryakumar Yadav reaches 50 off 28 balls — blazing innings!", isRead: true },
    { type: "wicket", title: "Key Wicket!", message: "Deepak Chahar dismisses Faf du Plessis LBW for 32 — CSK vs RCB", isRead: true },
    { type: "score_milestone", title: "Century Alert!", message: "Jos Buttler hits 116* off 64 balls — magnificent form for RR", isRead: true },
    { type: "match_start", title: "Match Started", message: "RR vs PBKS is underway at Sawai Mansingh Stadium", isRead: true },
    { type: "wicket", title: "5-Wicket Haul!", message: "Yuzvendra Chahal takes 5/22 — destroys PBKS batting lineup", isRead: true },
  ]);

  console.log("Inserted notifications");

  // Chat messages
  await db.insert(chatMessagesTable).values([
    // All team
    { channelId: "all_team", senderName: "Tournament Director", senderRole: "admin", content: "Welcome to the 2026 IPL season! All teams please confirm squad availability by EOD.", isAi: false },
    { channelId: "all_team", senderName: "Rohit Sharma", senderRole: "player", content: "MI squad all confirmed and ready. Looking forward to a great season!", isAi: false },
    { channelId: "all_team", senderName: "MS Dhoni", senderRole: "player", content: "CSK squad confirmed. Good luck everyone.", isAi: false },
    { channelId: "all_team", senderName: "Virat Kohli", senderRole: "player", content: "RCB is pumped! This is our year. Ee sala cup namde!", isAi: false },
    { channelId: "all_team", senderName: "Tournament Director", senderRole: "admin", content: "Match 8 venue has changed — please check the updated schedule in the app.", isAi: false },
    // Management
    { channelId: "management", senderName: "Head Coach", senderRole: "coach", content: "Strategy session at 3pm today — mandatory for all team managers.", isAi: false },
    { channelId: "management", senderName: "MI Team Manager", senderRole: "manager", content: "Noted. Bumrah's fitness report submitted — he's cleared for tonight.", isAi: false },
    { channelId: "management", senderName: "Head Coach", senderRole: "coach", content: "Great news. Pitch report shows it'll be a batting paradise at Wankhede.", isAi: false },
    { channelId: "management", senderName: "RCB Team Manager", senderRole: "manager", content: "Our analysis suggests a par score around 185-190. Plan accordingly.", isAi: false },
    // AI Assistant
    { channelId: "ai_assistant", senderName: "Rahul", senderRole: "player", content: "Who is currently leading the run charts?", isAi: false },
    { channelId: "ai_assistant", senderName: "Tournament AI", senderRole: "ai", content: "Virat Kohli (RCB) leads the run charts with 587 runs from 10 matches at an average of 65.2 and strike rate of 151.3, including 2 centuries and 3 half-centuries.", isAi: true },
    { channelId: "ai_assistant", senderName: "Priya", senderRole: "manager", content: "What's the current live match score?", isAi: false },
    { channelId: "ai_assistant", senderName: "Tournament AI", senderRole: "ai", content: "MI vs RCB is live at Wankhede. MI batting: 186/4 after 18.2 overs. Hardik Pandya (52* off 31) and SKY (38* off 22) are at the crease. RCB need to restrict them to under 210.", isAi: true },
  ]);

  console.log("Inserted chat messages");
  console.log("Seed complete!");
  process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed:", err);
  process.exit(1);
});
