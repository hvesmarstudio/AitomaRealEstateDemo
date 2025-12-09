import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  originalUrl: string;
  enhancedUrl: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ originalUrl, enhancedUrl }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    
    // Calculate position
    const rect = (event.currentTarget as HTMLDivElement).getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : (event as React.MouseEvent).clientX;
    const position = ((clientX - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  return (
    <div 
      className="relative w-full aspect-[4/3] rounded-lg overflow-hidden cursor-col-resize select-none group"
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* Enhanced Image (Background/Underneath) */}
      <img 
        src={enhancedUrl} 
        alt="Enhanced" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      
      {/* Original Image (Clipped on top) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img 
          src={originalUrl} 
          alt="Original" 
          className="absolute inset-0 w-full h-full max-w-none object-cover"
          style={{ width: `${100 / (sliderPosition / 100)}%` }} // Counter-scale to keep image static
        />
        {/* Label for Original */}
        <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Original</div>
      </div>

       {/* Label for Enhanced */}
       <div className="absolute top-2 right-2 bg-blue-600/80 text-white text-xs px-2 py-1 rounded">AI Enhanced</div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize shadow-lg z-10 flex items-center justify-center"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center -ml-2.5">
            <MoveHorizontal className="w-4 h-4 text-blue-600" />
        </div>
      </div>
    </div>
  );
};