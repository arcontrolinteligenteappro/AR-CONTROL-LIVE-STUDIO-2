
import React, { useState } from 'react';
import { VideoPlayer } from './VideoPlayer';
import { AudioMixer } from './engines/AudioMixer';
import { PTZController } from './engines/PTZController';
import { PerformancePanel } from './engines/PerformancePanel';
import type { Camera, BootMode, AudioChannel, Score, Layer, ControlCommand, AppState } from '../types';
import { MOCK_COMMENTS } from '../constants';

interface DirectorLayoutProps {
  previewCam: Camera;
  programCam: Camera;
  bootMode: BootMode;
  onCommand: (cmd: ControlCommand) => void;
  cameras: Camera[];
  audioChannels: AudioChannel[];
  score: Score;
  layers: Layer[];
  appState: AppState;
}

export const DirectorLayout: React.FC<DirectorLayoutProps> = (props) => {
  const [activeTab, setActiveTab] = useState<'MIXER' | 'PTZ' | 'SOCIAL' | 'PERF'>('MIXER');

  return (
    <div className="flex flex-col gap-2 h-full overflow-hidden bg-[#050505] p-1">
      
      {/* MASTER DISPLAYS (PGM / PVW) */}
      <div className="flex flex-col sm:flex-row gap-2 h-[35%] min-h-[220px]">
          <div className="flex-grow relative">
              <VideoPlayer 
                source={props.programCam} 
                title="ON-AIR" 
                isProgram={true} 
                score={props.score} 
                layers={props.layers} 
              />
              <div className="absolute top-10 left-4 bg-red-600 px-3 py-1 rounded-full text-[9px] font-black shadow-2xl animate-pulse flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                PGM LIVE
              </div>
          </div>
          <div className="w-full sm:w-[30%] relative">
              <VideoPlayer 
                source={props.previewCam} 
                title="NEXT" 
                isProgram={false} 
                layers={props.layers} 
              />
          </div>
      </div>

      {/* QUICK SOURCE SELECTOR */}
      <div className="h-16 flex gap-2 overflow-x-auto px-1 py-1 scrollbar-hide shrink-0">
          {props.cameras.map(cam => (
            <button 
                key={cam.id}
                onClick={() => props.onCommand({ type: 'VIDEO_SET_PREVIEW', sourceId: cam.id })}
                className={`relative aspect-video h-full rounded-xl overflow-hidden border-2 transition-all shrink-0 ${cam.id === props.previewCam.id ? 'border-emerald-500 scale-95 shadow-lg' : cam.id === props.programCam.id ? 'border-red-500 opacity-100' : 'border-zinc-800 opacity-50'}`}
            >
                <img src={cam.imageUrl} className="w-full h-full object-cover" />
                <span className="absolute bottom-0.5 left-1 text-[7px] font-black uppercase text-white/80 bg-black/40 px-1 rounded">{cam.id}</span>
            </button>
          ))}
      </div>

      {/* CONTROL SURFACE (Tabs) */}
      <div className="flex-grow flex flex-col gap-2 overflow-hidden">
          <div className="flex gap-1 h-10 bg-zinc-900/50 p-1 rounded-xl border border-white/5">
              {(['MIXER', 'PTZ', 'PERF', 'SOCIAL'] as const).map(t => (
                <button 
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`flex-1 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${activeTab === t ? 'bg-zinc-800 text-emerald-400 border border-white/10 shadow-inner' : 'text-zinc-500 hover:text-white'}`}
                >
                    {t}
                </button>
              ))}
          </div>

          <div className="flex-grow overflow-hidden flex flex-col">
              {activeTab === 'MIXER' && (
                  <div className="h-full scale-90 origin-top">
                     <AudioMixer 
                        channels={props.audioChannels} 
                        onCommand={props.onCommand} 
                        micLockEnabled={props.appState.micLockEnabled} 
                     />
                  </div>
              )}
              {activeTab === 'PTZ' && <PTZController selectedCamera={props.previewCam} />}
              {activeTab === 'PERF' && (
                  <PerformancePanel 
                    mode={props.bootMode} 
                    score={props.score} 
                    onCommand={props.onCommand} 
                    layers={props.layers} 
                  />
              )}
              {activeTab === 'SOCIAL' && (
                <div className="h-full bg-zinc-900/50 rounded-2xl p-4 border border-white/5 flex flex-col gap-3">
                    <div className="flex-grow overflow-y-auto flex flex-col gap-2 scrollbar-hide">
                        {MOCK_COMMENTS.map(c => (
                            <div key={c.id} className="bg-black/40 border border-white/5 p-3 rounded-xl flex gap-3 items-center">
                                <div className="w-7 h-7 bg-zinc-800 rounded-full flex items-center justify-center font-black text-[9px] text-zinc-500">{c.user[0]}</div>
                                <div className="flex-grow">
                                    <div className="flex justify-between">
                                        <span className="text-[9px] font-black text-white/80">{c.user}</span>
                                        <span className="text-[7px] font-bold text-zinc-600">{c.platform}</span>
                                    </div>
                                    <p className="text-[9px] text-zinc-400 truncate">{c.text}</p>
                                </div>
                                <button className="bg-emerald-600/20 text-emerald-500 px-2 py-1 rounded text-[7px] font-black uppercase">AIR</button>
                            </div>
                        ))}
                    </div>
                </div>
              )}
          </div>

          {/* MASTER CUT BAR (P0 ACTIONS) */}
          <div className="h-20 grid grid-cols-2 gap-2 mt-auto">
              <button 
                onClick={() => props.onCommand({ type: 'VIDEO_CUT' })}
                className="bg-zinc-800 hover:bg-zinc-700 active:bg-red-600 rounded-2xl border-4 border-zinc-950 font-black text-xl uppercase tracking-tighter transition-all"
              >
                Cut
              </button>
              <button 
                onClick={() => props.onCommand({ type: 'VIDEO_AUTO' })}
                className="bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-2xl border-4 border-emerald-950 font-black text-xl uppercase tracking-tighter transition-all"
              >
                Auto
              </button>
          </div>
      </div>
    </div>
  );
};
