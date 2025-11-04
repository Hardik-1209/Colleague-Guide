import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Add type declaration for Leaflet Routing Machine
declare module 'leaflet' {
  namespace Routing {
    function control(options: any): any;
  }
}

// Import Leaflet Routing Machine after type declaration
import 'leaflet-routing-machine';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';

// Fix for default marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Routing Machine component
const RoutingMachine = ({ fromLocation, toLocation }: { fromLocation: any, toLocation: any }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !fromLocation || !toLocation) return;

    // Clear previous routing control if any
    map.eachLayer((layer) => {
      if (layer instanceof L.Polyline) {
        map.removeLayer(layer);
      }
    });

    // Create routing control
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(fromLocation.coords[0], fromLocation.coords[1]),
        L.latLng(toLocation.coords[0], toLocation.coords[1])
      ],
      routeWhileDragging: false,
      showAlternatives: false,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [
          { color: '#6366F1', opacity: 0.8, weight: 5 }
        ],
        extendToWaypoints: true,
        missingRouteTolerance: 0
      },
      createMarker: function() { return null; } // Don't create markers, we already have them
    }).addTo(map);

    // Hide the routing control UI but keep the route
    const container = routingControl.getContainer();
    if (container) {
      container.style.display = 'none';
    }

    return () => {
      map.removeControl(routingControl);
    };
  }, [map, fromLocation, toLocation]);

  return null;
};

interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  coords: [number, number]; // [latitude, longitude]
}

interface MapComponentProps {
  locations: Location[];
  currentLocation: Location;
  fromLocation?: Location;
  toLocation?: Location;
}

const MapComponent: React.FC<MapComponentProps> = ({ 
  locations, 
  currentLocation, 
  fromLocation, 
  toLocation 
}) => {
  return (
    <div className="h-[400px] w-full rounded-md overflow-hidden border border-gray-200" style={{ position: 'relative', zIndex: 1 }}>
      <MapContainer 
        center={currentLocation.coords} 
        zoom={16} 
        style={{ height: '100%', width: '100%', zIndex: 1 }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* Markers for all locations */}
        {locations.map(location => (
          <Marker 
            key={location.id}
            position={location.coords}
          >
            <Popup>
              <div className="text-sm">
                <strong>{location.name}</strong>
                <p>{location.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
        
        {/* Routing between locations */}
        {fromLocation && toLocation && (
          <RoutingMachine
            fromLocation={fromLocation}
            toLocation={toLocation}
          />
        )}
      </MapContainer>
    </div>
  );
};

export default MapComponent;