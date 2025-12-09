
import React, { useState, useEffect, useCallback } from 'react';
import { AppStep, Property, Photo, ChatMessage, Orientation, MessageType } from './types';
import { PROPERTIES } from './constants';
import { ChatPanel } from './components/ChatPanel';

export default function App() {
  const [step, setStep] = useState<AppStep>(AppStep.SELECT_PROPERTY);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [orientation, setOrientation] = useState<Orientation>('9:16');

  const addMessage = useCallback((sender: 'user' | 'bot', type: MessageType, text?: string, delay = 0) => {
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now().toString() + Math.random().toString(),
        sender,
        type,
        text,
        timestamp: Date.now()
      }]);
    }, delay);
  }, []);

  const startDemo = useCallback(() => {
    // Reset all state
    setStep(AppStep.SELECT_PROPERTY);
    setSelectedProperty(null);
    setSelectedPhotoIds([]);
    setOrientation('9:16');
    setMessages([]);

    // Trigger initial sequence
    setTimeout(() => {
        setMessages([{
            id: 'init-1',
            sender: 'bot',
            type: 'text',
            text: 'Hello! I am your Real Estate Media Bot. Please share the property you wish to enhance photos and generate a video for.',
            timestamp: Date.now()
        }]);
        
        setTimeout(() => {
             setMessages(prev => [...prev, {
                id: 'init-2',
                sender: 'bot',
                type: 'property-selection',
                timestamp: Date.now()
             }]);
        }, 600);
    }, 500);
  }, []);

  // Initialization
  useEffect(() => {
    startDemo();
  }, [startDemo]);

  const handlePropertySelect = (property: Property) => {
    if (step !== AppStep.SELECT_PROPERTY) return;
    
    setSelectedProperty(property);
    addMessage('user', 'text', `I want to enhance photos and create a video for ${property.name}.`);
    
    // Bot response -> Prompt Upload
    setTimeout(() => {
        addMessage('bot', 'text', `Great choice. Please upload the listing photos for ${property.name} to get started.`);
        setStep(AppStep.UPLOAD_PROMPT);
        
        setTimeout(() => {
            addMessage('bot', 'upload-prompt');
        }, 500);
    }, 600);
  };

  const handleUpload = () => {
     if (step !== AppStep.UPLOAD_PROMPT) return;
     
     addMessage('user', 'text', 'Uploading listing photos...');
     
     // Simulate upload delay
     setTimeout(() => {
         addMessage('bot', 'text', 'Photos received. Select all photos to enhance them.');
         setStep(AppStep.SELECT_PHOTOS);
         setTimeout(() => {
             addMessage('bot', 'photo-selection');
         }, 500);
     }, 1500);
  };

  const handleTogglePhoto = (photoId: string) => {
    // Only allow toggling if we are in the select phase OR processing phase (visual feedback only)
    if (step !== AppStep.SELECT_PHOTOS) return;

    if (selectedPhotoIds.includes(photoId)) {
      setSelectedPhotoIds(prev => prev.filter(id => id !== photoId));
    } else {
      if (selectedPhotoIds.length < 4) {
        setSelectedPhotoIds(prev => [...prev, photoId]);
      }
    }
  };

  const handleProcess = () => {
    if (selectedPhotoIds.length === 0) return;
    setStep(AppStep.PROCESSING);
    
    addMessage('user', 'text', 'Enhance selected photos');
    
    // Simulation sequence
    addMessage('bot', 'text', 'Starting photo analysis...', 600);
    addMessage('bot', 'text', 'Applying lighting enhancements...', 1800);
    addMessage('bot', 'text', 'Generating enhanced photos...', 3000);
    
    setTimeout(() => {
        setStep(AppStep.ENHANCEMENT_REVIEW);
        addMessage('bot', 'enhancement-review');
    }, 4500);
  };

  const handleProceedToVideoConfig = () => {
      setStep(AppStep.VIDEO_CONFIG);
      addMessage('user', 'text', "Generate Video");
      setTimeout(() => {
          addMessage('bot', 'text', "I'll generate the scenes now. Do you want Vertical (9:16) or Horizontal (16:9)?");
          setTimeout(() => {
            addMessage('bot', 'video-config');
          }, 300);
      }, 600);
  };

  const handleSelectOrientation = (o: Orientation) => {
      if (step !== AppStep.VIDEO_CONFIG) return;
      setOrientation(o);
  };

  const handleGenerateVideo = () => {
      if (step !== AppStep.VIDEO_CONFIG) return;
      
      const orientText = orientation === '9:16' ? 'vertical' : 'horizontal';
      // User doesn't need to say anything here, button click is enough, but we can simulate a confirmation
      addMessage('user', 'text', `Create ${orientText} video`);
      setStep(AppStep.VIDEO_PREVIEW);

      addMessage('bot', 'text', 'Generating scene prompts...', 800);
      
      setTimeout(() => {
           addMessage('bot', 'video-preview');
           
           // Show summary after a delay to let them watch
           setTimeout(() => {
               setStep(AppStep.SUMMARY);
               addMessage('bot', 'summary');
           }, 8000); // Show summary after 8 seconds of "preview" existing
      }, 2000);
  };

  const handleRestart = () => {
      startDemo();
  };

  // Logic Helpers
  const getSceneDuration = () => {
    // Fixed duration per scene for simulation purposes
    return 5.0;
  };

  // New helper to return friendly details object
  const getSceneDetails = (photo: Photo) => {
    let description = '';
    let cameraMotion = '';

    if (photo.roomType === 'living room') {
        description = 'Living Room Scene';
        cameraMotion = 'Gentle static frame with subtle zoom in';
    } else if (photo.roomType === 'kitchen') {
        description = 'Kitchen & Dining Area';
        cameraMotion = 'Very slow pan from left to right';
    } else if (photo.roomType === 'bedroom') {
        description = 'Bedroom Ambience';
        cameraMotion = 'Slow push forward to emphasize depth';
    } else if (photo.roomType === 'exterior' || photo.roomType === 'garden') {
        description = 'Exterior View';
        cameraMotion = 'Slight upward tilt to reveal the sky';
    } else if (photo.roomType === 'pool') {
        description = 'Pool & Relaxation';
        cameraMotion = 'Low angle steady glide';
    } else {
        description = 'Interior Detail';
        cameraMotion = 'Steady static shot with focus pull';
    }
    
    return { description, motion: cameraMotion };
  };

  return (
    <div className="min-h-screen w-full bg-transparent flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8">
      {/* Phone Mockup Container - Fully responsive sizing */}
      <div className="relative w-full h-[95vh] max-w-[375px] max-h-[812px] sm:h-[85vh] sm:max-h-[812px] md:h-[80vh] md:max-h-[812px] lg:h-[812px] flex items-center justify-center">
        {/* Phone Frame/Bezel */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 rounded-[2.5rem] sm:rounded-[3rem] p-1.5 sm:p-2 shadow-2xl">
          {/* Inner Screen Area */}
          <div className="w-full h-full bg-black rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden relative">
            {/* Status Bar Area */}
            <div className="absolute top-0 left-0 right-0 h-10 sm:h-12 bg-transparent z-10 flex items-center justify-between px-4 sm:px-6 pt-1.5 sm:pt-2">
              <div className="text-white text-[10px] sm:text-xs font-semibold">9:41</div>
              <div className="flex items-center gap-0.5 sm:gap-1">
                <div className="w-3 sm:w-4 h-1.5 sm:h-2 border border-white rounded-sm"></div>
                <div className="w-0.5 sm:w-1 h-0.5 sm:h-1 bg-white rounded-full"></div>
                <div className="w-5 sm:w-6 h-2.5 sm:h-3 border-2 border-white rounded-sm">
                  <div className="w-full h-full bg-white rounded-sm" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
            
            {/* Content Area */}
            <div className="w-full h-full bg-white flex flex-col overflow-hidden pt-10 sm:pt-12">
              <ChatPanel 
                 messages={messages}
                 appState={{
                     step,
                     selectedProperty,
                     selectedPhotoIds,
                     orientation
                 }}
                 handlers={{
                     onSelectProperty: handlePropertySelect,
                     onUpload: handleUpload,
                     onTogglePhoto: handleTogglePhoto,
                     onProcess: handleProcess,
                     onProceedToVideoConfig: handleProceedToVideoConfig,
                     onSelectOrientation: handleSelectOrientation,
                     onGenerateVideo: handleGenerateVideo,
                     onRestart: handleRestart,
                     getSceneDetails,
                     getSceneDuration
                 }}
              />
            </div>
            
            {/* Home Indicator */}
            <div className="absolute bottom-1.5 sm:bottom-2 left-1/2 transform -translate-x-1/2 w-24 sm:w-32 h-0.5 sm:h-1 bg-white/30 rounded-full z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
