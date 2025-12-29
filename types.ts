export interface Player {
  id: string;
  name: string;
}

export interface BatsmanStats {
  playerId: string;
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  isOut: boolean;
  wicketType?: string;
}

export interface BowlerStats {
  playerId: string;
  name: string;
  overs: number;
  balls: number;
  maidens: number;
  runs: number;
  wickets: number;
  wides: number;
  noBalls: number;
}

export interface Inning {
  battingTeamId: string;
  score: number;
  wickets: number;
  overs: number;
  balls: number;
  batsmen: BatsmanStats[];
  bowlers: BowlerStats[];
  extras: {
    wides: number;
    noBalls: number;
    byes: number;
    legByes: number;
  };
  currentBatsman1Id: string | null;
  currentBatsman2Id: string | null;
  currentBowlerId: string | null;
  ballHistory: BallRecord[];
}

export interface BallRecord {
  over: number;
  ball: number;
  bowlerId: string;
  batsmanId: string;
  runs: number;
  isWicket: boolean;
  isExtra: boolean;
  extraType?: 'wide' | 'no-ball' | 'bye' | 'leg-bye';
}

export interface Match {
  id: string;
  team1: { id: string; name: string; players: Player[] };
  team2: { id: string; name: string; players: Player[] };
  totalOvers: number;
  currentInningIndex: 0 | 1;
  innings: [Inning, Inning | null];
  status: 'upcoming' | 'ongoing' | 'completed';
  venue: string;
  toss: {
    winnerId: string;
    decision: 'bat' | 'bowl';
  };
}

export type BallResult = 0 | 1 | 2 | 3 | 4 | 6 | 'W' | 'Wd' | 'Nb' | 'B' | 'Lb';