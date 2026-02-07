
import React from 'react';
import type { Camera, ControlCommand } from '../../types';
import { TBar } from '../ui/TBar';

interface VideoSwitcherProps {
  cameras: Camera[];
  previewId: string;
  programId: string;
  onCommand: (cmd: ControlCommand) => void;
}

export const VideoSwitcher: React.FC<VideoSwitcherProps> = ({ cameras, previewId, programId, onCommand }) => {
  return (
    <div className="bg-zinc-900/60 border border-white/10 rounded-[48px] p-6 flex items-center justify-between gap-10 shadow-2xl backdrop-blur-2xl">
      {/* BUS SECTION (A/B banks) */}
      <div className="flex flex-col gap-8 flex-grow">
          {/* PREVIEW BUS (A) - Selector para la siguiente toma */}
          <div className="flex gap-6 items-center">
              <div className="w-24 flex flex-col shrink-0">
                <span className="text-[11px] font-black text-cyan-400 uppercase tracking-[0.2em] leading-none">Preview</span>
                <span className="text-[7px] font-bold text-zinc-700 uppercase tracking-widest mt-1.5">Next Source</span>
              </div>
              <div className="flex gap-3 bg-black/40 p-2 rounded-[28px] border border-white/5 shadow-inner">
                  {cameras.map(cam => (
                    <button 
                        key={cam.id}
                        onClick={() => onCommand({ type: 'VIDEO_SET_PREVIEW', sourceId: cam.id })}
                        className={`w-16 h-14 rounded-2xl font-black text-[12px] transition-all border-2 flex flex-col items-center justify-center gap-1 ${
                          cam.id === previewId 
                          ? 'bg-cyan-600/90 border-cyan-400 text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] z-10 scale-105' 
                          : 'bg-zinc-800 border-zinc-700 text-zinc-600 hover:border-zinc-500 hover:text-white'
                        }`}
                    >
                        {cam.id.toUpperCase()}
                        <div className={`h-1 w-4 rounded-full transition-all ${cam.id === previewId ? 'bg-white shadow-[0_0_5px_white]' : 'bg-transparent'}`} />
                    </button>
                  ))}
              </div>
          </div>

          {/* PROGRAM BUS (B) - Lo que sale al aire actualmente */}
          <div className="flex gap-6 items-center">
              <div className="w-24 flex flex-col shrink-0">
                <span className="text-[11px] font-black text-red-500 uppercase tracking-[0.2em] leading-none">Program</span>
                <span className="text-[7px] font-bold text-zinc-700 uppercase tracking-widest mt-1.5">On Air Bus</span>
              </div>
              <div className="flex gap-3 bg-black/40 p-2 rounded-[28px] border border-white/5 shadow-inner">
                  {cameras.map(cam => (
                    <div 
                        key={cam.id}
                        className={`w-16 h-14 rounded-2xl font-black text-[12px] flex flex-col items-center justify-center gap-1 border-2 transition-all ${
                          cam.id === programId 
                          ? 'bg-red-600 border-red-500 text-white shadow-[0_0_30px_rgba(239,68,68,0.5)] z-10 scale-105 animate-pulse' 
                          : 'bg-zinc-950 border-zinc-900 text-zinc-800'
                        }`}
                    >
                        {cam.id.toUpperCase()}
                        <div className={`h-1 w-4 rounded-full transition-all ${cam.id === programId ? 'bg-white shadow-[0_0_5px_white]' : 'bg-transparent'}`} />
                    </div>
                  ))}
              </div>
          </div>
      </div>

      {/* TRANSITION CORE BLOCK (ATEM Style) */}
      <div className="flex items-center gap-10 bg-black p-8 rounded-[60px] border-2 border-white/5 shadow-2xl relative shrink-0">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[8px] font-black text-zinc-800 uppercase tracking-[0.6em] pointer-events-none">ARCLS_X_ENG v5.0</div>
          
          <div className="flex flex-col gap-4 mt-2">
             <button 
                onClick={() => onCommand({ type: 'VIDEO_CUT' })}
                className="w-32 py-7 bg-zinc-800 hover:bg-zinc-700 active:bg-red-600 border-b-4 border-black/60 rounded-[36px] font-black text-base uppercase shadow-2xl transition-all hover:scale-105 active:scale-95 active:border-b-0"
             >
                Cut
             </button>
             <button 
                onClick={() => onCommand({ type: 'VIDEO_AUTO' })}
                className="w-32 py-7 bg-cyan-700 hover:bg-cyan-600 active:bg-cyan-800 border-b-4 border-black/60 rounded-[36px] font-black text-base uppercase shadow-2xl transition-all hover:scale-105 active:scale-95 active:border-b-0"
             >
                Auto
             </button>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <TBar onTransition={() => onCommand({ type: 'VIDEO_AUTO' })} />
            <span className="text-[7px] font-black text-zinc-700 uppercase tracking-[0.4em]">Manual A/B</span>
          </div>
          
          <div className="flex flex-col gap-6">
             <button 
                onClick={() => onCommand({ type: 'VIDEO_PANIC_SAFE' })}
                className="w-32 py-4 bg-red-600/5 text-red-500 border border-red-500/30 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-xl animate-pulse"
             >
                Panic Safe
             </button>
             
             <div className="flex flex-col gap-2 p-3 bg-zinc-900/50 rounded-2xl border border-white/5">
               <span className="text-[7px] font-black text-zinc-600 uppercase tracking-widest text-center">Transition Logic</span>
               <select className="bg-transparent text-[10px] font-black p-1 outline-none text-cyan-500/80 cursor-pointer">
                  <option>DISSOLVE (400ms)</option>
                  <option>DIP TO BLACK</option>
                  <option>STINGER_LOGO</option>
                  <option>CYBER_GLITCH</option>
               </select>
             </div>
          </div>
      </div>
    </div>
  );
};
