
import React from 'react';
import type { BootMode, Score, ControlCommand, Layer } from '../../types';

interface PerformancePanelProps {
  mode: BootMode;
  score: Score;
  onCommand: (cmd: ControlCommand) => void;
  layers: Layer[];
}

export const PerformancePanel: React.FC<PerformancePanelProps> = ({ mode, score, onCommand, layers }) => {
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-[40px] p-6 flex flex-col gap-6 shadow-2xl h-full overflow-hidden">
       <div className="flex justify-between items-center shrink-0">
          <div className="flex flex-col">
            <h3 className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.3em]">{mode} Control</h3>
            <span className="text-[8px] font-bold text-zinc-600 uppercase">Interactive Layer P1</span>
          </div>
          <div className="flex gap-1.5 items-center bg-black/40 px-2 py-1 rounded-full border border-white/5">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
             <span className="text-[8px] font-black text-zinc-500">ENGINE_OK</span>
          </div>
       </div>

       <div className="flex-grow overflow-y-auto scrollbar-hide flex flex-col gap-6">
          {mode === 'SPORTS' && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-500">
                <div className="bg-black/60 p-6 rounded-[32px] border-2 border-white/5 flex flex-col items-center gap-4 shadow-inner">
                  <div className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Main Scoreboard</div>
                  <div className="flex justify-between w-full items-center px-2">
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-4xl font-roboto-mono font-black text-white">{score.home}</span>
                        <div className="flex gap-2">
                            <button onClick={() => onCommand({ type: 'PERF_SCORE_EVENT', team: 'home', delta: -1 })} className="w-10 h-10 bg-zinc-800 rounded-2xl flex items-center justify-center text-lg border border-white/5 hover:bg-zinc-700 transition-all">-</button>
                            <button onClick={() => onCommand({ type: 'PERF_SCORE_EVENT', team: 'home', delta: 1 })} className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-lg shadow-lg hover:bg-emerald-500 transition-all">+</button>
                        </div>
                        <span className="text-[8px] font-black text-zinc-700 uppercase">Home</span>
                      </div>
                      <div className="text-2xl font-black text-zinc-800 animate-pulse">:</div>
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-4xl font-roboto-mono font-black text-white">{score.away}</span>
                        <div className="flex gap-2">
                            <button onClick={() => onCommand({ type: 'PERF_SCORE_EVENT', team: 'away', delta: -1 })} className="w-10 h-10 bg-zinc-800 rounded-2xl flex items-center justify-center text-lg border border-white/5 hover:bg-zinc-700 transition-all">-</button>
                            <button onClick={() => onCommand({ type: 'PERF_SCORE_EVENT', team: 'away', delta: 1 })} className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-lg shadow-lg hover:bg-emerald-500 transition-all">+</button>
                        </div>
                        <span className="text-[8px] font-black text-zinc-700 uppercase">Away</span>
                      </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <button className="bg-red-600 py-5 rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-xl shadow-red-900/20 active:scale-95 transition-all">Mark Replay</button>
                    <button className="bg-zinc-800 py-5 rounded-[24px] font-black text-[10px] text-zinc-500 uppercase tracking-widest border border-white/5 hover:text-white transition-all">VAR Check</button>
                </div>
            </div>
          )}

          {mode === 'SALES' && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-500">
                <div className="bg-blue-600/10 border-2 border-blue-500/30 p-8 rounded-[40px] flex flex-col items-center gap-4 shadow-inner">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-3xl shadow-2xl shadow-blue-500/40">🛒</div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-black uppercase text-blue-400">Commerce Engine</span>
                    <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-tighter">AI Inventory Sync Active</span>
                  </div>
                  <button onClick={() => onCommand({ type: 'PERF_COMMERCE_PIN', sku: 'AR-CAM-PRO' })} className="w-full bg-blue-600 py-4 rounded-[20px] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-blue-500 transition-all active:translate-y-1">Highlight Product</button>
                </div>
                <div className="flex flex-col gap-3">
                    <span className="text-[9px] font-black text-zinc-600 uppercase px-2">Live Audience Orders</span>
                    <div className="h-40 bg-zinc-950 rounded-[28px] border border-white/5 p-4 flex flex-col gap-3 overflow-y-auto scrollbar-hide shadow-inner">
                        <div className="bg-white/5 p-3 rounded-2xl text-[10px] border-l-4 border-emerald-500 flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[8px] font-black">JD</div>
                            <div className="flex-grow">
                                <span className="font-black text-zinc-400">@JuanD:</span> Quiero el Mic V1!
                            </div>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl text-[10px] border-l-4 border-emerald-500 flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[8px] font-black">ML</div>
                            <div className="flex-grow">
                                <span className="font-black text-zinc-400">@MariaL:</span> Comprado AR-CAM 🔥
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          )}
       </div>

       {/* Quick Layer Access */}
       <div className="flex flex-col gap-3 shrink-0 pt-4 border-t border-white/5">
          <span className="text-[9px] font-black text-zinc-700 uppercase tracking-widest px-2">Overlay Quick Bus</span>
          <div className="grid grid-cols-2 gap-2">
             {layers.map(l => (
                <button 
                  key={l.id}
                  onClick={() => onCommand({ type: 'OVERLAY_TOGGLE', layerId: l.id, destination: 'PGM' })}
                  className={`py-3 rounded-2xl text-[9px] font-black uppercase tracking-tighter transition-all border ${l.isVisiblePGM ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-900/20' : 'bg-zinc-800 border-white/5 text-zinc-600 hover:text-white'}`}
                >
                  {l.name}
                </button>
             ))}
          </div>
       </div>
    </div>
  );
};
