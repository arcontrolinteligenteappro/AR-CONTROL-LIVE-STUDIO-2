
import React from 'react';
import { FSMState, BootMode, UIMode } from '../types';

interface HeaderProps {
  fsm: FSMState;
  viewMode: UIMode;
  bootMode: BootMode;
  onToggleMode: () => void;
  onToggleLive: () => void;
  onToggleRecording: () => void;
  onPanic: () => void;
  logo?: string;
}

export const Header: React.FC<HeaderProps> = ({ fsm, viewMode, bootMode, onToggleMode, onToggleLive, onToggleRecording, onPanic, logo }) => {
  const getFSMColor = () => {
    switch (fsm) {
      case 'LIVE': return 'text-red-500';
      case 'RECORDING': return 'text-amber-500';
      case 'ALERT': return 'text-yellow-400 animate-pulse';
      case 'READY': return 'text-emerald-500';
      case 'ERROR': return 'text-red-700';
      default: return 'text-zinc-600';
    }
  };

  return (
    <header className="bg-zinc-950 border-b border-white/5 px-4 py-3 flex justify-between items-center flex-shrink-0 backdrop-blur-xl z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
            {logo ? (
              <img src={logo} className="w-10 h-10 rounded-lg shadow-lg border border-white/10" alt="Logo" />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-[10px] font-black text-zinc-600">AR</div>
            )}
            <div className="flex flex-col">
                <h1 className="text-lg font-black font-roboto-mono tracking-tighter leading-none flex items-center gap-2 uppercase text-white">
                    AR CONTROL <span className="text-zinc-500 font-bold">LIVE STUDIO</span> <span className="text-[8px] bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400 font-black ml-1">{bootMode}</span>
                </h1>
                <div className="flex items-center gap-1.5 mt-1">
                    <div className={`w-1.5 h-1.5 rounded-full bg-current ${getFSMColor()}`} />
                    <span className={`text-[8px] font-black uppercase tracking-[0.3em] ${getFSMColor()}`}>{fsm}</span>
                </div>
            </div>
        </div>
        
        <div className="h-8 w-px bg-white/5" />

        <div className="flex gap-2">
            <button 
                onClick={onToggleMode}
                className={`text-[9px] font-black px-4 py-1.5 rounded-lg border transition-all uppercase tracking-widest ${viewMode === 'SINGLE' ? 'bg-cyan-500 text-black border-cyan-400 shadow-lg shadow-cyan-500/20' : 'bg-zinc-900 text-zinc-500 border-white/5 hover:text-white'}`}
            >
                {viewMode}
            </button>
            <div className="hidden lg:flex gap-3 text-[9px] font-black items-center bg-zinc-900 px-3 rounded-lg border border-white/5">
                <div className="flex flex-col items-center">
                    <span className="text-zinc-600 leading-none mb-0.5 text-[7px]">CPU</span>
                    <span className="text-emerald-500 leading-none">28%</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-zinc-600 leading-none mb-0.5 text-[7px]">FPS</span>
                    <span className="text-emerald-500 leading-none">60.0</span>
                </div>
            </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* PANIC TRIGGER */}
        <button 
          onClick={onPanic}
          className="px-4 py-2 bg-red-600/10 border border-red-500/30 text-red-500 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-lg active:scale-95 animate-pulse"
        >
          Panic Reset
        </button>

        <button 
          onClick={onToggleRecording}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-black text-[11px] transition-all border uppercase tracking-widest ${fsm === 'RECORDING' ? 'bg-amber-600 border-amber-500 shadow-lg' : 'bg-zinc-900 border-white/5 text-zinc-500'}`}
        >
          {fsm === 'RECORDING' ? 'Rec Active' : 'Record'}
        </button>

        <button 
          onClick={onToggleLive}
          className={`group flex items-center gap-3 px-8 py-2 rounded-lg font-black text-xs transition-all shadow-2xl uppercase tracking-widest ${fsm === 'LIVE' ? 'bg-red-600 hover:bg-red-500' : 'bg-zinc-900 text-zinc-400 border border-white/10 hover:border-cyan-500/50'}`}
        >
          {fsm === 'LIVE' ? (
              <>
                <div className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-200"></span>
                </div>
                ON-AIR
              </>
          ) : 'Go Live'}
        </button>
      </div>
    </header>
  );
};
