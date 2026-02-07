
import React from 'react';

export const NoSignalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m-2.828-2.828a5 5 0 010-7.072m-1.414 8.486L5.636 5.636" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.5a.5.5 0 100-1 .5.5 0 000 1z"/>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
  </svg>
);
