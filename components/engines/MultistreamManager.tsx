
import React from 'react';
import type { Platform } from '../../types';

export const MultistreamManager: React.FC<{ platforms: Platform[] }> = ({ platforms }) => {
  return (
    <div className="bg-zinc-900/50 rounded-xl p-3 border border-white/5 flex flex-col gap-2">
       <h3 className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Multi-Stream Core</h3>
       <div className="flex flex-col gap-1.5">
          {platforms.map(p => (
            <div key={p.id} className="flex justify-between items-center bg-zinc-950/50 p-1.5 rounded border border-white/5">
               <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${p.status === 'ONLINE' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-zinc-700'}`} />
                  <span className="text-[10px] font-bold text-zinc-300">{p.name}</span>
               </div>
               <div className="flex gap-2 items-center text-[9px] font-roboto-mono text-zinc-500">
                  <span>{p.bitrate}kbps</span>
                  <span className="text-zinc-700">|</span>
                  <span className="text-emerald-500/80">{p.viewers}</span>
               </div>
            </div>
          ))}
       </div>
    </div>
  );
};
