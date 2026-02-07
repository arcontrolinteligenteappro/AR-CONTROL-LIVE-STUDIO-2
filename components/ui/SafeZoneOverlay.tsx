
import React from 'react';

export const SafeZoneOverlay: React.FC<{ type: 'PVW' | 'PGM' }> = ({ type }) => (
  <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden opacity-40">
    {/* 16:9 Main Action Safe */}
    <div className="absolute inset-[5%] border border-dashed border-white/20" />
    {/* 16:9 Main Title Safe */}
    <div className="absolute inset-[10%] border border-white/10" />
    {/* 9:16 Center Vertical Guide (for Social Media Clips) */}
    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[30%] border-x border-dashed border-emerald-500/20" />
    
    <div className="absolute bottom-1 right-1 flex gap-1">
        <span className="text-[8px] font-bold text-white/20 tracking-tighter">SAFE_GRID_{type}</span>
    </div>
  </div>
);
