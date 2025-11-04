import { useEffect, useRef, useState } from 'react';
import { TourButton } from './ui/tour-button';
import { Card, CardContent } from './ui/card';
import { ChevronLeft, ChevronRight, Home, BookOpen, Users, TreePine, Map } from 'lucide-react';
import MapComponent from './MapComponent';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

// Import 360 images
import libraryImage from '@/assets/library-360.jpg';
import entranceImage from '@/assets/entrance-360.jpg';
// Using images from public directory with absolute URLs
// Make sure to use the full URL to avoid path resolution issues
const lectureHallImage = window.location.origin + '/Class.jpg';
const courtyardImage = window.location.origin + '/Ground.jpg';

interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  coords: [number, number]; // [latitude, longitude]
}

const locations: Location[] = [
  {
    id: 'entrance',
    name: 'Main Entrance',
    description: 'Welcome to KPGU - your journey begins here',
    image: entranceImage,
    icon: <Home className="w-5 h-5" />,
    coords: [22.187908, 73.187683]
  },
  {
    id: 'library',
    name: 'Library',
    description: 'State-of-the-art learning resources and study spaces',
    image: libraryImage,
    icon: <BookOpen className="w-5 h-5" />,
    coords: [22.188391, 73.187648]
  },
  {
    id: 'lecture-hall',
    name: 'Lecture Hall',
    description: 'Modern classrooms equipped with latest technology',
    image: lectureHallImage,
    icon: <Users className="w-5 h-5" />,
    coords: [22.188429, 73.187308]
  },
  {
    id: 'courtyard',
    name: 'Campus Courtyard',
    description: 'Beautiful outdoor spaces for relaxation and study',
    image: courtyardImage,
    icon: <TreePine className="w-5 h-5" />,
    coords: [22.187610, 73.186787]
  }
];

export const VirtualTour = () => {
  const [currentLocationIndex, setCurrentLocationIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [fromId, setFromId] = useState<string>(locations[0].id);
  const [toId, setToId] = useState<string>(locations[1].id);
  const aframeSceneRef = useRef<HTMLDivElement>(null);

  const currentLocation = locations[currentLocationIndex];
  const fromLocation = locations.find(loc => loc.id === fromId) || null;
  const toLocation = locations.find(loc => loc.id === toId) || null;

  useEffect(() => {
    // Load A-Frame dynamically
    const script = document.createElement('script');
    script.src = 'https://aframe.io/releases/1.4.0/aframe.min.js';
    script.onload = () => {
      setIsLoading(false);
      initializeScene();
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (!isLoading && aframeSceneRef.current) {
      updateScene();
    }
  }, [currentLocationIndex, isLoading]);

  const initializeScene = () => {
    if (!aframeSceneRef.current) return;

    // Log the image URL for debugging
    console.log('Loading 360 image:', currentLocation.image);
    
    // Set different rotation values based on the location
    let rotation = "0 -130 0";
    if (currentLocation.id === 'lecture-hall' || currentLocation.id === 'courtyard') {
      rotation = "0 0 0"; // Different rotation for public directory images
    }

    // Clear previous content
    aframeSceneRef.current.innerHTML = '';
    
    // Create scene element
    const scene = document.createElement('a-scene');
    scene.setAttribute('embedded', '');
    scene.setAttribute('style', 'height: 100%; width: 100%;');
    
    // Create assets container
    const assets = document.createElement('a-assets');
    
    // Create panorama image
    const img = document.createElement('img');
    img.id = 'panorama-img';
    img.setAttribute('src', currentLocation.image);
    img.setAttribute('crossorigin', 'anonymous');
    
    // Add error and load event listeners
    img.onerror = () => {
      console.error('Failed to load 360 image:', currentLocation.image);
    };
    
    img.onload = () => {
      console.log('Successfully loaded 360 image:', currentLocation.image);
    };
    
    // Create sky element
    const sky = document.createElement('a-sky');
    sky.id = 'panorama';
    sky.setAttribute('src', '#panorama-img');
    sky.setAttribute('rotation', rotation);
    sky.setAttribute('color', '#FFFFFF');
    
    // Create camera
    const camera = document.createElement('a-camera');
    camera.setAttribute('position', '0 0 0');
    camera.setAttribute('look-controls', 'reverseMouseDrag: false');
    camera.setAttribute('wasd-controls', 'enabled: false');
    camera.setAttribute('cursor', 'rayOrigin: mouse');
    
    // Assemble the scene
    assets.appendChild(img);
    scene.appendChild(assets);
    scene.appendChild(sky);
    scene.appendChild(camera);
    
    // Add to DOM
    aframeSceneRef.current.appendChild(scene);
  };

  const updateScene = () => {
    console.log('Updating scene with image:', currentLocation.image);
    
    // For location changes, it's more reliable to reinitialize the scene
    // This ensures proper loading of new panorama images
    initializeScene();
  };

  const goToLocation = (index: number) => {
    setCurrentLocationIndex(index);
  };

  const nextLocation = () => {
    setCurrentLocationIndex((prev) => (prev + 1) % locations.length);
  };

  const prevLocation = () => {
    setCurrentLocationIndex((prev) => (prev - 1 + locations.length) % locations.length);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-hero">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Loading Virtual Tour...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-hero text-white py-6 shadow-elegant">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center">KPGU Virtual Campus Tour</h1>
          <p className="text-center mt-2 text-blue-100">Explore our beautiful campus from anywhere</p>
        </div>
      </header>

      {/* Main Tour Interface */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Location Navigation */}
          <div className="lg:col-span-1">
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-university-blue">Tour Locations</h3>
                <div className="space-y-2">
                  {locations.map((location, index) => (
                    <TourButton
                      key={location.id}
                      variant={index === currentLocationIndex ? "default" : "location"}
                      className="w-full justify-start gap-3"
                      onClick={() => goToLocation(index)}
                    >
                      {location.icon}
                      <span className="text-left">
                        <div className="font-medium">{location.name}</div>
                      </span>
                    </TourButton>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 360 Viewer */}
          <div className="lg:col-span-3">
            <Card className="shadow-card overflow-hidden">
              <CardContent className="p-0">
                {/* Current Location Info */}
                <div className="bg-gradient-card p-4 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-university-blue">{currentLocation.icon}</div>
                      <div>
                        <h2 className="text-xl font-semibold text-university-blue">{currentLocation.name}</h2>
                        <p className="text-university-gray text-sm">{currentLocation.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <TourButton
                        variant="ghost"
                        size="icon"
                        onClick={prevLocation}
                        className="hover:bg-university-blue hover:text-white"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </TourButton>
                      <TourButton
                        variant="ghost"
                        size="icon"
                        onClick={nextLocation}
                        className="hover:bg-university-blue hover:text-white"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </TourButton>
                    </div>
                  </div>
                </div>

                {/* 360 Viewer */}
                <div className="relative h-96 lg:h-[500px] bg-gray-100">
                  <div 
                    ref={aframeSceneRef} 
                    className="w-full h-full"
                    style={{ minHeight: '400px' }}
                  />
                  
                  {/* Controls Overlay */}
                  <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-2 rounded-lg text-sm">
                    <p>🖱️ Click and drag to look around • 📱 Touch and drag on mobile</p>
                  </div>
                  
                  {/* Location Counter */}
                  <div className="absolute bottom-4 right-4 bg-university-blue text-white px-3 py-2 rounded-lg text-sm font-medium">
                    {currentLocationIndex + 1} / {locations.length}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location Description */}
            <Card className="mt-6 shadow-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3 text-university-blue">About This Location</h3>
                <p className="text-university-gray leading-relaxed">
                  {currentLocation.name === 'Main Entrance' && 
                    "The grand entrance to KPGU welcomes students, faculty, and visitors with its modern architecture and spacious lobby. Here you'll find information desks, student services, and the beginning of your campus journey."
                  }
                  {currentLocation.name === 'Library' && 
                    "Our state-of-the-art library features extensive digital and physical collections, quiet study areas, collaborative spaces, and access to research databases. Open 24/7 during exam periods to support student success."
                  }
                  {currentLocation.name === 'Lecture Hall' && 
                    "Modern lecture halls equipped with advanced audio-visual technology, comfortable seating, and excellent acoustics. These spaces host everything from large introductory courses to special guest lectures and academic conferences."
                  }
                  {currentLocation.name === 'Campus Courtyard' && 
                    "The beautiful courtyard provides a peaceful outdoor space for students to relax, study, or socialize between classes. Surrounded by greenery and modern architecture, it's the heart of campus life."
                  }
                </p>
              </CardContent>
            </Card>

            {/* Campus Map and Routing */}
            <Card className="mt-6 shadow-card">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-3 text-university-blue">Campus Map & Directions</h3>
                
                {/* Routing Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4" style={{ position: 'relative', zIndex: 50 }}>
                  <div style={{ position: 'relative', zIndex: 50 }}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                    <Select value={fromId} onValueChange={setFromId}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select starting location" />
                      </SelectTrigger>
                      <SelectContent className="z-[999]">
                        {locations.map(loc => (
                          <SelectItem key={`from-${loc.id}`} value={loc.id}>
                            {loc.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div style={{ position: 'relative', zIndex: 50 }}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                    <Select value={toId} onValueChange={setToId}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select destination" />
                      </SelectTrigger>
                      <SelectContent className="z-[999]">
                        {locations.map(loc => (
                          <SelectItem key={`to-${loc.id}`} value={loc.id}>
                            {loc.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                {/* Map Component */}
                <MapComponent 
                  locations={locations}
                  currentLocation={currentLocation}
                  fromLocation={fromLocation}
                  toLocation={toLocation}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};