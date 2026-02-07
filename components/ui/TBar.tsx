
import React, { useState } from 'react';

interface TBarProps {
  onTransition: () => void;
}

export const TBar: React.FC<TBarProps> = ({ onTransition }) => {
  const [position, setPosition] = useState(0);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setPosition(val);
    if (val === 100 || val === 0) {
      onTransition();
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-10 h-24 bg-zinc-950 rounded-[20px] relative overflow-hidden border-2 border-white/5 p-1 shadow-inner group">
        <input 
          type="range"
          min="0" max="100"
          value={position}
          onChange={handleInput}
          className="absolute inset-0 opacity-0 cursor-pointer -rotate-90 origin-center h-4 w-full z-20"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-90deg)', width: '90%' }}
        />
        {/* Rail */}
        <div className="absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-1 bg-zinc-800 rounded-full" />
        
        {/* Slider Handle */}
        <div 
          className="w-full h-4 bg-zinc-300 border-x-4 border-black rounded shadow-2xl absolute left-0 transition-all pointer-events-none z-10 group-hover:bg-emerald-400"
          style={{ bottom: `${position}%` }}
        />
        
        {/* Glow Track */}
        <div className="absolute bottom-0 left-0 right-0 bg-emerald-500/20 pointer-events-none" style={{ height: `${position}%` }} />
      </div>
      <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Fader</div>
    </div>
  );
};
