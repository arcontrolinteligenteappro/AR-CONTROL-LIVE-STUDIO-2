
import React from 'react';
import type { AudioChannel, ControlCommand } from '../../types';

interface AudioMixerProps {
  channels: AudioChannel[];
  onCommand: (cmd: ControlCommand) => void;
  micLockEnabled: boolean;
}

export const AudioMixer: React.FC<AudioMixerProps> = ({ channels, onCommand, micLockEnabled }) => {
  return (
    <div className="bg-[#080808] border border-white/5 rounded-[40px] p-6 flex gap-6 h-full overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)]">
      {/* CHANNEL STRIPS */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide flex-grow pr-4">
        {channels.map(ch => (
          <div key={ch.id} className="flex flex-col items-center gap-3 w-32 shrink-0 bg-zinc-900/20 rounded-[32px] p-4 border border-white/5 group hover:bg-zinc-900/40 transition-all">
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest truncate w-full text-center group-hover:text-white transition-colors">
              {ch.label}
            </div>
            
            {/* DSP STACK (Trim, EQ, Dynamics, Sync) */}
            <div className="flex flex-col gap-2 w-full items-center bg-black/40 rounded-2xl py-3 border border-white/5">
               {/* Trim & Sync Display */}
               <div className="flex gap-4 items-center">
                 <div className="flex flex-col items-center">
                    <div className="w-7 h-7 rounded-full bg-zinc-800 border-2 border-zinc-700 flex items-center justify-center text-[7px] font-black text-amber-500 shadow-lg cursor-pointer">T</div>
                    <span className="text-[6px] font-black text-zinc-700 uppercase mt-0.5">Trim</span>
                 </div>
                 <div className="flex flex-col items-center">
                    <div 
                      onClick={() => onCommand({ type: 'AUDIO_SET_SYNC', channelId: ch.id, offsetMs: (ch.syncOffsetMs + 20) % 500 })}
                      className="w-7 h-7 rounded-full bg-zinc-800 border-2 border-blue-500/30 flex items-center justify-center text-[7px] font-black text-blue-400 shadow-lg cursor-pointer"
                    >
                      {ch.syncOffsetMs}
                    </div>
                    <span className="text-[6px] font-black text-zinc-700 uppercase mt-0.5">Sync</span>
                 </div>
               </div>
               
               {/* 3-Band EQ Knobs */}
               <div className="flex flex-col gap-1.5 mt-1">
                 {['HI', 'MID', 'LO'].map((band, idx) => (
                    <div key={band} className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[8px] font-black shadow-inner cursor-pointer hover:scale-110 transition-transform ${
                      idx === 0 ? 'bg-zinc-800 border-blue-500/30 text-blue-400' : 
                      idx === 1 ? 'bg-zinc-800 border-emerald-500/30 text-emerald-400' : 
                      'bg-zinc-800 border-orange-500/30 text-orange-400'
                    }`}>
                      {band}
                    </div>
                 ))}
               </div>

               <div className="flex gap-1.5 mt-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${ch.fx?.ducking ? 'bg-blue-500 shadow-lg shadow-blue-500/50' : 'bg-zinc-800'}`} />
                  <div className={`w-1.5 h-1.5 rounded-full ${ch.fx?.compression ? 'bg-amber-500 shadow-lg shadow-amber-500/50' : 'bg-zinc-800'}`} />
               </div>
            </div>

            {/* SLIDER & METER SECTION */}
            <div className="flex-grow flex gap-3 items-end w-full px-2 py-2">
                {/* VU Meter Pro (Multi-segment) */}
                <div className="w-2.5 h-full bg-black/80 rounded-full overflow-hidden flex flex-col justify-end p-0.5 border border-white/5 relative">
                    <div 
                        className={`w-full transition-all duration-75 rounded-full ${ch.clipping ? 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)]' : ch.level > 65 ? 'bg-yellow-400' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]'}`}
                        style={{ height: `${Math.min(100, ch.level)}%` }}
                    />
                </div>
                
                {/* Pro Vertical Fader Strip */}
                <div className="flex-grow h-full bg-zinc-950 border border-white/10 rounded-2xl relative overflow-hidden shadow-inner group/fader">
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-white/5" />
                    <input 
                        type="range"
                        min="0" max="100"
                        value={ch.volume}
                        onChange={(e) => onCommand({ type: 'AUDIO_SET_GAIN', channelId: ch.id, value: parseInt(e.target.value) })}
                        className="absolute inset-0 opacity-0 cursor-pointer -rotate-90 origin-center h-4 w-48"
                        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-90deg)' }}
                    />
                    <div 
                        className="absolute left-1.5 right-1.5 h-6 bg-zinc-300 border-x-4 border-black rounded shadow-2xl z-10 pointer-events-none group-hover/fader:bg-emerald-400 transition-colors"
                        style={{ bottom: `${ch.volume}%`, transform: 'translateY(50%)' }}
                    />
                </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col gap-1.5 w-full">
                <div className="flex gap-1.5">
                   <button className="flex-1 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-[7px] font-black text-zinc-500 uppercase border border-white/5">Solo</button>
                   {ch.isLocked && (
                        <div className={`flex-1 rounded-lg border flex items-center justify-center transition-all ${micLockEnabled ? 'bg-amber-600/20 border-amber-500 text-amber-500' : 'bg-zinc-800 border-white/5 text-zinc-700'}`}>
                            <span className="text-[10px]">🔒</span>
                        </div>
                    )}
                </div>
                <button 
                    onClick={() => onCommand({ type: 'AUDIO_TOGGLE_MUTE', channelId: ch.id })}
                    className={`w-full py-2.5 rounded-xl text-[9px] font-black uppercase transition-all border ${ch.muted ? 'bg-red-600 border-red-500 text-white shadow-lg' : 'bg-zinc-800 border-white/5 text-zinc-600 hover:text-white hover:bg-zinc-700'}`}
                >
                    {ch.muted ? 'MUTED' : 'AIR'}
                </button>
            </div>
          </div>
        ))}
      </div>

      {/* MASTER BUS CONSOLE */}
      <div className="w-48 flex flex-col gap-4 border-l border-white/10 pl-6 shrink-0">
          <div className="flex-grow bg-[#0c0c0c] rounded-[40px] border-2 border-emerald-500/20 p-5 flex flex-col items-center gap-6 shadow-2xl">
              <span className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.3em]">Master Bus</span>

              <div className="flex-grow flex gap-3 items-end w-full px-4">
                 <div className="w-4 h-full bg-black rounded-full overflow-hidden border border-white/5 p-0.5 relative">
                    <div className="h-[78%] w-full bg-gradient-to-t from-emerald-600 via-emerald-400 to-red-500 rounded-full" />
                    <div className="absolute top-[5%] inset-x-0 h-[2.5px] bg-white shadow-[0_0_10px_white]" title="Unity Gain" />
                 </div>
                 <div className="w-4 h-full bg-black rounded-full overflow-hidden border border-white/5 p-0.5 relative">
                    <div className="h-[75%] w-full bg-gradient-to-t from-emerald-600 via-emerald-400 to-red-500 rounded-full" />
                    <div className="absolute top-[5%] inset-x-0 h-[2.5px] bg-white shadow-[0_0_10px_white]" title="Unity Gain" />
                 </div>
              </div>

              <div className="w-full flex flex-col gap-2">
                 <button 
                   onClick={() => onCommand({ type: 'AUDIO_TOGGLE_MIC_LOCK', enabled: !micLockEnabled })}
                   className={`w-full py-3 rounded-2xl text-[9px] font-black uppercase border transition-all flex items-center justify-center gap-2 ${micLockEnabled ? 'bg-amber-600 border-amber-500 text-white shadow-xl' : 'bg-zinc-900 border-white/5 text-zinc-500'}`}
                 >
                   {micLockEnabled ? '🔒 Mic Locked' : '🔓 Mic Free'}
                 </button>
                 
                 <div className="flex flex-col gap-1.5 p-3 bg-zinc-950 rounded-2xl border border-white/5">
                    <div className="flex justify-between items-center">
                        <span className="text-[8px] font-black text-zinc-600 uppercase">Master Limiter</span>
                        <span className="text-[8px] font-black text-emerald-500 animate-pulse">ON</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-[8px] font-black text-zinc-600 uppercase">Target LUFS</span>
                        <span className="text-[8px] font-roboto-mono text-zinc-400">-14.0</span>
                    </div>
                 </div>
              </div>
          </div>
      </div>
    </div>
  );
};
