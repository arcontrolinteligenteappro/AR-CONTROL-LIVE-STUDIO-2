
import React from 'react';

interface BatteryIconProps {
  batteryLevel: number; // 0-100
  className?: string;
}

export const BatteryIcon: React.FC<BatteryIconProps> = ({ batteryLevel, className }) => {
  const width = Math.max(0, Math.min(100, batteryLevel));
  
  let colorClass = 'fill-green-500';
  if (batteryLevel <= 20) {
    colorClass = 'fill-red-500';
  } else if (batteryLevel <= 50) {
    colorClass = 'fill-yellow-500';
  }

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      className={className}
    >
      <path d="M17 5H7C5.9 5 5 5.9 5 7v10c0 1.1 0.9 2 2 2h10c1.1 0 2-0.9 2-2V7C19 5.9 18.1 5 17 5zM17 17H7V7h10V17z" fillOpacity="0.3" />
      <path d="M20,9v6h2V9H20z" />
      <rect x="7" y="7" width={(width / 100) * 10} height="10" className={colorClass} />
    </svg>
  );
};
