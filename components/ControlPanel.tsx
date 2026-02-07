
import React from 'react';
import type { Camera, CameraStatus } from '../types';
import { MicIcon } from './icons/MicIcon';
import { CameraIcon } from './icons/CameraIcon';
import { RecordingIcon } from './icons/RecordingIcon';

interface ControlPanelProps {
  isStreaming: boolean;
  onToggleStream: () => void;
  onCut: () => void;
  onFade: () => void;
  isTransitionDisabled: boolean;
  selectedCamera: Camera | null;
  onToggleCameraStatus: (id: string, statusKey: keyof CameraStatus) => void;
}

const ToggleButton: React.FC<{isToggled: boolean; onToggle: () => void; children: React.ReactNode; className?: string}> = ({ isToggled, onToggle, children, className = '' }) => (
    <button 
        onClick={onToggle}
        className={`w-full flex items-center justify-center gap-2 p-2 rounded-md font-semibold transition-colors ${
            isToggled 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-600 hover:bg-gray-500 text-gray-200'
        } ${className}`}
    >
        {children}
    </button>
);


export const ControlPanel: React.FC<ControlPanelProps> = ({ 
  isStreaming, 
  onToggleStream, 
  onCut, 
  onFade, 
  isTransitionDisabled,
  selectedCamera,
  onToggleCameraStatus
}) => {
  return (
    <div className="bg-gray-800 p-3 rounded-lg flex flex-col gap-4 h-full">
      
      {/* Stream Control */}
      <div>
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Stream</h2>
        <button
          onClick={onToggleStream}
          className={`w-full text-lg font-bold py-3 rounded-lg transition-colors ${
            isStreaming
              ? 'bg-red-600 hover:bg-red-500'
              : 'bg-green-600 hover:bg-green-500'
          }`}
        >
          {isStreaming ? 'END STREAM' : 'GO LIVE'}
        </button>
      </div>

      {/* Transition Control */}
      <div>
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Transitions</h2>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onFade}
            disabled={isTransitionDisabled}
            className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-600/50 disabled:cursor-not-allowed disabled:text-gray-500 font-bold py-3 rounded-lg transition-colors"
          >
            FADE
          </button>
          <button
            onClick={onCut}
            disabled={isTransitionDisabled}
            className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-600/50 disabled:cursor-not-allowed disabled:text-gray-500 font-bold py-3 rounded-lg transition-colors"
          >
            CUT
          </button>
        </div>
      </div>
      
      {/* Selected Camera Control */}
      <div className="flex-grow flex flex-col">
        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Source Control (Preview)</h2>
        <div className="bg-gray-900/50 p-3 rounded-lg flex-grow flex flex-col justify-center">
        {selectedCamera ? (
          <div className="flex flex-col gap-3">
            <p className="text-center font-bold truncate">{selectedCamera.name}</p>
            <div className="grid grid-cols-1 gap-2">
              <ToggleButton
                isToggled={selectedCamera.status.recording}
                onToggle={() => onToggleCameraStatus(selectedCamera.id, 'recording')}
              >
                <RecordingIcon className="w-5 h-5" />
                <span>{selectedCamera.status.recording ? 'Stop' : 'Start'} Record</span>
              </ToggleButton>
              <ToggleButton
                isToggled={selectedCamera.status.audioOnly}
                onToggle={() => onToggleCameraStatus(selectedCamera.id, 'audioOnly')}
              >
                {selectedCamera.status.audioOnly ? <MicIcon className="w-5 h-5" /> : <CameraIcon className="w-5 h-5"/>}
                <span>Audio Only</span>
              </ToggleButton>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-400">No preview source selected</p>
        )}
        </div>
      </div>

    </div>
  );
};
