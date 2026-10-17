import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, ExternalLink, Navigation, Compass, Layers } from 'lucide-react';

export default function OpenStreetMapWidget({
  latitude,
  longitude,
  destinationName = 'Destination',
  locationName = 'Global Resort & Spa',
  zoom = 13,
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  const lat = Number(latitude) || 4.1755;
  const lon = Number(longitude) || 73.5093;

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Clean up prior map instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize Leaflet map
    const map = L.map(mapContainerRef.current, {
      center: [lat, lon],
      zoom: zoom,
      scrollWheelZoom: false, // Prevent page scroll entrapment
      zoomControl: true,
    });

    mapInstanceRef.current = map;

    // Standard OpenStreetMap Tile Layer (compliant with OSM Tile Usage Policy)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Custom Luxury Amber Gold Marker
    const customIcon = L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; width: 44px; height: 44px; background: rgba(245, 158, 11, 0.3); border-radius: 50%; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="position: relative; width: 34px; height: 34px; background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(217, 119, 6, 0.45); border: 2.5px solid #FFFFFF;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
      popupAnchor: [0, -22],
    });

    const marker = L.marker([lat, lon], { icon: customIcon }).addTo(map);

    // Popup content
    const popupContent = `
      <div style="font-family: 'Poppins', sans-serif; padding: 6px 4px; min-width: 180px;">
        <span style="display: inline-block; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #D97706; margin-bottom: 2px;">
          TRAVEL100 VIP Destination
        </span>
        <h4 style="font-size: 14px; font-weight: 700; color: #1C1917; margin: 0 0 4px 0;">
          ${destinationName}
        </h4>
        <p style="font-size: 11px; color: #78716C; margin: 0 0 8px 0;">
          ${locationName}
        </p>
        <div style="font-size: 10px; color: #0284C7; font-weight: 600; background: #F0F9FF; padding: 4px 8px; border-radius: 6px;">
          Coordinates: ${lat.toFixed(4)}° N, ${lon.toFixed(4)}° E
        </div>
      </div>
    `;

    marker.bindPopup(popupContent);

    // Invalidate size after layout settles
    setTimeout(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    }, 250);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lon, destinationName, locationName, zoom]);

  const osmDirectUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=13/${lat}/${lon}`;

  return (
    <div className="bg-white border border-amber-900/15 rounded-2xl overflow-hidden shadow-sm">
      {/* Map Control Bar */}
      <div className="bg-gradient-to-r from-stone-50 via-amber-50/40 to-stone-50 border-b border-stone-200/80 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-700">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-serif font-bold text-stone-900 text-base">
                Interactive OpenStreetMap Cartography
              </h4>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                Open Data 100% Free
              </span>
            </div>
            <p className="text-xs text-stone-500">
              Pins verified at Lat: {lat.toFixed(4)}° | Lon: {lon.toFixed(4)}° • {destinationName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={osmDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-white border border-stone-200 hover:border-amber-500 text-stone-700 hover:text-amber-800 transition-colors shadow-2xs"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
            <span>Open in OpenStreetMap</span>
          </a>
        </div>
      </div>

      {/* Map Container */}
      <div
        ref={mapContainerRef}
        className="w-full h-[400px] z-0 relative"
        style={{ minHeight: '400px' }}
      />

      {/* Map Footer Attribution & Info */}
      <div className="bg-stone-50/90 border-t border-stone-200/70 px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-amber-600" />
          <span>Tiles © OpenStreetMap contributors • Zero commercial API dependency</span>
        </div>
        <div className="flex items-center gap-1.5 text-stone-400">
          <Navigation className="w-3 h-3 text-stone-400" />
          <span>Interactive zoom & panning active</span>
        </div>
      </div>
    </div>
  );
}
