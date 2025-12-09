# Aitoma Real Estate Demo

A modern, interactive real estate media demo application featuring AI-powered photo enhancement and video generation capabilities. The app is presented in a beautiful iPhone mockup interface with a fully responsive design.

## Features

- 🏠 **Property Selection** - Choose from sample property listings
- 📸 **Photo Upload & Enhancement** - Upload and enhance listing photos with AI
- 🎬 **Video Generation** - Create cinematic property videos with customizable orientations
- 💬 **Interactive Chat Interface** - Conversational UI for seamless workflow
- 📱 **Phone Mockup Display** - Beautiful iPhone 16 Pro mockup with transparent background
- 🎨 **Before/After Comparison** - Visual slider to compare original and enhanced photos

## Tech Stack

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/aitoma-real-estate-demo.git
   cd aitoma-real-estate-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Set up environment variables:
   Create a `.env.local` file and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build

## Project Structure

```
├── components/          # React components
│   ├── BeforeAfterSlider.tsx
│   ├── ChatPanel.tsx
│   └── VideoPlayer.tsx
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
├── types.ts             # TypeScript type definitions
├── constants.ts         # Application constants
└── vite.config.ts       # Vite configuration
```

## Responsive Design

The application is fully responsive and optimized for:
- 📱 **Mobile** - Takes 95% of viewport height
- 📱 **Tablet** - Takes 85% of viewport height  
- 💻 **Desktop** - Takes 80% of viewport height (max 812px)

## License

This project is private and proprietary.

## Demo

The app features a complete workflow demo:
1. Select a property from sample listings
2. Upload listing photos
3. Select photos to enhance
4. Review AI-enhanced results
5. Configure and generate property video
6. Preview the final video

Perfect for showcasing real estate media automation capabilities in a popup or demo environment.
