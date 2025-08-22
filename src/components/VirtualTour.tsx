import { useEffect, useRef, useState } from 'react';
import { TourButton } from './ui/tour-button';
import { Card, CardContent } from './ui/card';
import { ChevronLeft, ChevronRight, Home, BookOpen, Users, TreePine } from 'lucide-react';

// Import 360 images
import libraryImage from '@/assets/library-360.jpg';
import entranceImage from '@/assets/entrance-360.jpg';
import lectureHallImage from '@/assets/lecture-hall-360.jpg';
import courtyardImage from '@/assets/courtyard-360.jpg';

interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const locations: Location[] = [
  {
    id: 'entrance',
    name: 'Main Entrance',
    description: 'Welcome to KPGU - your journey begins here',
    image: entranceImage,
    icon: <Home className="w-5 h-5" />
  },
  {
    id: 'library',
    name: 'Library',
    description: 'State-of-the-art learning resources and study spaces',
    image: libraryImage,
    icon: <BookOpen className="w-5 h-5" />
  },
  {
    id: 'lecture-hall',
    name: 'Lecture Hall',
    description: 'Modern classrooms equipped with latest technology',
    image: lectureHallImage,
    icon: <Users className="w-5 h-5" />
  },
  {
    id: 'courtyard',
    name: 'Campus Courtyard',
    description: 'Beautiful outdoor spaces for relaxation and study',
    image: courtyardImage,
    icon: <TreePine className="w-5 h-5" />
  }
];

export const VirtualTour = () => {
  const [currentLocationIndex, setCurrentLocationIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const aframeSceneRef = useRef<HTMLDivElement>(null);

  const currentLocation = locations[currentLocationIndex];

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

    aframeSceneRef.current.innerHTML = `
      <a-scene embedded style="height: 100%; width: 100%;">
        <a-sky id="panorama" src="${currentLocation.image}" rotation="0 -130 0"></a-sky>
        <a-camera 
          look-controls="enabledPointerLock: true" 
          wasd-controls="enabled: false"
          cursor="rayOrigin: mouse">
        </a-camera>
      </a-scene>
    `;
  };

  const updateScene = () => {
    const panorama = document.getElementById('panorama');
    if (panorama) {
      panorama.setAttribute('src', currentLocation.image);
    }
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
                    "The heart of campus life, our beautiful courtyard provides a peaceful environment for studying outdoors, socializing with friends, and enjoying campus events. Surrounded by academic buildings and featuring sustainable landscaping."
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};