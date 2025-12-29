
import React, { useState, useEffect, useCallback } from 'react';
import { Match, BallResult, BallRecord, BatsmanStats } from './types';
import MatchSetup from './components/MatchSetup';
import ScoreboardView from './components/ScoreboardView';
import ScoringPanel from './components/ScoringPanel';

const App: React.FC = () => {
  const [match, setMatch] = useState<Match | null>(null);

  // Initialize match from localStorage if available
  useEffect(() => {
    const saved = localStorage.getItem('cric_match');
    if (saved) {
      setMatch(JSON.parse(saved));
    }
  }, []);

  // Save match state whenever it changes
  useEffect(() => {
    if (match) {
      localStorage.setItem('cric_match', JSON.stringify(match));
    }
  }, [match]);

  const handleStartMatch = (newMatch: Match) => {
    setMatch(newMatch);
  };

  const processBall = useCallback((result: BallResult) => {
    if (!match) return;

    setMatch(prevMatch => {
      if (!prevMatch) return null;
      const newMatch = JSON.parse(JSON.stringify(prevMatch)) as Match;
      const currentInning = newMatch.innings[newMatch.currentInningIndex]!;
      
      let runs = 0;
      let isWicket = false;
      let extraType: BallRecord['extraType'] = undefined;
      let ballCounts = true;

      // Determine result
      if (typeof result === 'number') {
        runs = result;
      } else {
        switch (result) {
          case 'W': isWicket = true; break;
          case 'Wd': runs = 1; extraType = 'wide'; ballCounts = false; break;
          case 'Nb': runs = 1; extraType = 'no-ball'; ballCounts = false; break;
          case 'B': runs = 0; extraType = 'bye'; break;
          case 'Lb': runs = 0; extraType = 'leg-bye'; break;
        }
      }

      // Update Scores
      currentInning.score += runs;
      if (isWicket) currentInning.wickets += 1;
      if (extraType === 'wide') currentInning.extras.wides += 1;
      if (extraType === 'no-ball') currentInning.extras.noBalls += 1;

      // Update Ball Count
      if (ballCounts) {
        currentInning.balls += 1;
        if (currentInning.balls === 6) {
          currentInning.overs += 1;
          currentInning.balls = 0;
          // Strike rotation on over end
          const temp = currentInning.currentBatsman1Id;
          currentInning.currentBatsman1Id = currentInning.currentBatsman2Id;
          currentInning.currentBatsman2Id = temp;
        }
      }

      // Update Player Stats
      const b1 = currentInning.batsmen.find(b => b.playerId === currentInning.currentBatsman1Id)!;
      const bowl = currentInning.bowlers.find(b => b.playerId === currentInning.currentBowlerId)!;

      if (ballCounts) {
        b1.runs += runs;
        b1.balls += 1;
        if (runs === 4) b1.fours += 1;
        if (runs === 6) b1.sixes += 1;

        bowl.balls += 1;
        bowl.runs += runs;
        if (isWicket) bowl.wickets += 1;
        if (bowl.balls === 6) {
          bowl.overs += 1;
          bowl.balls = 0;
        }
      } else if (extraType === 'wide' || extraType === 'no-ball') {
         bowl.runs += runs;
         if (extraType === 'wide') bowl.wides += 1;
         else bowl.noBalls += 1;
      }

      // Strike Rotation on odd runs (1 or 3)
      if (runs % 2 !== 0 && !extraType) {
         const temp = currentInning.currentBatsman1Id;
         currentInning.currentBatsman1Id = currentInning.currentBatsman2Id;
         currentInning.currentBatsman2Id = temp;
      }

      // Handle Wicket Replacement
      if (isWicket) {
        b1.isOut = true;
        const battingTeam = newMatch.currentInningIndex === 0 ? newMatch.team1 : newMatch.team2;
        const nextPlayer = battingTeam.players.find(p => !currentInning.batsmen.some(b => b.playerId === p.id));
        if (nextPlayer) {
          const newBatsman: BatsmanStats = {
            playerId: nextPlayer.id,
            name: nextPlayer.name,
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            isOut: false
          };
          currentInning.batsmen.push(newBatsman);
          currentInning.currentBatsman1Id = nextPlayer.id;
        } else {
          // All Out
          newMatch.status = 'completed';
        }
      }

      const ballRec: BallRecord = {
        over: currentInning.overs,
        ball: currentInning.balls,
        batsmanId: currentInning.currentBatsman1Id!,
        bowlerId: currentInning.currentBowlerId!,
        runs,
        isWicket,
        isExtra: !!extraType,
        extraType
      };

      currentInning.ballHistory.push(ballRec);
      return newMatch;
    });
  }, [match]);

  const resetMatch = () => {
    if (window.confirm("Delete current match data and start over?")) {
      localStorage.removeItem('cric_match');
      setMatch(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-100">
              <span className="text-white font-black">CP</span>
            </div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">CricMaster <span className="text-green-600">Pro</span></h1>
          </div>
          {match && (
            <button 
              onClick={resetMatch}
              className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest"
            >
              Reset Match
            </button>
          )}
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8 max-w-6xl mx-auto w-full">
        {!match ? (
          <MatchSetup onStart={handleStartMatch} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <ScoreboardView match={match} />
              <ScoringPanel onBall={processBall} disabled={match.status === 'completed'} />
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Last Over</h3>
                <div className="flex gap-2">
                  {match.innings[match.currentInningIndex]!.ballHistory.slice(-6).map((b, i) => (
                    <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                      b.isWicket ? 'bg-red-500 text-white' : 
                      b.runs === 4 ? 'bg-blue-500 text-white' :
                      b.runs === 6 ? 'bg-purple-500 text-white' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {b.isWicket ? 'W' : b.runs}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-800 p-6 rounded-2xl text-white">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Match Details</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-black">Venue</p>
                    <p className="font-semibold">{match.venue}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-black">Format</p>
                      <p className="font-semibold">{match.totalOvers} Overs</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-black">Toss</p>
                      <p className="font-semibold">{match.team1.name}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-black">Status</p>
                    <p className={`font-semibold capitalize ${match.status === 'completed' ? 'text-red-400' : 'text-green-400'}`}>
                      {match.status}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Quick Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Extras</span>
                    <span className="font-bold">{
                      match.innings[match.currentInningIndex]!.extras.wides + 
                      match.innings[match.currentInningIndex]!.extras.noBalls + 
                      match.innings[match.currentInningIndex]!.extras.byes + 
                      match.innings[match.currentInningIndex]!.extras.legByes
                    }</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Wides</span>
                    <span className="font-bold">{match.innings[match.currentInningIndex]!.extras.wides}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">No Balls</span>
                    <span className="font-bold">{match.innings[match.currentInningIndex]!.extras.noBalls}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="py-8 px-6 border-t border-slate-200 mt-auto bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
            Developed with excellence for cricket fans everywhere.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
