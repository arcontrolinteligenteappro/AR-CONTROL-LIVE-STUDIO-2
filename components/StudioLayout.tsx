
import React from 'react';
import { VideoPlayer } from './VideoPlayer';
import { VideoGrid } from './VideoGrid';
import { AudioMixer } from './engines/AudioMixer';
import { PerformancePanel } from './engines/PerformancePanel';
import { VideoSwitcher } from './engines/VideoSwitcher';
import { MultistreamManager } from './engines/MultistreamManager';
import { LightingEngine } from './engines/LightingEngine';
import { SafeZoneOverlay } from './ui/SafeZoneOverlay';
import { MacroEngine } from './engines/MacroEngine';
import type { Camera, AudioChannel, Score, Platform, BootMode, Layer, ControlCommand, AppState } from '../types';

interface StudioLayoutProps {
  cameras: Camera[];
  previewCam: Camera;
  programCam: Camera;
  bootMode: BootMode;
  onCommand: (cmd: ControlCommand) => void;
  isTransitioning: boolean;
  audioChannels: AudioChannel[];
  score: Score;
  layers: Layer[];
  appState: AppState;
  platforms: Platform[];
}

export const StudioLayout: React.FC<StudioLayoutProps> = (props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 xl:grid-cols-12 gap-3 h-full overflow-hidden p-1">
      
      {/* LEFT: MONITORING & INPUTS (Se oculta en pantallas muy pequeñas, se expande en ultra-wide) */}
      <div className="hidden md:flex md:col-span-3 xl:col-span-2 flex-col gap-3 overflow-hidden">
        <div className="flex-grow overflow-hidden">
            <VideoGrid 
            cameras={props.cameras} 
            previewSourceId={props.previewCam.id}
            programSourceId={props.programCam.id}
            onSetPreview={(id) => props.onCommand({ type: 'VIDEO_SET_PREVIEW', sourceId: id })}
            onSetProgram={() => props.onCommand({ type: 'VIDEO_CUT' })}
            />
        </div>
        <MacroEngine onCommand={props.onCommand} />
        <MultistreamManager platforms={props.platforms} />
      </div>

      {/* CENTER: MASTER CONTROL SURFACE (Núcleo central del adaptive layout) */}
      <div className="col-span-1 md:col-span-6 xl:col-span-7 flex flex-col gap-3 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 h-[45%] min-h-[300px]">
          <div className="relative">
             <VideoPlayer 
                source={props.previewCam} 
                title="PREVIEW BUS (A)" 
                isProgram={false} 
                layers={props.layers} 
             />
             <SafeZoneOverlay type="PVW" />
          </div>
          <div className="relative">
             <VideoPlayer 
                source={props.programCam} 
                title="PROGRAM BUS (B)" 
                isProgram={true} 
                isTransitioning={props.isTransitioning} 
                layers={props.layers}
                score={props.score}
             />
             <SafeZoneOverlay type="PGM" />
          </div>
        </div>
        
        <div className="flex-grow flex flex-col gap-3 overflow-hidden">
            <VideoSwitcher 
                cameras={props.cameras} 
                previewId={props.previewCam.id} 
                programId={props.programCam.id}
                onCommand={props.onCommand}
            />
            <div className="flex-grow overflow-hidden">
                <AudioMixer 
                    channels={props.audioChannels} 
                    onCommand={props.onCommand}
                    micLockEnabled={props.appState.micLockEnabled}
                />
            </div>
        </div>
      </div>

      {/* RIGHT: PERFORMANCE & LIGHTING */}
      <div className="hidden md:flex md:col-span-3 xl:col-span-3 flex-col gap-3 overflow-hidden">
        <div className="h-1/2 overflow-hidden">
            <PerformancePanel 
                mode={props.bootMode} 
                score={props.score} 
                onCommand={props.onCommand}
                layers={props.layers}
            />
        </div>

        <div className="h-1/2 overflow-hidden">
            <LightingEngine 
              activeSceneId={props.appState.activeLightSceneId}
              intensity={props.appState.lightIntensity}
              temp={props.appState.lightTemp}
              autoEnabled={props.appState.autoLightingEnabled}
              onCommand={props.onCommand}
            />
        </div>
        
        {/* GLOBAL HEALTH MONITOR (Telemetría Adaptativa) */}
        <div className="bg-zinc-950 p-4 xl:p-6 rounded-[32px] border border-white/10 flex flex-col gap-2 h-28 xl:h-32 shadow-inner shrink-0">
            <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                System Health
            </h3>
            <div className="grid grid-cols-4 gap-2">
                <div className="flex flex-col">
                    <span className="text-[7px] font-black text-zinc-700 uppercase">CPU</span>
                    <span className="text-[10px] xl:text-[11px] font-roboto-mono font-black text-emerald-500">{props.appState.health.cpu.toFixed(1)}%</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[7px] font-black text-zinc-700 uppercase">GPU</span>
                    <span className="text-[10px] xl:text-[11px] font-roboto-mono font-black text-emerald-500">{props.appState.health.gpu.toFixed(1)}%</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[7px] font-black text-zinc-700 uppercase">TEMP</span>
                    <span className={`text-[10px] xl:text-[11px] font-roboto-mono font-black ${props.appState.health.temp > 50 ? 'text-amber-500' : 'text-emerald-500'}`}>{props.appState.health.temp.toFixed(1)}°C</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[7px] font-black text-zinc-700 uppercase">MEM</span>
                    <span className="text-[10px] xl:text-[11px] font-roboto-mono font-black text-zinc-400">{props.appState.health.mem}MB</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
