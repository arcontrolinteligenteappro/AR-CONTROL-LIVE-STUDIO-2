
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Header } from './components/Header';
import { StudioLayout } from './components/StudioLayout';
import { DirectorLayout } from './components/DirectorLayout';
import { SetupWizard } from './components/SetupWizard';
import type { Camera, AppState, AudioChannel, Score, BootMode, UIMode, Layer, ControlCommand } from './types';
import { MOCK_CAMERAS, MOCK_AUDIO_CHANNELS, MOCK_PLATFORMS } from './constants';

const App: React.FC = () => {
  // --- NÚCLEO DEL ESTADO ---
  const [appState, setAppState] = useState<AppState>({
    bootMode: null, 
    uiMode: 'STUDIO',
    fsm: 'BOOT',
    activeSport: 'SOCCER',
    selectedSKU: null,
    hashtag: '#ARCONTROL',
    transitionDuration: 400,
    micLockEnabled: true,
    afvEnabled: false,
    audioConsoleEnabled: true,
    autoGainGuardEnabled: true,
    masterHeadroomDb: -1.0,
    activeLightSceneId: 'general',
    lightIntensity: 80,
    lightTemp: 5600,
    autoLightingEnabled: true,
    health: { cpu: 12, gpu: 8, temp: 38, mem: 210, droppedFrames: 0 },
    generatedLogo: undefined
  });

  const [cameras, setCameras] = useState<Camera[]>(MOCK_CAMERAS);
  const [audioChannels, setAudioChannels] = useState<AudioChannel[]>(MOCK_AUDIO_CHANNELS);
  const [layers, setLayers] = useState<Layer[]>([
    { id: 'l1', name: 'LOGO BUG', type: 'IMAGE', content: '', opacity: 0.9, isVisiblePVW: true, isVisiblePGM: true, zIndex: 100, position: 'TOP_RIGHT' },
    { id: 'l2', name: 'LOWER THIRD', type: 'TEXT', content: 'AR CONTROL LIVE STUDIO', opacity: 1, isVisiblePVW: true, isVisiblePGM: false, zIndex: 50, position: 'BOTTOM_LEFT' },
  ]);
  
  const [previewId, setPreviewId] = useState<string>(MOCK_CAMERAS[1].id);
  const [programId, setProgramId] = useState<string>(MOCK_CAMERAS[0].id);
  const [score, setScore] = useState<Score>({ home: 0, away: 0, period: '1T', timer: '00:00' });
  const [isTransitioning, setIsTransitioning] = useState(false);

  // --- MOTOR DE IDENTIDAD IA: GENERACIÓN DE LOGO ---
  useEffect(() => {
    const generateIdentity = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        const logoPrompt = "A high-tech minimalist APK icon logo for 'AR Control Live Studio' on a solid pitch-black background. The central focus is a large, bold, stylized 'AR' monogram in a clean, professional white font. Integrated around and within the letters are neon-glow icons representing streaming and hacking: a sleek CCTV security camera, a play button with signal waves, a professional microphone, and a minimalist hacker silhouette with a laptop showing code brackets. The design features subtle circuit board trace lines connecting the icons in vibrant cyan and electric purple neon. Cyberpunk aesthetic, futuristic UI/UX style, sharp edges, no geometric containers or borders, 4K resolution, high contrast, professional digital art.";
        
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: [{ parts: [{ text: logoPrompt }] }],
          config: { imageConfig: { aspectRatio: "1:1" } }
        });

        const part = response.candidates[0].content.parts.find(p => p.inlineData);
        if (part?.inlineData) {
          const imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          setAppState(prev => ({ ...prev, generatedLogo: imageUrl }));
          setLayers(prev => prev.map(l => l.id === 'l1' ? { ...l, content: imageUrl } : l));
        }
      } catch (e) {
        console.error("AI Identity Engine Failure:", e);
      }
    };
    generateIdentity();
  }, []);

  // --- MOTOR DE COMANDOS (CENTRAL KERNEL) ---
  const dispatchCommand = useCallback((cmd: ControlCommand) => {
    switch (cmd.type) {
      case 'VIDEO_SET_PREVIEW':
        if (cmd.sourceId !== programId) setPreviewId(cmd.sourceId);
        break;
      case 'VIDEO_CUT':
        setProgramId(previewId);
        break;
      case 'VIDEO_AUTO':
        if (isTransitioning) return;
        setIsTransitioning(true);
        setTimeout(() => {
          setProgramId(previewId);
          setTimeout(() => setIsTransitioning(false), appState.transitionDuration);
        }, appState.transitionDuration);
        break;
      case 'VIDEO_PANIC_SAFE':
        setProgramId('cam1');
        setPreviewId('cam1');
        setLayers(prev => prev.map(l => ({ ...l, isVisiblePGM: l.id === 'l1' })));
        setAudioChannels(prev => prev.map(ch => ({ 
          ...ch, 
          muted: ch.id !== 'host',
          volume: ch.id === 'host' ? 85 : 0 
        })));
        setAppState(prev => ({ ...prev, fsm: 'ALERT', activeLightSceneId: 'safe' }));
        break;
      case 'AUDIO_SET_GAIN':
        setAudioChannels(prev => prev.map(ch => ch.id === cmd.channelId ? { ...ch, volume: cmd.value } : ch));
        break;
      case 'AUDIO_TOGGLE_MUTE':
        setAudioChannels(prev => prev.map(ch => {
          if (ch.id === cmd.channelId) {
            if (ch.isLocked && appState.micLockEnabled && appState.fsm === 'LIVE') return ch;
            return { ...ch, muted: !ch.muted };
          }
          return ch;
        }));
        break;
      case 'OVERLAY_TOGGLE':
        setLayers(prev => prev.map(l => l.id === cmd.layerId ? (cmd.destination === 'PVW' ? { ...l, isVisiblePVW: !l.isVisiblePVW } : { ...l, isVisiblePGM: !l.isVisiblePGM }) : l));
        break;
      case 'PERF_SCORE_EVENT':
        setScore(prev => ({ ...prev, [cmd.team]: Math.max(0, prev[cmd.team] + cmd.delta) }));
        break;
      case 'SYS_TOGGLE_LIVE':
        setAppState(prev => ({ ...prev, fsm: prev.fsm === 'LIVE' ? 'READY' : 'LIVE' }));
        break;
      case 'SYS_TOGGLE_REC':
        setAppState(prev => ({ ...prev, fsm: prev.fsm === 'RECORDING' ? 'READY' : 'RECORDING' }));
        break;
      case 'LIGHT_SET_SCENE':
        setAppState(prev => ({ ...prev, activeLightSceneId: cmd.sceneId }));
        break;
    }
  }, [previewId, programId, isTransitioning, appState.transitionDuration, appState.micLockEnabled, appState.fsm]);

  // --- MOTOR DE TELEMETRÍA ---
  useEffect(() => {
    const healthTimer = setInterval(() => {
      setAppState(prev => ({
        ...prev,
        health: {
          ...prev.health,
          cpu: (prev.fsm === 'LIVE' ? 30 : 12) + Math.random() * 5,
          gpu: (prev.fsm === 'LIVE' ? 35 : 8) + Math.random() * 5,
          temp: (prev.fsm === 'LIVE' ? 50 : 38) + Math.random() * 2,
        }
      }));
    }, 2000);
    return () => clearInterval(healthTimer);
  }, []);

  const previewCam = useMemo(() => cameras.find(c => c.id === previewId) || cameras[0], [cameras, previewId]);
  const programCam = useMemo(() => cameras.find(c => c.id === programId) || cameras[0], [cameras, programId]);

  if (!appState.bootMode) {
    return <SetupWizard logo={appState.generatedLogo} onBoot={(mode, ui) => setAppState(prev => ({ ...prev, bootMode: mode, uiMode: ui, fsm: 'READY' }))} />;
  }

  return (
    <div className="bg-[#050505] text-white min-h-screen flex flex-col font-inter overflow-hidden select-none">
      <Header 
        logo={appState.generatedLogo}
        fsm={appState.fsm}
        viewMode={appState.uiMode}
        bootMode={appState.bootMode}
        onToggleMode={() => setAppState(prev => ({ ...prev, uiMode: prev.uiMode === 'STUDIO' ? 'SINGLE' : 'STUDIO' }))}
        onToggleLive={() => dispatchCommand({ type: 'SYS_TOGGLE_LIVE' })}
        onToggleRecording={() => dispatchCommand({ type: 'SYS_TOGGLE_REC' })}
        onPanic={() => dispatchCommand({ type: 'VIDEO_PANIC_SAFE' })}
      />

      <main className="flex-grow flex flex-col p-2 gap-2 overflow-hidden">
        {appState.uiMode === 'STUDIO' ? (
          <StudioLayout 
            cameras={cameras}
            previewCam={previewCam}
            programCam={programCam}
            bootMode={appState.bootMode}
            onCommand={dispatchCommand}
            isTransitioning={isTransitioning}
            audioChannels={audioChannels}
            score={score}
            layers={layers}
            appState={appState}
            platforms={MOCK_PLATFORMS}
          />
        ) : (
          <DirectorLayout 
            previewCam={previewCam}
            programCam={programCam}
            bootMode={appState.bootMode}
            onCommand={dispatchCommand}
            cameras={cameras}
            audioChannels={audioChannels}
            score={score}
            layers={layers}
            appState={appState}
          />
        )}
      </main>
      
      <footer className="bg-zinc-950/90 border-t border-white/5 px-4 py-2 text-[8px] font-black text-zinc-600 flex justify-between items-center backdrop-blur-xl">
          <div className="flex gap-4 items-center">
              <span className="bg-zinc-900 px-2 py-0.5 rounded border border-white/5">© 2024 AR CONTROL LIVE STUDIO</span>
              <span className="text-zinc-700">|</span>
              <span className="flex items-center gap-1.5 text-zinc-500">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" /> 
                Broadcast Kernel v5.1.0-STABLE
              </span>
              <span className="text-zinc-700">|</span>
              <span className="uppercase tracking-widest text-zinc-400">Developed by ChrisRey91</span>
          </div>
          <div className="flex gap-4">
              <a href="https://www.arcontrolinteligente.com" target="_blank" className="hover:text-cyan-400 transition-colors uppercase tracking-[0.2em] font-bold">www.arcontrolinteligente.com</a>
          </div>
      </footer>
    </div>
  );
};

export default App;
