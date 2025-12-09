import React, { useState, useEffect, useRef } from 'react';
import { Photo, Orientation } from '../types';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface VideoPlayerProps {
  photos: Photo[];
  videoUrl?: string; // New optional prop for real video
  orientation: Orientation;
  sceneDuration: number;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ photos, videoUrl, orientation, sceneDuration }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [realDuration, setRealDuration] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Simulation fallback: Duration based on number of scenes * per scene duration
  const simulatedDuration = photos.length * sceneDuration;

  // --- Logic for REAL VIDEO ---
  useEffect(() => {
    if (!videoUrl || !videoRef.current) return;

    const video = videoRef.current;

    const handleLoadedMetadata = () => {
        setRealDuration(video.duration);
    };

    const handleTimeUpdate = () => {
      const p = (video.currentTime / video.duration) * 100;
      setProgress(p);
      if (p >= 100) {
        setIsFinished(true);
        setIsPlaying(false);
      }
    };

    const handleEnded = () => {
      setIsFinished(true);
      setIsPlaying(false);
      setProgress(100);
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    
    // Check if metadata is already loaded (for cached videos)
    if (video.readyState >= 1) {
        setRealDuration(video.duration);
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [videoUrl]);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    
    if (isFinished) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setIsFinished(false);
      setIsPlaying(true);
    } else if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // --- Logic for SIMULATION (Slideshow) ---
  useEffect(() => {
    // Only run simulation logic if NO real video URL is provided
    if (videoUrl) return;

    let interval: number;
    
    if (isPlaying && !isFinished) {
      const stepTime = 50; // Update every 50ms
      const totalSteps = (simulatedDuration * 1000) / stepTime;
      const progressIncrement = 100 / totalSteps;

      interval = window.setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + progressIncrement;
          if (newProgress >= 100) {
            setIsFinished(true);
            setIsPlaying(false);
            return 100;
          }
          
          // Calculate current photo index based on progress
          const photoIndex = Math.min(
            photos.length - 1,
            Math.floor((newProgress / 100) * photos.length)
          );
          setCurrentIndex(photoIndex);
          
          return newProgress;
        });
      }, stepTime);
    }

    return () => clearInterval(interval);
  }, [isPlaying, isFinished, photos.length, videoUrl, simulatedDuration]);

  const toggleSimulation = () => {
    if (isFinished) {
      setProgress(0);
      setCurrentIndex(0);
      setIsFinished(false);
    }
    setIsPlaying(!isPlaying);
  };

  // --- Render Helpers ---
  const isVertical = orientation === '9:16';
  const aspectRatioClass = isVertical ? 'aspect-[9/16] w-2/3 mx-auto' : 'aspect-[16/9] w-full';

  const formatDuration = (seconds: number) => {
      if (!seconds || isNaN(seconds)) return '--';
      return `${seconds.toFixed(1)}s`;
  };

  // --- REAL VIDEO RENDER ---
  if (videoUrl) {
    return (
      <div className="flex flex-col items-center justify-center w-full bg-black rounded-xl overflow-hidden shadow-lg p-1">
        <div className={`relative ${aspectRatioClass} bg-gray-900 rounded-lg overflow-hidden`}>
          <video
            ref={videoRef}
            src={videoUrl}
            className="w-full h-full object-cover"
            playsInline
          />
          
          {/* Overlay Controls */}
          <div className={`absolute inset-0 z-20 flex items-center justify-center bg-black/20 transition-opacity ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
              <button 
                  onClick={toggleVideo}
                  className="bg-white/90 rounded-full p-3 shadow-lg transform hover:scale-105 transition-all"
              >
                  {isFinished ? <RotateCcw className="w-6 h-6 text-gray-900" /> : 
                   isPlaying ? <Pause className="w-6 h-6 text-gray-900" /> : 
                   <Play className="w-6 h-6 text-gray-900 ml-1" />}
              </button>
          </div>
        </div>

        {/* Progress Bar & Info */}
        <div className="w-full px-2 py-3">
          <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden mb-2">
              <div 
                  className="h-full bg-blue-500 transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
              />
          </div>
          <div className="flex justify-between text-[10px] text-gray-400 uppercase tracking-wider font-medium">
              <span>Final Render</span>
              <span>{formatDuration(realDuration)}</span>
          </div>
        </div>
      </div>
    );
  }

  // --- SIMULATION RENDER (Fallback) ---
  return (
    <div className="flex flex-col items-center justify-center w-full bg-black rounded-xl overflow-hidden shadow-lg p-1">
      <div className={`relative ${aspectRatioClass} bg-gray-900 rounded-lg overflow-hidden`}>
        {/* Simulated Screen */}
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
             {/* Ken Burns Effect Container */}
            <div className={`w-full h-full ${isPlaying && index === currentIndex ? 'animate-kenburns' : ''} origin-center`}>
                <img
                src={photo.enhancedUrl}
                alt={photo.description}
                className="w-full h-full object-cover"
                />
            </div>
          </div>
        ))}
        
        {/* Overlay Controls */}
        <div className={`absolute inset-0 z-20 flex items-center justify-center bg-black/20 transition-opacity ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
            <button 
                onClick={toggleSimulation}
                className="bg-white/90 rounded-full p-3 shadow-lg transform hover:scale-105 transition-all"
            >
                {isFinished ? <RotateCcw className="w-6 h-6 text-gray-900" /> : 
                 isPlaying ? <Pause className="w-6 h-6 text-gray-900" /> : 
                 <Play className="w-6 h-6 text-gray-900 ml-1" />}
            </button>
        </div>

        {/* Text Overlay Simulation */}
        <div className="absolute bottom-3 left-3 z-20">
             <p className="text-white text-xs font-light drop-shadow-md tracking-wide">
                 {photos[currentIndex]?.description || 'Property Tour'}
             </p>
        </div>
      </div>

      {/* Progress Bar & Info */}
      <div className="w-full px-2 py-3">
        <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden mb-2">
            <div 
                className="h-full bg-blue-500 transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
            />
        </div>
        <div className="flex justify-between text-[10px] text-gray-400 uppercase tracking-wider font-medium">
            <span>Simulated Video</span>
            <span>Total: {formatDuration(simulatedDuration)}</span>
        </div>
      </div>
    </div>
  );
};