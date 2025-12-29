
import React from 'react';
import { BallResult } from '../types';

interface ScoringPanelProps {
  onBall: (result: BallResult) => void;
  disabled: boolean;
}

const ScoringPanel: React.FC<ScoringPanelProps> = ({ onBall, disabled }) => {
  const buttons: { label: string; value: BallResult; color: string }[] = [
    { label: '0', value: 0, color: 'bg-slate-200 hover:bg-slate-300' },
    { label: '1', value: 1, color: 'bg-slate-200 hover:bg-slate-300' },
    { label: '2', value: 2, color: 'bg-slate-200 hover:bg-slate-300' },
    { label: '3', value: 3, color: 'bg-slate-200 hover:bg-slate-300' },
    { label: '4', value: 4, color: 'bg-blue-500 hover:bg-blue-600 text-white' },
    { label: '6', value: 6, color: 'bg-purple-500 hover:bg-purple-600 text-white' },
    { label: 'Wicket', value: 'W', color: 'bg-red-500 hover:bg-red-600 text-white' },
    { label: 'Wide', value: 'Wd', color: 'bg-yellow-500 hover:bg-yellow-600 text-white' },
    { label: 'No Ball', value: 'Nb', color: 'bg-orange-500 hover:bg-orange-600 text-white' },
    { label: 'Byes', value: 'B', color: 'bg-slate-500 hover:bg-slate-600 text-white' },
    { label: 'Leg Byes', value: 'Lb', color: 'bg-slate-500 hover:bg-slate-600 text-white' },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Scoring Controls</h3>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            onClick={() => onBall(btn.value)}
            disabled={disabled}
            className={`
              ${btn.color} 
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
              py-3 px-2 rounded-xl font-bold text-center transition-all shadow-sm
            `}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ScoringPanel;
