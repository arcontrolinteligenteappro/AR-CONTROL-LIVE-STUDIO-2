
import React from 'react';
import { CameraSource } from './CameraSource';
import type { Camera } from '../types';

interface VideoGridProps {
  cameras: Camera[];
  onSetPreview: (id: string) => void;
  onSetProgram: (id: string) => void;
  previewSourceId: string | null;
  programSourceId: string | null;
}

export const VideoGrid: React.FC<VideoGridProps> = ({ cameras, onSetPreview, onSetProgram, previewSourceId, programSourceId }) => {
  return (
    <div className="bg-gray-800 p-2 rounded-lg h-full flex flex-col">
      <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2 px-1">Sources</h2>
      <div className="grid grid-cols-2 gap-2 overflow-y-auto flex-grow">
        {cameras.map((camera) => (
          <CameraSource
            key={camera.id}
            camera={camera}
            isPreview={camera.id === previewSourceId}
            isProgram={camera.id === programSourceId}
            onSetPreview={() => onSetPreview(camera.id)}
            onSetProgram={() => onSetProgram(camera.id)}
          />
        ))}
      </div>
    </div>
  );
};
