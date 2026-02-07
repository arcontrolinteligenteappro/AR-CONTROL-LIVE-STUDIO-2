
import React from 'react';
import type { Camera } from '../../types';

export const PTZController: React.FC<{ selectedCamera: Camera }> = ({ selectedCamera }) => {
  const isDrone = selectedCamera.status.isDrone;

  return (
    <div className="bg-zinc-900/80 rounded-2xl p-4 border border-white/10 flex flex-col gap-4 shadow-2xl">
       <div className="flex justify-between items-center">
          <div className="flex flex-col">
              <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Command Center</h3>
              <span className="text-[8px] font-bold text-zinc-600 uppercase">{isDrone ? 'DJI_PROTOCOL_SRT' : 'VISCA_IP_v2'}</span>
          </div>
          <div className={`px-2 py-0.5 rounded text-[8px] font-black ${selectedCamera.status.connected ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
            {selectedCamera.status.connected ? 'LINK_OK' : 'OFFLINE'}
          </div>
       </div>
       
       <div className="flex gap-4">
          {/* Virtual Joystick / Gimbal Control */}
          <div className="w-24 h-24 bg-zinc-950 rounded-full border-2 border-white/5 relative flex items-center justify-center shadow-inner group">
             <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-pulse" />
             <div className="w-10 h-10 bg-zinc-800 rounded-full border-2 border-white/20 shadow-2xl cursor-move flex items-center justify-center active:scale-90 transition-all">
                <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
             </div>
             <div className="absolute top-2 text-[7px] font-black text-zinc-700 uppercase">{isDrone ? 'PITCH' : 'TILT'}</div>
             <div className="absolute right-2 text-[7px] font-black text-zinc-700 uppercase">PAN</div>
          </div>
          
          <div className="flex-grow flex flex-col gap-2">
             <div className="text-[8px] font-black text-zinc-600 uppercase">Presets & Shortcuts</div>
             <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map(i => (
                    <button key={i} className="bg-zinc-800 hover:bg-zinc-700 py-2 rounded-xl text-[9px] font-black text-white/70 border border-white/5 uppercase transition-all active:scale-95 shadow-lg">Pos {i}</button>
                ))}
             </div>
             {isDrone && (
               <button className="w-full bg-red-600/20 text-red-500 border border-red-500/30 py-2 rounded-xl text-[9px] font-black uppercase mt-1 animate-pulse">RTH: Return Home</button>
             )}
          </div>
       </div>
       
       {/* Zoom & Tilt Sliders */}
       <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
             <span className="text-[8px] font-black text-zinc-700 uppercase w-8">Zoom</span>
             <input type="range" className="flex-grow accent-emerald-500 h-1 bg-zinc-950 rounded-full appearance-none" />
             <span className="text-[9px] font-mono text-zinc-500">12.5x</span>
          </div>
          {isDrone && (
            <div className="flex items-center gap-3">
               <span className="text-[8px] font-black text-zinc-700 uppercase w-8">Tilt</span>
               <input type="range" min="-90" max="0" className="flex-grow accent-blue-500 h-1 bg-zinc-950 rounded-full appearance-none" />
               <span className="text-[9px] font-mono text-zinc-500">-30°</span>
            </div>
          )}
       </div>
    </div>
  );
};
