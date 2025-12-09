
export enum AppStep {
  SELECT_PROPERTY = 'SELECT_PROPERTY',
  UPLOAD_PROMPT = 'UPLOAD_PROMPT',
  SELECT_PHOTOS = 'SELECT_PHOTOS',
  PROCESSING = 'PROCESSING',
  ENHANCEMENT_REVIEW = 'ENHANCEMENT_REVIEW',
  VIDEO_CONFIG = 'VIDEO_CONFIG',
  VIDEO_PREVIEW = 'VIDEO_PREVIEW',
  SUMMARY = 'SUMMARY'
}

export interface Photo {
  id: string;
  url: string;
  enhancedUrl: string; // In a real app this would be different, here we simulate with filters
  description: string;
  roomType: string;
}

export interface Property {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  videoUrl?: string; // Optional real video URL
  photos: Photo[];
}

export type MessageType = 
  | 'text' 
  | 'property-selection' 
  | 'upload-prompt'
  | 'photo-selection' 
  | 'enhancement-review' 
  | 'video-config' 
  | 'video-preview' 
  | 'summary';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  type: MessageType;
  text?: string;
  timestamp: number;
}

export type Orientation = '9:16' | '16:9';
