# KPGU Virtual Campus Tour

An immersive virtual campus tour application for KPGU (Karnavati Premchandbhai Gandhi University) featuring interactive 360-degree panoramic views and an interactive map system.

## 🌟 Features

- **360-Degree Virtual Tours**: Explore campus locations through immersive panoramic images
- **Interactive Map**: Navigate between locations using an integrated map component with routing
- **Multiple Locations**: Visit key campus areas including:
  - Main Entrance
  - Library
  - Lecture Hall
  - Courtyard
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components for a beautiful, responsive interface
- **VR Ready**: Utilizes A-Frame for potential VR experiences

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Virtual Reality**: A-Frame
- **Maps**: Leaflet & React Leaflet
- **Routing**: React Router DOM
- **State Management**: TanStack Query (React Query)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher)
- **npm** or **bun** (package manager)

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Hardik-1209/Colleague-Guide.git
   cd Colleague-Guide
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or if using bun:
   ```bash
   bun install
   ```

### Running the Development Server

Start the development server:

```bash
npm run dev
```

or with bun:

```bash
bun run dev
```

The application will be available at `http://localhost:8080`

### Building for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
kpgu-campus-panorama/
├── public/                 # Static assets (images, etc.)
│   ├── Class.jpg          # Lecture hall 360 image
│   └── Ground.jpg         # Courtyard 360 image
├── src/
│   ├── assets/            # Source assets
│   │   ├── courtyard-360.jpg
│   │   ├── entrance-360.jpg
│   │   ├── lecture-hall-360.jpg
│   │   └── library-360.jpg
│   ├── components/        # React components
│   │   ├── VirtualTour.tsx    # Main virtual tour component
│   │   ├── MapComponent.tsx   # Interactive map component
│   │   └── ui/            # shadcn/ui components
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Page components
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
└── tailwind.config.ts     # Tailwind CSS configuration
```

## 🎮 Usage

1. **Navigate Locations**: Use the location selector or map to switch between different campus areas
2. **Explore Panoramas**: Click and drag to rotate the 360-degree view, or use navigation buttons
3. **Use Map**: Click on map markers to view location details and navigate between points
4. **Fullscreen Mode**: Click the fullscreen button for an immersive experience

## 🔧 Configuration

### Adding New Locations

To add new campus locations, edit `src/components/VirtualTour.tsx` and add entries to the `locations` array:

```typescript
{
  id: 'location-id',
  name: 'Location Name',
  description: 'Location description',
  image: locationImage, // Path to 360-degree image
  icon: <IconComponent />,
  coords: [latitude, longitude] // For map positioning
}
```

### Changing Port

The development server runs on port 8080 by default. To change it, edit `vite.config.ts`:

```typescript
server: {
  host: "::",
  port: 8080, // Change this to your desired port
}
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is private and proprietary to KPGU.

## 👥 Authors

- KPGU Development Team

## 🙏 Acknowledgments

- A-Frame for VR capabilities
- Leaflet for map functionality
- shadcn/ui for beautiful UI components
