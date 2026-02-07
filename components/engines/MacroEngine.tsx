
import React from 'react';
import type { ControlCommand } from '../../types';

interface MacroEngineProps {
  onCommand: (cmd: ControlCommand) => void;
}

export const MacroEngine: React.FC<MacroEngineProps> = ({ onCommand }) => {
  const snapshots = [
    { id: 'opening', name: 'Opening', icon: '🎬', color: 'border-blue-500/30' },
    { id: 'interview', name: 'Entrevista', icon: '👥', color: 'border-emerald-500/30' },
    { id: 'sales', name: 'Ventas', icon: '🛒', color: 'border-amber-500/30' },
    { id: 'outro', name: 'Cierre', icon: '🔚', color: 'border-zinc-500/30' },
  ];

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-[40px] p-6 flex flex-col gap-4 shadow-2xl h-full">
       <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h3 className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.3em]">System Deck</h3>
            <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-widest">Snapshots & Macros</span>
          </div>
          <div className="flex gap-1">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
             <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
          </div>
       </div>

       {/* Snapshot Grid */}
       <div className="grid grid-cols-2 gap-3 overflow-y-auto scrollbar-hide flex-grow pr-1">
          {snapshots.map(s => (
            <button 
                key={s.id}
                onClick={() => onCommand({ type: 'SYS_LOAD_SNAPSHOT', snapshotId: s.id })}
                className={`flex flex-col items-center justify-center gap-2 p-4 bg-zinc-950/50 border-2 rounded-[24px] ${s.color} hover:bg-white hover:text-black transition-all active:scale-90 group shadow-lg`}
            >
                <span className="text-2xl group-hover:scale-110 transition-transform">{s.icon}</span>
                <span className="text-[8px] font-black uppercase tracking-widest text-center truncate w-full">{s.name}</span>
            </button>
          ))}
       </div>

       {/* Master Macros */}
       <div className="flex flex-col gap-2 mt-2">
          <button 
            onClick={() => {
              onCommand({ type: 'SYS_TOGGLE_LIVE' });
              onCommand({ type: 'SYS_TOGGLE_REC' });
              onCommand({ type: 'LIGHT_SET_SCENE', sceneId: 'general' });
            }}
            className="w-full py-4 bg-emerald-600 rounded-[20px] text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-emerald-500 transition-all active:translate-y-1"
          >
            START ALL (LIVE+REC)
          </button>
          
          <div className="flex gap-2">
             <button className="flex-1 py-3 bg-zinc-800 border border-white/5 rounded-xl text-[8px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-all">Clear GFX</button>
             <button className="flex-1 py-3 bg-zinc-800 border border-white/5 rounded-xl text-[8px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-all">Reset Audio</button>
          </div>
       </div>
    </div>
  );
};
