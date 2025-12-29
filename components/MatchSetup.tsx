
import React, { useState } from 'react';
import { Match, Player } from '../types';

interface MatchSetupProps {
  onStart: (match: Match) => void;
}

const MatchSetup: React.FC<MatchSetupProps> = ({ onStart }) => {
  const [team1Name, setTeam1Name] = useState('India');
  const [team2Name, setTeam2Name] = useState('Australia');
  const [overs, setOvers] = useState(20);
  const [venue, setVenue] = useState('Wankhede Stadium');

  const generateDefaultPlayers = (prefix: string): Player[] => 
    Array.from({ length: 11 }, (_, i) => ({
      id: `${prefix}-p${i + 1}`,
      name: `${prefix} Player ${i + 1}`
    }));

  const handleStart = () => {
    const newMatch: Match = {
      id: crypto.randomUUID(),
      team1: { id: 't1', name: team1Name, players: generateDefaultPlayers(team1Name) },
      team2: { id: 't2', name: team2Name, players: generateDefaultPlayers(team2Name) },
      totalOvers: overs,
      venue: venue,
      currentInningIndex: 0,
      status: 'ongoing',
      toss: { winnerId: 't1', decision: 'bat' },
      innings: [
        {
          battingTeamId: 't1',
          score: 0,
          wickets: 0,
          overs: 0,
          balls: 0,
          batsmen: [],
          bowlers: [],
          extras: { wides: 0, noBalls: 0, byes: 0, legByes: 0 },
          currentBatsman1Id: 't1-p1',
          currentBatsman2Id: 't1-p2',
          currentBowlerId: 't2-p11',
          ballHistory: [],
        },
        null
      ]
    };

    // Initialize initial players in stats
    const inning = newMatch.innings[0]!;
    inning.batsmen = [
      { playerId: 't1-p1', name: `${team1Name} Player 1`, runs: 0, balls: 0, fours: 0, sixes: 0, isOut: false },
      { playerId: 't1-p2', name: `${team1Name} Player 2`, runs: 0, balls: 0, fours: 0, sixes: 0, isOut: false }
    ];
    inning.bowlers = [
      { playerId: 't2-p11', name: `${team2Name} Player 11`, overs: 0, balls: 0, maidens: 0, runs: 0, wickets: 0, wides: 0, noBalls: 0 }
    ];

    onStart(newMatch);
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-xl border border-slate-100">
      <h2 className="text-3xl font-bold text-slate-800 mb-8 flex items-center">
        <span className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center text-white mr-3">🏏</span>
        Initialize Match
      </h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Team 1 (Batting First)</label>
            <input 
              type="text" 
              value={team1Name} 
              onChange={(e) => setTeam1Name(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Team 2</label>
            <input 
              type="text" 
              value={team2Name} 
              onChange={(e) => setTeam2Name(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Total Overs</label>
            <input 
              type="number" 
              value={overs} 
              onChange={(e) => setOvers(parseInt(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Venue</label>
            <input 
              type="text" 
              value={venue} 
              onChange={(e) => setVenue(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
          </div>
        </div>

        <button 
          onClick={handleStart}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-100 transition-all transform active:scale-[0.98]"
        >
          Start Match
        </button>
      </div>
    </div>
  );
};

export default MatchSetup;
