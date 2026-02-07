
export type BootMode = 'GENERAL' | 'PODCAST' | 'SPORTS' | 'SALES';
export type UIMode = 'STUDIO' | 'SINGLE';
export type FSMState = 'BOOT' | 'IDLE' | 'SETUP' | 'READY' | 'LIVE' | 'RECORDING' | 'ALERT' | 'ERROR' | 'TRANSITION';
export type SportType = 'SOCCER' | 'BASKETBALL' | 'PADEL' | 'GENERIC';
export type SourceProtocol = 'NDI' | 'SRT' | 'RTSP' | 'UVC' | 'RTMP_IN' | 'WEB_RTC';
export type LayerType = 'IMAGE' | 'VIDEO' | 'TEXT' | 'WIDGET' | 'GUEST' | 'WATERMARK';

export type ControlCommand = 
  | { type: 'VIDEO_SET_PREVIEW'; sourceId: string }
  | { type: 'VIDEO_CUT' }
  | { type: 'VIDEO_AUTO'; duration?: number }
  | { type: 'VIDEO_SET_TRANSITION'; transition: 'FADE' | 'WIPE' | 'STINGER' }
  | { type: 'VIDEO_PANIC_SAFE' }
  | { type: 'AUDIO_SET_GAIN'; channelId: string; value: number }
  | { type: 'AUDIO_SET_EQ'; channelId: string; band: 'high' | 'mid' | 'low'; value: number }
  | { type: 'AUDIO_TOGGLE_MUTE'; channelId: string }
  | { type: 'AUDIO_TOGGLE_MIC_LOCK'; enabled: boolean }
  | { type: 'AUDIO_TOGGLE_AFV'; enabled: boolean }
  | { type: 'AUDIO_SET_SYNC'; channelId: string; offsetMs: number }
  | { type: 'AUDIO_SET_COMP'; channelId: string; threshold: number }
  | { type: 'OVERLAY_TOGGLE'; layerId: string; destination: 'PVW' | 'PGM' }
  | { type: 'PERF_SCORE_EVENT'; team: 'home' | 'away'; delta: number }
  | { type: 'PERF_COMMERCE_PIN'; sku: string }
  | { type: 'SYS_TOGGLE_LIVE' }
  | { type: 'SYS_TOGGLE_REC' }
  | { type: 'SYS_LOAD_SNAPSHOT'; snapshotId: string }
  | { type: 'LIGHT_SET_SCENE'; sceneId: string }
  | { type: 'LIGHT_SET_INTENSITY'; value: number }
  | { type: 'LIGHT_SET_TEMP'; value: number }
  | { type: 'LIGHT_TOGGLE_AUTO'; enabled: boolean };

export interface EQSettings {
  high: number;
  mid: number;
  low: number;
}

export interface AudioFX {
  reverb: number;
  echo: number;
  lowPass: boolean;
  highPass: boolean;
  ducking: boolean;
  compression: number; // 0-100
  gate: number; // 0-100
}

export interface AudioChannel {
  id: string;
  label: string;
  volume: number;
  muted: boolean;
  isLocked: boolean;
  level: number;
  eq: EQSettings;
  isAFV: boolean;
  syncOffsetMs: number;
  fx?: AudioFX;
  clipping?: boolean;
}

export interface CameraStatus {
  connected: boolean;
  recording: boolean;
  battery: number;
  protocol: string;
  latency: number;
  isDrone?: boolean;
  isPTZ?: boolean;
  audioOnly?: boolean;
  signalStrength?: number;
  telemetry?: any;
}

export interface Camera {
  id: string;
  name: string;
  status: CameraStatus;
  imageUrl: string;
}

export interface Score {
  home: number;
  away: number;
  period: string;
  timer: string;
}

export interface Layer {
  id: string;
  name: string;
  type: LayerType;
  content: string;
  opacity: number;
  isVisiblePVW: boolean;
  isVisiblePGM: boolean;
  zIndex: number;
  position: 'FULL' | 'TOP_RIGHT' | 'TOP_LEFT' | 'BOTTOM_LEFT' | 'BOTTOM_RIGHT' | 'CENTER';
  style?: { bgColor?: string };
}

export interface LightingScene {
  id: string;
  name: string;
  color: string;
  icon: string;
  intensity: number;
  temp: number;
}

export interface SystemHealth {
  cpu: number;
  gpu: number;
  temp: number;
  mem: number;
  droppedFrames: number;
}

export interface AppState {
  bootMode: BootMode | null;
  uiMode: UIMode;
  fsm: FSMState;
  activeSport: SportType;
  selectedSKU: string | null;
  hashtag: string;
  transitionDuration: number;
  micLockEnabled: boolean;
  afvEnabled: boolean;
  audioConsoleEnabled: boolean;
  autoGainGuardEnabled: boolean;
  masterHeadroomDb: number;
  activeLightSceneId: string;
  lightIntensity: number;
  lightTemp: number;
  autoLightingEnabled: boolean;
  health: SystemHealth;
  generatedLogo?: string;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  platform: string;
  isHighlighted: boolean;
}

export interface Platform {
  id: string;
  name: string;
  status: 'ONLINE' | 'OFFLINE';
  bitrate: number;
  viewers: number;
}

export interface ReplayClip {
  id: string;
  label: string;
  timestamp: string;
  duration: number;
  thumbnail: string;
}

export interface Product {
  sku: string;
  name: string;
  price: number;
  stock: number;
  image: string;
}
