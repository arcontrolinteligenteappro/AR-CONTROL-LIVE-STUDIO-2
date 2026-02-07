
import React from 'react';
import type { Layer } from '../../types';

interface SceneEngineProps {
  layers: Layer[];
  onToggleLayer: (id: string, dest: 'PVW' | 'PGM') => void;
  onUpdateOpacity: (id: string, opacity: number) => void;
  onUpdatePosition: (id: string, pos: Layer['position']) => void;
}

export const SceneEngine: React.FC<SceneEngineProps> = ({ layers, onToggleLayer, onUpdateOpacity, onUpdatePosition }) => {
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-3xl p-5 flex flex-col gap-6 shadow-2xl">
       <div className="flex justify-between items-center">
          <div className="flex flex-col">
              <h3 className="text-[11px] font-black text-zinc-400 uppercase tracking-[0.3em]">Overlays & Scenes</h3>
              <span className="text-[8px] text-zinc-600 font-bold uppercase mt-1">Composition Engine v2.5</span>
          </div>
          <button className="bg-white/5 p-2 rounded-xl border border-white/10 text-[9px] font-black hover:bg-emerald-600 transition-colors uppercase">Save Layout</button>
       </div>
       
       <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
          {layers.map(layer => (
            <div key={layer.id} className="bg-zinc-950/80 p-4 rounded-2xl border border-white/5 flex flex-col gap-4 group hover:border-emerald-500/30 transition-all shadow-lg">
               <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                      <span className="text-[11px] font-black text-white uppercase tracking-tighter">{layer.name}</span>
                      <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">{layer.type} // Z:{layer.zIndex}</span>
                  </div>
                  <div className="flex gap-2">
                      <button 
                        onClick={() => onToggleLayer(layer.id, 'PVW')}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${layer.isVisiblePVW ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-zinc-900 border-white/5 text-zinc-500'}`}
                      >
                        PVW
                      </button>
                      <button 
                        onClick={() => onToggleLayer(layer.id, 'PGM')}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${layer.isVisiblePGM ? 'bg-red-600 border-red-500 text-white shadow-xl shadow-red-900/20' : 'bg-zinc-900 border-white/5 text-zinc-500'}`}
                      >
                        LIVE
                      </button>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                      <span className="text-[8px] font-black text-zinc-700 uppercase">Opacity Alpha</span>
                      <div className="flex items-center gap-3">
                        <input 
                            type="range" 
                            min="0" max="1" step="0.01" 
                            value={layer.opacity} 
                            onChange={(e) => onUpdateOpacity(layer.id, parseFloat(e.target.value))}
                            className="flex-grow accent-emerald-500 h-1.5 bg-zinc-900 rounded-full appearance-none cursor-pointer"
                        />
                        <span className="text-[10px] font-roboto-mono text-emerald-500 w-10 font-bold">{Math.round(layer.opacity * 100)}%</span>
                      </div>
                  </div>
                  <div className="flex flex-col gap-2">
                      <span className="text-[8px] font-black text-zinc-700 uppercase">Screen Placement</span>
                      <select 
                        value={layer.position}
                        onChange={(e) => onUpdatePosition(layer.id, e.target.value as any)}
                        className="bg-zinc-900 border border-white/10 rounded-lg text-[10px] font-black text-zinc-400 p-1.5 outline-none hover:border-emerald-500 transition-colors"
                      >
                         <option value="FULL">Full Overlay</option>
                         <option value="TOP_RIGHT">Top Right (Bug)</option>
                         <option value="BOTTOM_LEFT">Bottom Left (LT)</option>
                         <option value="CENTER">Center Highlight</option>
                      </select>
                  </div>
               </div>
            </div>
          ))}
       </div>

       <div className="flex gap-2">
          <button className="flex-1 bg-zinc-950 border border-white/10 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 group hover:border-emerald-500 transition-all">
             <div className="text-xl group-hover:scale-110 transition-transform">🖼️</div>
             <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Add Asset</span>
          </button>
          <button className="flex-1 bg-zinc-950 border border-white/10 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 group hover:border-emerald-500 transition-all">
             <div className="text-xl group-hover:scale-110 transition-transform">🗣️</div>
             <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Remote Guest</span>
          </button>
       </div>
    </div>
  );
};
