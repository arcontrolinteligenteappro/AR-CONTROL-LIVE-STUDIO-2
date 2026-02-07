
import React from 'react';
import { VideoPlayer } from './VideoPlayer';
import type { Camera } from '../types';

interface MainDisplayProps {
  previewSource: Camera | null;
  programSource: Camera | null;
  isTransitioning: boolean;
}

export const MainDisplay: React.FC<MainDisplayProps> = ({ previewSource, programSource, isTransitioning }) => {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex-1">
        <VideoPlayer 
          source={previewSource}
          title="PREVIEW"
          isProgram={false}
        />
      </div>
      <div className="flex-1">
        <VideoPlayer 
          source={programSource}
          title="PROGRAM"
          isProgram={true}
          isTransitioning={isTransitioning}
        />
      </div>
    </div>
  );
};
