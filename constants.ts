
import type { Camera, AudioChannel, Platform, ReplayClip, Product, Comment, LightingScene } from './types';

export const MOCK_CAMERAS: Camera[] = [
  {
    id: 'cam1',
    name: 'MAIN WIDE (NDI)',
    status: { connected: true, recording: false, battery: 100, isPTZ: true, protocol: 'NDI', latency: 15, signalStrength: 100 },
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1280',
  },
  {
    id: 'cam2',
    name: 'DJI MAVIC 3 PRO',
    status: { 
      connected: true, recording: false, battery: 45, isPTZ: true, isDrone: true, protocol: 'SRT', latency: 85, signalStrength: 72,
      telemetry: { alt: 120, speed: 45, gimbalTilt: -30 }
    },
    imageUrl: 'https://images.unsplash.com/photo-1473960104312-bf2e12017180?auto=format&fit=crop&q=80&w=1280',
  },
  {
    id: 'cam3',
    name: 'REMOTE GUEST',
    status: { connected: true, recording: false, battery: 80, protocol: 'WEB_RTC', latency: 150, signalStrength: 60 },
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=1280',
  }
];

export const MOCK_AUDIO_CHANNELS: AudioChannel[] = [
  { 
    id: 'host', label: 'HOST MIC 1', volume: 85, muted: false, isLocked: true, level: 65, 
    eq: { high: 2, mid: 0, low: -4 }, isAFV: false, syncOffsetMs: 0,
    fx: { reverb: 0, echo: 0, lowPass: false, highPass: true, ducking: true, compression: 60, gate: 40 }
  },
  { 
    id: 'guest', label: 'GUEST MIC 2', volume: 80, muted: false, isLocked: false, level: 60, 
    eq: { high: 0, mid: 2, low: -2 }, isAFV: false, syncOffsetMs: 0,
    fx: { reverb: 0, echo: 0, lowPass: false, highPass: true, ducking: true, compression: 50, gate: 45 }
  },
  { 
    id: 'media', label: 'MEDIA / DJ', volume: 40, muted: false, isLocked: false, level: 30, 
    eq: { high: 0, mid: 0, low: 0 }, isAFV: false, syncOffsetMs: 0,
    fx: { reverb: 10, echo: 5, lowPass: false, highPass: false, ducking: false, compression: 20, gate: 10 }
  },
  { 
    id: 'embedded', label: 'DRONE CAM', volume: 20, muted: false, isLocked: false, level: 10, 
    eq: { high: -2, mid: -2, low: 4 }, isAFV: true, syncOffsetMs: 0,
    fx: { reverb: 0, echo: 0, lowPass: true, highPass: false, ducking: false, compression: 0, gate: 80 }
  },
];

export const MOCK_PLATFORMS: Platform[] = [
  { id: 'yt', name: 'YouTube Primary', status: 'ONLINE', bitrate: 6500, viewers: 4200 },
  { id: 'fb', name: 'Facebook Pro', status: 'OFFLINE', bitrate: 0, viewers: 0 },
  { id: 'tt', name: 'TikTok Mobile', status: 'ONLINE', bitrate: 3200, viewers: 1500 }
];

export const MOCK_PRODUCTS: Product[] = [
  { sku: 'AR-CAM-PRO', name: 'ARCLS 4K Cam', price: 3500, stock: 2, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200' },
  { sku: 'AR-MIC-V1', name: 'Pro Broadcast Mic', price: 850, stock: 5, image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200' },
];

export const MOCK_COMMENTS: Comment[] = [
  { id: '1', user: 'TechExpert', text: 'ARCLS is incredible! #BroadcastOS', platform: 'YT', isHighlighted: true },
  { id: '2', user: 'MariaG', text: 'Can we see the drone view again?', platform: 'TT', isHighlighted: false },
];

export const MOCK_REPLAYS: ReplayClip[] = [
  { id: 'r1', label: 'DRONE FLYBY', timestamp: '00:15', duration: 8, thumbnail: 'https://images.unsplash.com/photo-1473960104312-bf2e12017180?w=100' }
];

export const MOCK_LIGHT_SCENES: LightingScene[] = [
  { id: 'general', name: 'Daylight Wide', color: 'bg-blue-400', icon: '☀️', intensity: 80, temp: 5600 },
  { id: 'dramatic', name: 'Deep Studio', color: 'bg-purple-600', icon: '🎭', intensity: 50, temp: 3200 },
  { id: 'podcast', name: 'Soft Warm', color: 'bg-orange-400', icon: '🎙️', intensity: 70, temp: 2800 },
  { id: 'goal', name: 'GOAL FLASH', color: 'bg-emerald-500', icon: '⚽', intensity: 100, temp: 6500 },
  { id: 'spotlight', name: 'Spotlight 1', color: 'bg-amber-400', icon: '🔦', intensity: 90, temp: 4500 },
  { id: 'safe', name: 'EMERGENCY', color: 'bg-white', icon: '🚨', intensity: 100, temp: 5600 },
];
