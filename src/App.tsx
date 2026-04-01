import React, { useEffect, useRef, useState, useCallback } from 'react';
import maplibregl, { Map, Marker, Popup } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import deleteIcon from '../src/assets/delete.png';

type Pin = { lng: number; lat: number };
const LOCAL_STORAGE_KEY = 'savedPins';

const App: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<Map | null>(null);
  const markersRef = useRef<Marker[]>([]);

  const [pins, setPins] = useState<Pin[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedPin, setSelectedPin] = useState<Pin | null>(null);

  // Persist pins
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(pins));
  }, [pins]);

  // Helper to add a marker - defined before the init effect
  const addMarkerToMap = useCallback((pin: Pin, map: Map) => {
    const marker = new Marker({ color: 'red' })
      .setLngLat([pin.lng, pin.lat])
      .addTo(map);

    const popup = new Popup({ offset: 25, closeButton: false, closeOnClick: false })
      .setText(`Lat: ${pin.lat.toFixed(5)}, Lng: ${pin.lng.toFixed(5)}`);

    const el = marker.getElement();
    el.addEventListener('mouseenter', () => popup.addTo(map).setLngLat([pin.lng, pin.lat]));
    el.addEventListener('mouseleave', () => popup.remove());
    el.addEventListener('click', () => setSelectedPin(pin));

    markersRef.current.push(marker);
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

const map = new maplibregl.Map({
  container: mapContainer.current,
  style: {
    version: 8,
    sources: {
      'osm-tiles': {
        type: 'raster',
        tiles: [
          'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
          'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png'
        ],
        tileSize: 256,
        attribution: '© OpenStreetMap contributors',
      },
    },
    layers: [
      {
        id: 'osm-tiles-layer',
        type: 'raster',
        source: 'osm-tiles',
        minzoom: 0,
        maxzoom: 19,
      },
    ],
  },
  center: [125.6, 10.5],
  zoom: 5,
});
    map.addControl(new maplibregl.NavigationControl(), 'top-right');
    mapInstance.current = map;

    // Click to add pin
    map.on('click', (e) => {
      const newPin = { lng: e.lngLat.lng, lat: e.lngLat.lat };
      addMarkerToMap(newPin, map); // Pass map directly to avoid ref timing issues
      setPins((prev) => [...prev, newPin]);
    });

    // Add existing pins only once the map is loaded
    map.on('load', () => {
      pins.forEach((pin) => addMarkerToMap(pin, map));
    });

    return () => {
      // Clear markers on cleanup
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapInstance.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  const handleDelete = useCallback((index: number) => {
    const markerToRemove = markersRef.current[index];
    if (markerToRemove) {
      markerToRemove.remove();
      markersRef.current.splice(index, 1);
    }
    setPins((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      if (selectedPin && prev[index] === selectedPin) setSelectedPin(null);
      return updated;
    });
  }, [selectedPin]);

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Sidebar UI */}
      <div
        style={{
          width: '320px',
          backgroundColor: 'white',
          padding: '20px',
          position: 'absolute',
          top: '20px',
          left: '20px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          zIndex: 10, // Ensure it's above the map
          maxHeight: '80vh',
          overflowY: 'auto',
        }}
      >
        <h3 style={{ margin: '0 0 10px 0' }}>Pin List</h3>
        <hr style={{ marginBottom: '15px' }} />
        {pins.length === 0 ? (
          <p style={{ color: '#666' }}>Click the map to drop a pin.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {pins.map((pin, index) => (
              <div
                key={`${pin.lat}-${pin.lng}-${index}`}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold mr-3">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-bold">Coordinates</div>
                    <div className="text-sm">
                      {pin.lat.toFixed(3)}, {pin.lng.toFixed(3)}
                    </div>
                  </div>
                </div>
                <button 
                   onClick={() => handleDelete(index)}
                   className="hover:bg-red-50 p-2 rounded-full transition-colors"
                >
                  <img src={deleteIcon} alt="Delete" style={{ width: '18px' }} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* The Map */}
      <div
        ref={mapContainer}
        style={{ 
          flex: 1,      // Takes up remaining space in flex container
          height: '100%', 
          width: '100%' 
        }}
      />
    </div>
  );
};

export default App;