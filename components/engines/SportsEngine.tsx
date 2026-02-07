
import React from 'react';
import type { Score } from '../../types';

interface SportsEngineProps {
  score: Score;
  setScore: React.Dispatch<React.SetStateAction<Score>>;
}

export const SportsEngine: React.FC<SportsEngineProps> = ({ score, setScore }) => {
  return (
    <div className="bg-zinc-900 border border-white/5 rounded-lg p-3">
       <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-bold text-zinc-400 uppercase">Scoreboard Hub</h3>
          <span className="bg-blue-600 px-2 py-0.5 rounded text-[10px] font-bold">SOCCER v2.0</span>
       </div>
       
       <div className="bg-zinc-950 p-2 rounded border border-white/10 flex justify-between items-center mb-4">
          <div className="text-center">
             <div className="text-[10px] text-zinc-500 font-bold">HOME</div>
             <div className="text-2xl font-roboto-mono font-bold text-white leading-none">{score.home}</div>
          </div>
          <div className="text-center flex flex-col items-center">
             <div className="text-[10px] bg-zinc-800 px-2 rounded text-zinc-400 mb-1">{score.period}</div>
             <div className="text-sm font-roboto-mono text-green-400 animate-pulse">{score.timer}</div>
          </div>
          <div className="text-center">
             <div className="text-[10px] text-zinc-500 font-bold">AWAY</div>
             <div className="text-2xl font-roboto-mono font-bold text-white leading-none">{score.away}</div>
          </div>
       </div>

       <div className="grid grid-cols-2 gap-2">
          <div className="flex gap-1">
             <button onClick={() => setScore(s => ({...s, home: Math.max(0, s.home - 1)}))} className="flex-1 bg-zinc-800 p-1 rounded text-xs">-</button>
             <button onClick={() => setScore(s => ({...s, home: s.home + 1}))} className="flex-1 bg-zinc-800 p-1 rounded text-xs">+</button>
          </div>
          <div className="flex gap-1">
             <button onClick={() => setScore(s => ({...s, away: Math.max(0, s.away - 1)}))} className="flex-1 bg-zinc-800 p-1 rounded text-xs">-</button>
             <button onClick={() => setScore(s => ({...s, away: s.away + 1}))} className="flex-1 bg-zinc-800 p-1 rounded text-xs">+</button>
          </div>
       </div>
    </div>
  );
};
