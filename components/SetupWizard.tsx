
import React, { useState } from 'react';
import type { BootMode, UIMode } from '../types';

interface SetupWizardProps {
  onBoot: (mode: BootMode, ui: UIMode) => void;
  logo?: string;
}

export const SetupWizard: React.FC<SetupWizardProps> = ({ onBoot, logo }) => {
  const [selectedMode, setSelectedMode] = useState<BootMode>('GENERAL');
  const [selectedUI, setSelectedUI] = useState<UIMode>('STUDIO');

  const modes: { id: BootMode; title: string; desc: string; icon: string }[] = [
    { id: 'GENERAL', title: 'General Stream', desc: 'Versatile config for conferences & generic events.', icon: '📡' },
    { id: 'PODCAST', title: 'Podcast / Talk', desc: 'Audio-focused with Mic Master Lock enabled.', icon: '🎙️' },
    { id: 'SPORTS', title: 'Sports Broadcast', desc: 'Scoreboard & Replay engine prioritized.', icon: '⚽' },
    { id: 'SALES', title: 'Live Commerce', desc: 'Product catalog & sales auditing enabled.', icon: '🛒' },
  ];

  return (
    <div className="bg-[#050505] min-h-screen text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background FX */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-cyan-600/5 blur-[180px] rounded-full" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/5 blur-[180px] rounded-full" />

      <div className="max-w-5xl w-full bg-zinc-900/40 border border-white/10 rounded-[48px] p-10 backdrop-blur-3xl shadow-[0_0_100px_rgba(0,0,0,0.8)] relative z-10">
        <div className="mb-14 text-center flex flex-col items-center">
            {logo ? (
              <img src={logo} className="w-28 h-28 rounded-3xl mb-8 shadow-[0_0_40px_rgba(6,182,212,0.3)] border border-white/20 animate-in zoom-in fade-in duration-1000" alt="Identity Icon" />
            ) : (
              <div className="w-28 h-28 rounded-3xl bg-zinc-950 border border-white/5 flex items-center justify-center mb-8 relative">
                 <div className="absolute inset-4 border border-zinc-800 rounded-2xl animate-pulse" />
                 <span className="text-zinc-700 text-xs font-black">BOOTING...</span>
              </div>
            )}
            <h1 className="text-5xl font-black font-roboto-mono tracking-tighter mb-3 text-white">
              AR CONTROL <span className="text-zinc-600">LIVE STUDIO</span>
            </h1>
            <p className="text-cyan-400 font-bold uppercase tracking-[0.5em] text-[11px] mb-4">Professional Broadcast OS</p>
            <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-7 flex flex-col gap-6">
                <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] flex items-center gap-3">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_8px_cyan]" />
                  Step 1: System Preset
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {modes.map(m => (
                        <button 
                            key={m.id}
                            onClick={() => setSelectedMode(m.id)}
                            className={`flex items-start gap-4 p-5 rounded-[32px] border-2 transition-all text-left group ${selectedMode === m.id ? 'bg-white text-black border-white shadow-2xl' : 'bg-zinc-950 border-white/5 text-zinc-500 hover:border-white/20'}`}
                        >
                            <span className="text-3xl group-hover:scale-110 transition-transform">{m.icon}</span>
                            <div>
                                <div className="font-black text-xs uppercase leading-tight mb-1">{m.title}</div>
                                <div className="text-[9px] opacity-70 font-medium leading-relaxed">{m.desc}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
                <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em] flex items-center gap-3">
                   <span className="w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_8px_purple]" />
                   Step 2: UI Surface
                </h3>
                <div className="grid grid-cols-1 gap-4">
                    <button 
                        onClick={() => setSelectedUI('STUDIO')}
                        className={`p-6 rounded-[32px] border-2 transition-all text-left relative overflow-hidden group ${selectedUI === 'STUDIO' ? 'bg-cyan-500 text-black border-cyan-400 shadow-xl' : 'bg-zinc-950 border-white/5 text-zinc-500 hover:border-white/20'}`}
                    >
                        <div className="relative z-10">
                            <div className="font-black text-sm uppercase mb-1">Studio Mode</div>
                            <div className="text-[10px] opacity-80">Full workstation with advanced multiview.</div>
                        </div>
                    </button>
                    <button 
                        onClick={() => setSelectedUI('SINGLE')}
                        className={`p-6 rounded-[32px] border-2 transition-all text-left relative overflow-hidden group ${selectedUI === 'SINGLE' ? 'bg-purple-600 text-white border-purple-500 shadow-xl' : 'bg-zinc-950 border-white/5 text-zinc-500 hover:border-white/20'}`}
                    >
                        <div className="relative z-10">
                            <div className="font-black text-sm uppercase mb-1">Single Director</div>
                            <div className="text-[10px] opacity-80">One-man operation, mobile optimized.</div>
                        </div>
                    </button>
                </div>
                
                <div className="mt-6">
                    <button 
                        onClick={() => onBoot(selectedMode, selectedUI)}
                        className="w-full bg-white hover:bg-zinc-200 text-black font-black py-5 rounded-[24px] text-xs uppercase tracking-[0.3em] shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all active:scale-95 group flex items-center justify-center gap-3"
                    >
                        Initialize ARCLS Session
                        <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>
            </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3 text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em]">
                Developed by ChrisRey91 
                <span className="text-zinc-800">|</span>
                <a href="https://www.arcontrolinteligente.com" target="_blank" className="text-cyan-500/60 hover:text-cyan-400 transition-colors">www.arcontrolinteligente.com</a>
            </div>
        </div>
      </div>
    </div>
  );
};
