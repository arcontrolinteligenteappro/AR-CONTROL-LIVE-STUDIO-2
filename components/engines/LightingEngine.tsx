
import React from 'react';
import type { LightingScene, ControlCommand } from '../../types';
import { MOCK_LIGHT_SCENES } from '../../constants';

interface LightingEngineProps {
  activeSceneId: string;
  intensity: number;
  temp: number;
  autoEnabled: boolean;
  onCommand: (cmd: ControlCommand) => void;
}

export const LightingEngine: React.FC<LightingEngineProps> = ({ activeSceneId, intensity, temp, autoEnabled, onCommand }) => {
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-[40px] p-6 flex flex-col gap-6 shadow-2xl h-full">
       <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h3 className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.3em]">Lighting Hub</h3>
            <span className="text-[8px] font-bold text-zinc-600 uppercase">DMX / Art-Net Core</span>
          </div>
          <button 
            onClick={() => onCommand({ type: 'LIGHT_TOGGLE_AUTO', enabled: !autoEnabled })}
            className={`px-3 py-1 rounded-full text-[9px] font-black uppercase transition-all ${autoEnabled ? 'bg-emerald-600/20 text-emerald-500 border border-emerald-500/30' : 'bg-zinc-800 text-zinc-600 border border-white/5'}`}
          >
            {autoEnabled ? 'AUTO ON' : 'AUTO OFF'}
          </button>
       </div>

       {/* SCENE DECK */}
       <div className="grid grid-cols-2 gap-2 overflow-y-auto scrollbar-hide pr-1">
          {MOCK_LIGHT_SCENES.map(scene => (
            <button 
              key={scene.id}
              onClick={() => onCommand({ type: 'LIGHT_SET_SCENE', sceneId: scene.id })}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all active:scale-95 ${
                activeSceneId === scene.id 
                ? 'bg-zinc-100 border-white text-black shadow-xl' 
                : 'bg-zinc-950 border-white/5 text-zinc-500 hover:border-white/10'
              }`}
            >
              <span className="text-lg">{scene.icon}</span>
              <span className="text-[9px] font-black uppercase tracking-tighter truncate w-full text-center">{scene.name}</span>
              <div className={`w-6 h-0.5 rounded-full ${activeSceneId === scene.id ? 'bg-emerald-500' : 'bg-zinc-800'}`} />
            </button>
          ))}
       </div>

       {/* MASTER DIMMER & TEMP */}
       <div className="mt-auto flex flex-col gap-4 bg-black/40 p-4 rounded-3xl border border-white/5">
          <div className="flex flex-col gap-2">
             <div className="flex justify-between text-[8px] font-black text-zinc-600 uppercase">
                <span>Master Intensity</span>
                <span className="text-zinc-400 font-mono">{intensity}%</span>
             </div>
             <input 
               type="range" 
               min="0" max="100" 
               value={intensity} 
               onChange={(e) => onCommand({ type: 'LIGHT_SET_INTENSITY', value: parseInt(e.target.value) })}
               className="w-full h-1 bg-zinc-800 rounded-full accent-emerald-500 appearance-none cursor-pointer"
             />
          </div>

          <div className="flex flex-col gap-2">
             <div className="flex justify-between text-[8px] font-black text-zinc-600 uppercase">
                <span>Color Temperature</span>
                <span className="text-zinc-400 font-mono">{temp}K</span>
             </div>
             <div className="relative h-1 w-full rounded-full bg-gradient-to-r from-orange-400 via-zinc-100 to-blue-300 overflow-hidden">
                <input 
                   type="range" 
                   min="2800" max="6500" 
                   value={temp} 
                   onChange={(e) => onCommand({ type: 'LIGHT_SET_TEMP', value: parseInt(e.target.value) })}
                   className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div 
                  className="absolute top-0 bottom-0 w-2 bg-white border border-black rounded shadow-xl pointer-events-none" 
                  style={{ left: `${((temp - 2800) / (6500 - 2800)) * 100}%`, transform: 'translateX(-50%)' }} 
                />
             </div>
          </div>
       </div>

       {/* STATUS INDICATOR */}
       <div className="flex items-center gap-3 px-2">
          <div className="flex-grow h-[1px] bg-white/5" />
          <span className="text-[7px] font-black text-zinc-700 uppercase tracking-[0.5em]">Universe 1: OK</span>
          <div className="flex-grow h-[1px] bg-white/5" />
       </div>
    </div>
  );
};
