import { useState } from 'react';

export const ImageDistortion = ({ src, alt, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg className="hidden">
        <filter id="liquid-warp">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency={isHovered ? "0.05 0.05" : "0.01 0.01"} 
            numOctaves="3" 
            result="noise" 
            className="transition-all duration-700"
          >
            <animate 
              attributeName="baseFrequency" 
              values={isHovered ? "0.01 0.01;0.05 0.05" : "0.05 0.05;0.01 0.01"} 
              dur="0.5s" 
              fill="freeze"
            />
          </feTurbulence>
          <feDisplacementMap 
            in="SourceGraphic" 
            in2="noise" 
            scale={isHovered ? "30" : "0"} 
            xChannelSelector="R" 
            yChannelSelector="G"
            className="transition-all duration-700"
          >
            <animate 
              attributeName="scale" 
              values={isHovered ? "0;30" : "30;0"} 
              dur="0.5s" 
              fill="freeze"
            />
          </feDisplacementMap>
        </filter>
      </svg>

      <img 
        src={src} 
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 ease-out"
        style={{ 
          filter: isHovered ? 'url(#liquid-warp)' : 'none',
          transform: isHovered ? 'scale(1.1)' : 'scale(1)'
        }}
      />
      
      {/* Glitch Overlay Effect */}
      {isHovered && (
        <div className="absolute inset-0 mix-blend-overlay bg-gradient-to-tr from-primary/40 to-transparent opacity-50 pointer-events-none" />
      )}
    </div>
  );
};
