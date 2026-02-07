
import React from 'react';
import type { Camera, Layer, Score } from '../types';
import { NoSignalIcon } from './icons/NoSignalIcon';

interface VideoPlayerProps {
  source: Camera | null;
  title: string;
  isProgram: boolean;
  isTransitioning?: boolean;
  layers?: Layer[];
  score?: Score;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ source, title, isProgram, isTransitioning, layers, score }) => {
  const borderClass = isProgram ? 'border-red-600' : 'border-emerald-500';
  const isConnected = source?.status.connected;
  
  const activeLayers = layers?.filter(l => isProgram ? l.isVisiblePGM : l.isVisiblePVW) || [];

  const getPositionClass = (pos: string) => {
    switch (pos) {
      case 'TOP_RIGHT': return 'top-6 right-6';
      case 'TOP_LEFT': return 'top-6 left-6';
      case 'BOTTOM_LEFT': return 'bottom-6 left-6';
      case 'BOTTOM_RIGHT': return 'bottom-6 right-6';
      case 'CENTER': return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
      default: return 'inset-0';
    }
  };

  return (
    <div className={`relative bg-black w-full h-full rounded-2xl flex flex-col border-4 ${borderClass} overflow-hidden shadow-2xl transition-all duration-500`}>
      {/* Tally & Branding */}
      <div className="absolute top-0 left-0 px-4 py-1 bg-black/80 backdrop-blur-md rounded-br-xl z-50 border-r border-b border-white/10 flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${isProgram ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
        <span className={`text-[9px] font-black uppercase tracking-widest ${isProgram ? 'text-red-500' : 'text-emerald-500'}`}>{title}</span>
      </div>

      <div className="flex-grow relative overflow-hidden">
        {source && isConnected ? (
          <>
            <img 
              src={source.imageUrl} 
              className={`w-full h-full object-cover transition-all duration-700 ${isTransitioning ? 'scale-110 blur-sm' : 'scale-100 blur-0'}`} 
            />

            {/* Drone Telemetry Overlay */}
            {source.status.isDrone && source.status.telemetry && (
              <div className="absolute inset-0 z-10 pointer-events-none p-6">
                 <div className="absolute top-10 left-10 flex flex-col gap-1">
                    <div className="bg-black/40 border border-emerald-500/30 px-2 py-1 rounded text-[8px] font-mono text-emerald-400">ALT: {source.status.telemetry.alt}m</div>
                    <div className="bg-black/40 border border-emerald-500/30 px-2 py-1 rounded text-[8px] font-mono text-emerald-400">SPD: {source.status.telemetry.speed}km/h</div>
                 </div>
                 <div className="absolute bottom-10 right-10 flex flex-col items-center">
                    <div className="w-1 h-20 bg-white/10 rounded-full relative">
                        <div className="absolute w-4 h-1 bg-emerald-500 left-1/2 -translate-x-1/2 transition-all" style={{ bottom: `${(source.status.telemetry.gimbalTilt + 90) / 1.8}%` }} />
                    </div>
                    <span className="text-[7px] text-zinc-500 font-black mt-2">GIMBAL</span>
                 </div>
              </div>
            )}

            {/* Layer Engine Rendering */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {activeLayers.map(layer => (
                <div 
                  key={layer.id} 
                  className={`absolute ${getPositionClass(layer.position)} transition-all duration-700`}
                  style={{ opacity: layer.opacity, zIndex: layer.zIndex }}
                >
                  {layer.type === 'TEXT' && (
                    <div 
                      className="px-6 py-2 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom duration-1000"
                      style={{ backgroundColor: layer.style?.bgColor || 'rgba(0,0,0,0.6)', borderLeft: '4px solid #ef4444' }}
                    >
                        <div className="text-white font-black text-lg uppercase tracking-tight">{layer.content}</div>
                        <div className="text-[7px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Official Broadcast Source</div>
                    </div>
                  )}
                  {layer.type === 'IMAGE' && (
                    <img src={layer.content} className="w-20 h-20 object-contain drop-shadow-2xl" />
                  )}
                  {layer.type === 'GUEST' && (
                     <div className="w-48 aspect-video bg-zinc-900 border-2 border-white/20 rounded-xl overflow-hidden shadow-2xl relative">
                        <img src={layer.content} className="w-full h-full object-cover grayscale" />
                        <div className="absolute bottom-0 inset-x-0 bg-emerald-600/80 p-1 text-[7px] font-black text-center text-white uppercase">Remote Guest: ONLINE</div>
                     </div>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="w-full h-full bg-zinc-950 flex flex-col items-center justify-center gap-4">
            <NoSignalIcon className="w-16 h-16 text-zinc-800 animate-pulse" />
            <span className="text-[8px] font-black text-zinc-700 tracking-[0.5em] uppercase">Wireless Signal Loss</span>
          </div>
        )}
      </div>

      {/* Metadata Strip */}
      <div className="h-8 px-4 bg-zinc-900/90 border-t border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-4">
            <span className="text-[8px] font-black text-zinc-500 uppercase">{source?.name || 'SEARCHING...'}</span>
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[8px] font-mono text-emerald-500">{source?.status.protocol} / {source?.status.latency}ms</span>
            </div>
        </div>
        <div className="flex items-center gap-2 text-[8px] font-black text-zinc-600">
            <span>RES: 1080p60</span>
            <span className="text-emerald-500">SAFE</span>
        </div>
      </div>
    </div>
  );
};
