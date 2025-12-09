import { Property } from './types';

// REPLACE THIS WITH YOUR LOGO URL
export const BOT_LOGO_URL = 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764086072/WhatsApp_Image_2025-11-25_at_16.53.31_odp9lq.jpg'; 

// Using Picsum with specific seeds for consistency
export const PROPERTIES: Property[] = [
  {
    id: 'prop_modern',
    name: 'Modern Studio',
    description: 'Industrial modern studio with concrete finishes, glass ensuite, and wood accents.',
    coverUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764074080/wwb4PrX5AMn7cY5E8zoxG_j4lere.jpg',
    videoUrl: 'https://res.cloudinary.com/dh7gpljep/video/upload/v1764079104/modern_appartment_cordvl.mp4', 
    photos: [
      { 
        id: 'p1_1', 
        url: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764073981/hiAtbozdVLp3PqH-xaKlj_ComfyUI_temp_rdhbu_00009__jlu3z2.png', 
        enhancedUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764074080/wwb4PrX5AMn7cY5E8zoxG_j4lere.jpg', 
        description: 'Bedroom', 
        roomType: 'bedroom' 
      },
      { 
        id: 'p1_2', 
        url: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764073982/8iUk_uBU-d4d_a5hvOW1H_ComfyUI_temp_drymn_00021__filae7.png', 
        enhancedUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764079325/M5twQMwsSy4mKeNuYZNyT_ppynja.png', 
        description: 'Sleeping Area with Slat Divider', 
        roomType: 'bedroom' 
      },
      { 
        id: 'p1_3', 
        url: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764074984/WhatsApp_Image_2025-11-03_at_20.13.27_3_l85r8x.jpg', 
        enhancedUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764079341/rSMqi3bnV9C2bIFFYZ4yi_msvbil.jpg', 
        description: 'Living Room', 
        roomType: 'Living Room' 
      },
    ]
  },
  {
    id: 'prop_luxury',
    name: 'Luxury Penthouse',
    description: 'Large rooms, premium finishes.',
    coverUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075896/BYCmFD-Wmr--Eyy-SCiBd_ComfyUI_temp_diqkc_00021__mci6xz.png',
    videoUrl: 'https://res.cloudinary.com/dh7gpljep/video/upload/v1764082707/1762169388512c60pzdob_lfo6ni.mp4', 
    photos: [
      { id: 'p2_1', url: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075853/upscale2_lr1fki.png', enhancedUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075896/BYCmFD-Wmr--Eyy-SCiBd_ComfyUI_temp_diqkc_00021__mci6xz.png', description: 'Living Room', roomType: 'living room' },
      { id: 'p2_2', url: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075854/8z7cS1VPIlHSbdQCvUV9b_ComfyUI_temp_upmeo_00012__zx9iw1.png', enhancedUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075897/58Q6gj0PHiNYg3bnpYuUe_ComfyUI_temp_uzhmg_00012__dmehl6.png', description: 'Dining Room', roomType: 'dining room' },
    ]
  },
  {
    id: 'prop_family',
    name: 'Family Home',
    description: 'Warm living spaces, family friendly layout.',
    coverUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075085/WhatsApp_Image_2025-11-03_at_20.11.29_1_t3ownr.jpg',
    videoUrl: 'https://res.cloudinary.com/dh7gpljep/video/upload/v1764075085/WhatsApp_Video_2025-11-03_at_20.11.36_jurgz2.mp4', 
    photos: [
      { id: 'p3_1', url: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075085/WhatsApp_Image_2025-11-03_at_20.11.18_skber9.jpg', enhancedUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075085/WhatsApp_Image_2025-11-03_at_20.11.29_tsoz3o.jpg', description: 'Bedroom', roomType: 'bedroom' },
      { id: 'p3_2', url: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075085/WhatsApp_Image_2025-11-03_at_20.11.18_1_ibg2qx.jpg', enhancedUrl: 'https://res.cloudinary.com/dh7gpljep/image/upload/v1764075085/WhatsApp_Image_2025-11-03_at_20.11.29_1_t3ownr.jpg', description: 'Living Room', roomType: 'living room' },
    ]
  }
];

export const INITIAL_CHAT_MESSAGES = [];