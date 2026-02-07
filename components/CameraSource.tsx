
import React from 'react';
import type { Camera } from '../types';
import { CameraIcon } from './icons/CameraIcon';
import { MicIcon } from './icons/MicIcon';
import { NoSignalIcon } from './icons/NoSignalIcon';
import { BatteryIcon } from './icons/BatteryIcon';

interface CameraSourceProps {
  camera: Camera;
  isPreview: boolean;
  isProgram: boolean;
  onSetPreview: () => void;
  onSetProgram: () => void;
}

export const CameraSource: React.FC<CameraSourceProps> = ({ camera, isPreview, isProgram, onSetPreview, onSetProgram }) => {
  const isConnected = camera.status.connected;

  const borderClass = isProgram
    ? 'border-red-500'
    : isPreview
    ? 'border-green-500'
    : 'border-gray-700';

  return (
    <div className={`relative aspect-video bg-black rounded-md overflow-hidden flex flex-col border-2 ${borderClass} transition-all duration-200 group`}>
      {isConnected ? (
        <img src={camera.imageUrl} alt={camera.name} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gray-900 flex flex-col items-center justify-center text-gray-500">
            <NoSignalIcon className="w-8 h-8 mb-2" />
            <span className="text-xs font-semibold">NO SIGNAL</span>
        </div>
      )}
      
      <div className="absolute top-0 left-0 w-full p-1.5 bg-gradient-to-b from-black/70 to-transparent flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          {camera.status.audioOnly ? <MicIcon className="w-4 h-4 text-cyan-400" /> : <CameraIcon className="w-4 h-4 text-white" />}
          {camera.status.recording && <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>}
        </div>
        <div className="flex items-center gap-1 text-xs">
          <span className="font-bold">{camera.status.battery}%</span>
          <BatteryIcon batteryLevel={camera.status.battery} className="w-5 h-5"/>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full mt-auto bg-gradient-to-t from-black/70 to-transparent p-1.5">
        <p className="text-xs font-bold truncate">{camera.name}</p>
      </div>

      <div className={`absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 ${!isConnected ? 'hidden' : ''}`}>
        <button 
          onClick={onSetPreview} 
          disabled={isProgram}
          className="bg-green-600 hover:bg-green-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-md text-sm transition-colors"
        >
          PVW
        </button>
        <button 
          onClick={onSetProgram} 
          className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-md text-sm transition-colors"
        >
          CUT
        </button>
      </div>
    </div>
  );
};
