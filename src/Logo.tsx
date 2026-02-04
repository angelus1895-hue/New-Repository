
import React from 'react';

interface LogoProps {
  className?: string;
  width?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "", width = "w-full" }) => {
  return (
    <div className={`${width} ${className} relative inline-block select-none`}>
       <svg viewBox="0 0 570 120" className="w-full h-auto drop-shadow-xl" preserveAspectRatio="xMidYMid meet">
         <defs>
            <linearGradient id="logoRed" x1="0%" y1="0%" x2="100%" y2="10%">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
         </defs>
         
         {/* 
            Polygon Shape: 
            Extended right side outward by 15 units.
            Top-Left: 5, 0 
            Top-Right: 560, 20 (Extended from 545)
            Bottom-Right: 550, 100 (Extended from 535)
            Bottom-Left: 45, 120
         */}
         <path 
           d="M5 0 L560 20 L550 100 L45 120 Z" 
           fill="url(#logoRed)"
           stroke="rgba(255,255,255,0.1)"
           strokeWidth="1"
         />
         
         {/* Text: Centered, Bold, Italic */}
         <text 
           x="290" 
           y="82" 
           textAnchor="middle" 
           fontFamily="'Outfit', sans-serif" 
           fontWeight="900" 
           fontStyle="italic"
           fontSize="72" 
           fill="#FFFFFF"
           letterSpacing="0.05em"
           style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.15)' }}
         >
           AERODROME
         </text>
         
         {/* TM Mark - Adjusted position for new width */}
         <text 
           x="540" 
           y="88" 
           textAnchor="end" 
           fontFamily="sans-serif" 
           fontWeight="bold" 
           fontSize="10" 
           fill="rgba(255,255,255,0.9)"
         >
           TM
         </text>
       </svg>
    </div>
  );
};
