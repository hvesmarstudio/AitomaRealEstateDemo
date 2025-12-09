import React, { useRef, useEffect } from 'react';
import { Check, ChevronRight, Wand2, RotateCcw, Smartphone, Monitor, Film, Sun, Palette, Aperture, Zap, Clapperboard, UploadCloud } from 'lucide-react';
import { ChatMessage, Property, Photo, AppStep, Orientation } from '../types';
import { PROPERTIES, BOT_LOGO_URL } from '../constants';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { VideoPlayer } from './VideoPlayer';

interface ChatPanelProps {
  messages: ChatMessage[];
  appState: {
    step: AppStep;
    selectedProperty: Property | null;
    selectedPhotoIds: string[];
    orientation: Orientation;
  };
  handlers: {
    onSelectProperty: (property: Property) => void;
    onUpload: () => void;
    onTogglePhoto: (photoId: string) => void;
    onProcess: () => void;
    onProceedToVideoConfig: () => void;
    onSelectOrientation: (o: Orientation) => void;
    onGenerateVideo: () => void;
    onRestart: () => void;
    getSceneDetails: (photo: Photo) => { description: string; motion: string };
    getSceneDuration: () => number;
  };
}

export const ChatPanel: React.FC<ChatPanelProps> = ({ messages, appState, handlers }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const renderContent = (msg: ChatMessage) => {
    switch (msg.type) {
      case 'text':
        return <p>{msg.text}</p>;

      case 'property-selection':
        return (
          <div className="space-y-4 w-full">
            <p className="text-sm text-gray-600 mb-2">Please select one of the following sample sets:</p>
            <div className="grid grid-cols-1 gap-4">
              {PROPERTIES.map(prop => (
                <button
                  key={prop.id}
                  onClick={() => handlers.onSelectProperty(prop)}
                  disabled={appState.step !== AppStep.SELECT_PROPERTY}
                  className={`group text-left bg-white border rounded-xl overflow-hidden transition-all duration-200 ${
                    appState.step !== AppStep.SELECT_PROPERTY 
                      ? 'opacity-60 cursor-default border-gray-200' 
                      : 'hover:shadow-lg hover:border-blue-400 border-gray-200'
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden relative">
                    <img src={prop.coverUrl} alt={prop.name} className="w-full h-full object-cover" />
                    {appState.selectedProperty?.id === prop.id && (
                       <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                         <div className="bg-blue-600 text-white p-2 rounded-full">
                           <Check className="w-6 h-6" />
                         </div>
                       </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-bold text-gray-900">{prop.name}</h3>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">{prop.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'upload-prompt':
        return (
           <div className="w-full">
              <button
                onClick={handlers.onUpload}
                disabled={appState.step !== AppStep.UPLOAD_PROMPT}
                className={`w-full py-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 transition-all ${
                    appState.step === AppStep.UPLOAD_PROMPT
                    ? 'border-blue-300 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:border-blue-400'
                    : 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                }`}
              >
                 <div className={`p-3 rounded-full ${appState.step === AppStep.UPLOAD_PROMPT ? 'bg-blue-200' : 'bg-gray-200'}`}>
                    <UploadCloud className="w-6 h-6" />
                 </div>
                 <div className="text-center">
                    <p className="font-bold text-sm">Upload Listing Photos</p>
                    <p className="text-xs opacity-75">Click to simulate upload</p>
                 </div>
              </button>
           </div>
        );

      case 'photo-selection':
        if (!appState.selectedProperty) return null;
        return (
          <div className="space-y-4 w-full">
             <div className="flex justify-between items-center bg-blue-50 p-3 rounded-lg">
                <span className="text-xs text-blue-800 font-bold">Select all photos</span>
             </div>
             
             <div className="grid grid-cols-2 gap-2">
                {appState.selectedProperty.photos.map(photo => {
                  const isSelected = appState.selectedPhotoIds.includes(photo.id);
                  const isMaxReached = !isSelected && appState.selectedPhotoIds.length >= 4;
                  return (
                    <button
                      key={photo.id}
                      onClick={() => handlers.onTogglePhoto(photo.id)}
                      disabled={appState.step !== AppStep.SELECT_PHOTOS && appState.step !== AppStep.PROCESSING} // Allow checking during select phase
                      className={`relative aspect-[4/3] rounded-lg overflow-hidden transition-all ${
                         isSelected ? 'ring-2 ring-blue-500 ring-offset-1' : ''
                      } ${isMaxReached || appState.step !== AppStep.SELECT_PHOTOS ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}`}
                    >
                      <img src={photo.url} alt={photo.description} className="w-full h-full object-cover" />
                      {isSelected && (
                        <div className="absolute top-1 right-1 bg-blue-500 text-white rounded-full p-0.5 shadow-sm">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
             </div>
             
             {appState.step === AppStep.SELECT_PHOTOS && (
               <button
                 onClick={handlers.onProcess}
                 disabled={appState.selectedPhotoIds.length === 0}
                 className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                   appState.selectedPhotoIds.length > 0
                     ? 'bg-blue-600 text-white hover:bg-blue-700'
                     : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                 }`}
               >
                 <Wand2 className="w-4 h-4" />
                 Process Selected Photos
               </button>
             )}
          </div>
        );

      case 'enhancement-review':
        if (!appState.selectedProperty) return null;
        const selectedEnhancementPhotos = appState.selectedProperty.photos.filter(p => appState.selectedPhotoIds.includes(p.id));
        return (
          <div className="space-y-6 w-full">
            <p className="text-sm text-gray-600">Review the AI enhancements below:</p>
            {selectedEnhancementPhotos.map((photo, idx) => (
               <div key={photo.id} className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                     <span className="bg-gray-100 text-gray-500 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">{idx + 1}</span>
                     <span className="text-xs font-semibold text-gray-700">{photo.description}</span>
                  </div>
                  
                  {/* Slider */}
                  <div className="mb-4">
                      <BeforeAfterSlider originalUrl={photo.url} enhancedUrl={photo.enhancedUrl} />
                  </div>
                  
                  {/* Clean UI for Analysis Results */}
                  <div className="space-y-2">
                     <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">AI Improvements Applied</p>
                     <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                           <Sun className="w-3.5 h-3.5 text-amber-500" />
                           <span className="text-[11px] font-medium text-gray-700">Exposure Fixed</span>
                        </div>
                        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                           <Palette className="w-3.5 h-3.5 text-purple-500" />
                           <span className="text-[11px] font-medium text-gray-700">Colors Tuned</span>
                        </div>
                        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                           <Aperture className="w-3.5 h-3.5 text-blue-500" />
                           <span className="text-[11px] font-medium text-gray-700">HDR Balanced</span>
                        </div>
                        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100">
                           <Zap className="w-3.5 h-3.5 text-yellow-500" />
                           <span className="text-[11px] font-medium text-gray-700">Clarity Boosted</span>
                        </div>
                     </div>
                  </div>
               </div>
            ))}
            
            {appState.step === AppStep.ENHANCEMENT_REVIEW && (
              <button
                 onClick={handlers.onProceedToVideoConfig}
                 className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                  Generate Video <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        );

      case 'video-config':
        if (!appState.selectedProperty) return null;
        const configPhotos = appState.selectedProperty.photos.filter(p => appState.selectedPhotoIds.includes(p.id));
        const estimatedDuration = configPhotos.length * handlers.getSceneDuration();

        return (
          <div className="space-y-6 w-full">
             <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex justify-between items-center shadow-sm">
                <div>
                   <p className="text-[10px] text-indigo-400 uppercase font-bold tracking-wider">Est. Duration</p>
                   <p className="text-lg font-bold text-indigo-900">{estimatedDuration} Seconds</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] text-indigo-400 uppercase font-bold tracking-wider">Scenes</p>
                   <p className="text-lg font-bold text-indigo-900">{configPhotos.length}</p>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-3">
                <button
                    onClick={() => handlers.onSelectOrientation('9:16')}
                    disabled={appState.step !== AppStep.VIDEO_CONFIG}
                    className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                        appState.orientation === '9:16' ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                    }`}
                >
                    <Smartphone className={`w-6 h-6 ${appState.orientation === '9:16' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className="text-xs font-bold">9:16 Vertical</span>
                </button>
                <button
                    onClick={() => handlers.onSelectOrientation('16:9')}
                    disabled={appState.step !== AppStep.VIDEO_CONFIG}
                    className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                        appState.orientation === '16:9' ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
                    }`}
                >
                    <Monitor className={`w-6 h-6 ${appState.orientation === '16:9' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className="text-xs font-bold">16:9 Horizontal</span>
                </button>
             </div>

             <div className="space-y-3">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Scene Plan</p>
                {configPhotos.map((photo, i) => {
                    const details = handlers.getSceneDetails(photo);
                    return (
                        <div key={photo.id} className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm flex gap-3 items-center">
                            <div className="w-16 h-12 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden relative">
                                <img src={photo.url} className="w-full h-full object-cover" alt="scene thumbnail" />
                                <div className="absolute top-0 left-0 bg-black/50 px-1 rounded-br text-[8px] text-white font-bold">{i + 1}</div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <h4 className="text-xs font-bold text-gray-800 truncate">{photo.description}</h4>
                                    <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-bold whitespace-nowrap">
                                        5.0s
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-500">
                                    <Clapperboard className="w-3 h-3 text-indigo-400" />
                                    <span className="truncate">{details.motion}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
             </div>

             {appState.step === AppStep.VIDEO_CONFIG && (
               <button
                  onClick={handlers.onGenerateVideo}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
               >
                  <Film className="w-4 h-4" />
                  Create Video
               </button>
             )}
          </div>
        );

      case 'video-preview':
        if (!appState.selectedProperty) return null;
        const previewPhotos = appState.selectedProperty.photos.filter(p => appState.selectedPhotoIds.includes(p.id));
        return (
          <div className="w-full space-y-4">
              <VideoPlayer 
                  photos={previewPhotos}
                  orientation={appState.orientation}
                  sceneDuration={handlers.getSceneDuration()}
                  videoUrl={appState.selectedProperty.videoUrl} 
              />
          </div>
        );

      case 'summary':
        return (
          <div className="w-full bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                      <Check className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="font-bold text-gray-900">Workflow Complete</h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                  You turned a small set of listing photos into a full cinematic property video with a few clicks.
              </p>
              <div className="grid grid-cols-1 gap-2">
                 <div className="bg-gray-50 p-3 rounded-lg text-xs text-gray-700 border border-gray-100 flex items-start gap-2">
                    <Sun className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span><strong>Automated Enhancement:</strong> Consistent AI lighting analysis and correction.</span>
                 </div>
                 <div className="bg-gray-50 p-3 rounded-lg text-xs text-gray-700 border border-gray-100 flex items-start gap-2">
                    <Film className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span><strong>Cinematic Motion:</strong> Realistic, glitch-free camera movement per scene.</span>
                 </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <p className="text-xs text-blue-900 font-medium text-center">
                    Imagine this connected to your real listing system.
                  </p>
              </div>
              <button 
                onClick={handlers.onRestart}
                className="w-full py-3 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-3 h-3" />
                Restart Demo
              </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#EFEFEF] relative">
      {/* Header */}
      <div className="flex-none p-3 bg-white border-b border-gray-200 shadow-sm flex items-center gap-3 z-10 sticky top-0">
        <div className="w-10 h-10 rounded-full overflow-hidden shadow-sm relative border border-gray-100">
            <img 
                src={BOT_LOGO_URL} 
                alt="Bot Logo" 
                className="w-full h-full object-cover" 
            />
        </div>
        <div>
            <h2 className="font-bold text-gray-800 text-sm md:text-base leading-tight">Real Estate Media Bot</h2>
            <p className="text-[10px] md:text-xs text-gray-500 font-medium">AI Assistant • <span className="text-blue-600">Online</span></p>
        </div>
      </div>
      
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => {
           const isUser = msg.sender === 'user';
           // Widget messages are treated as 'bot' but full width or special styling
           const isWidget = msg.type !== 'text';
           
           return (
            <div
              key={msg.id}
              className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`flex flex-col ${isWidget ? 'w-full' : 'max-w-[100%] md:max-w-[85%] lg:max-w-[75%]'} ${isUser ? 'items-end' : 'items-start'}`}>
                  
                  {/* Avatar for Bot (only if not user) */}
                  {!isUser && !isWidget && (
                    <span className="text-[10px] text-gray-400 mb-1 ml-1">Bot</span>
                  )}
                  
                  <div
                    className={`relative px-4 py-3 shadow-sm text-sm leading-relaxed overflow-hidden ${
                      isWidget 
                        ? 'bg-transparent shadow-none p-0 w-full' // Widgets handle their own container styles
                        : isUser
                          ? 'bg-blue-500 text-white rounded-2xl rounded-tr-sm'
                          : 'bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-tl-sm'
                    }`}
                  >
                    {renderContent(msg)}
                  </div>
                  
                  {/* Timestamp/Status */}
                  {isUser && (
                     <span className="text-[10px] text-gray-400 mt-1 mr-1">Read</span>
                  )}
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} className="h-4" />
      </div>
    </div>
  );
};