
import React from 'react';

export const CameraIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-2 4h4v-1.09c-2.22-.51-4-2.36-4-4.41H6c0 3.31 2.69 6 6 6zm10-4c0 3.31-2.69 6-6 6s-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8v-1l-2-2-2 2-2-2-2 2-2-2-2 2v1zm-2-6V4H6v2H4v6h2V8h12v2h2V6h-2z"/>
  </svg>
);
