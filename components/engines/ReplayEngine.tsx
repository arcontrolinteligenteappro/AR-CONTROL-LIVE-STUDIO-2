
import React from 'react';
import type { ReplayClip } from '../../types';

export const ReplayEngine: React.FC<{ clips: ReplayClip[]; onTrigger: (id: string) => void }> = ({ clips, onTrigger }) => {
  return (
    <div className="bg-zinc-900 border border-white/5 rounded-xl p-3 flex flex-col gap-2 shadow-inner">
       <div className="flex justify-between items-center">
          <h3 className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Replay Buffer</h3>
          <button className="bg-red-500/20 text-red-500 px-2 py-0.5 rounded text-[8px] font-black animate-pulse uppercase">Mark 10s</button>
       </div>
       <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {clips.map(clip => (
             <button 
                key={clip.id} 
                onClick={() => onTrigger(clip.id)}
                className="relative shrink-0 w-24 aspect-video bg-zinc-950 rounded-lg overflow-hidden border border-white/10 group hover:border-emerald-500/50 transition-all"
             >
                <img src={clip.thumbnail} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-emerald-500/20">
                   <span className="text-[8px] font-black uppercase text-white tracking-widest">AIR</span>
                </div>
                <div className="absolute bottom-1 right-1 text-[8px] bg-black/80 px-1 rounded text-zinc-400 font-bold">{clip.duration}s</div>
                <div className="absolute top-1 left-1 text-[8px] font-black text-white/80 uppercase tracking-tighter">{clip.label}</div>
             </button>
          ))}
       </div>
    </div>
  );
};
