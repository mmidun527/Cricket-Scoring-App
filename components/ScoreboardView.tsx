
import React from 'react';
import { Match, Inning } from '../types';

interface ScoreboardViewProps {
  match: Match;
}

const ScoreboardView: React.FC<ScoreboardViewProps> = ({ match }) => {
  const currentInning = match.innings[match.currentInningIndex]!;
  const battingTeam = match.currentInningIndex === 0 ? match.team1 : match.team2;
  const bowlingTeam = match.currentInningIndex === 0 ? match.team2 : match.team1;

  const batsman1 = currentInning.batsmen.find(b => b.playerId === currentInning.currentBatsman1Id);
  const batsman2 = currentInning.batsmen.find(b => b.playerId === currentInning.currentBatsman2Id);
  const bowler = currentInning.bowlers.find(b => b.playerId === currentInning.currentBowlerId);

  const runRate = currentInning.overs > 0 || currentInning.balls > 0 
    ? (currentInning.score / (currentInning.overs + currentInning.balls / 6)).toFixed(2)
    : "0.00";

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-green-800 to-green-950 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <span className="text-8xl font-black">CRIC</span>
        </div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-medium tracking-wide opacity-80">{battingTeam.name} Innings</h2>
            <span className="bg-white/10 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              Live
            </span>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-baseline gap-2">
                <h1 className="text-7xl font-black leading-none">{currentInning.score}</h1>
                <span className="text-4xl font-light opacity-60">/ {currentInning.wickets}</span>
              </div>
              <p className="text-xl mt-2 opacity-80">
                Overs: <span className="font-bold">{currentInning.overs}.{currentInning.balls}</span>
                <span className="mx-3 opacity-30">|</span>
                Target: <span className="font-bold">{match.currentInningIndex === 1 ? match.innings[0]!.score + 1 : '---'}</span>
              </p>
            </div>

            <div className="text-right">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 inline-block">
                <p className="text-xs uppercase font-bold opacity-60 mb-1">Current Run Rate</p>
                <p className="text-2xl font-black tracking-tight">{runRate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between mb-4 pb-2 border-b border-slate-50">
            <h3 className="font-bold text-slate-800">Batting</h3>
            <div className="flex gap-8 text-xs font-bold text-slate-400">
              <span>R</span>
              <span>B</span>
              <span>4s</span>
              <span>6s</span>
              <span>SR</span>
            </div>
          </div>
          <div className="space-y-3">
            {[batsman1, batsman2].filter(Boolean).map((b, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <p className="font-medium text-slate-700">
                  {b!.name} {idx === 0 && <span className="text-green-600 ml-1">*</span>}
                </p>
                <div className="flex gap-8 text-sm font-bold tabular-nums">
                  <span className="w-4 text-center">{b!.runs}</span>
                  <span className="w-4 text-center opacity-40">{b!.balls}</span>
                  <span className="w-4 text-center opacity-40">{b!.fours}</span>
                  <span className="w-4 text-center opacity-40">{b!.sixes}</span>
                  <span className="w-8 text-right opacity-60">{b!.balls > 0 ? ((b!.runs/b!.balls)*100).toFixed(1) : '0.0'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between mb-4 pb-2 border-b border-slate-50">
            <h3 className="font-bold text-slate-800">Bowling ({bowlingTeam.name})</h3>
            <div className="flex gap-8 text-xs font-bold text-slate-400">
              <span>O</span>
              <span>M</span>
              <span>R</span>
              <span>W</span>
              <span>Eco</span>
            </div>
          </div>
          {bowler && (
            <div className="flex justify-between items-center">
              <p className="font-medium text-slate-700">{bowler.name}</p>
              <div className="flex gap-8 text-sm font-bold tabular-nums">
                <span className="w-4 text-center">{bowler.overs}.{bowler.balls}</span>
                <span className="w-4 text-center opacity-40">{bowler.maidens}</span>
                <span className="w-4 text-center opacity-40">{bowler.runs}</span>
                <span className="w-4 text-center text-green-600">{bowler.wickets}</span>
                <span className="w-8 text-right opacity-60">
                  {(bowler.overs + bowler.balls/6) > 0 ? (bowler.runs / (bowler.overs + bowler.balls/6)).toFixed(1) : '0.0'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScoreboardView;
