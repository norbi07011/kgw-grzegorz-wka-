import React from 'react';
import { StorageLocation } from '../types';

interface StorageMapProps {
  locations: StorageLocation[];
  selectedLocation?: string;
  onLocationSelect?: (locationId: string) => void;
}

const StorageMap: React.FC<StorageMapProps> = ({ 
  locations, 
  selectedLocation, 
  onLocationSelect 
}) => {
  // Symulacja mapy - w rzeczywistej aplikacji można użyć Google Maps API lub Leaflet
  return (
    <div className="bg-white rounded-2xl shadow-xl border-4 border-blue-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6">
        <h3 className="text-2xl font-bold mb-2">🗺️ Mapa Punktów Zbiórek</h3>
        <p className="opacity-90">Znajdź najbliższy punkt, gdzie możesz przekazać dary</p>
      </div>
      
      {/* Symulacja mapy */}
      <div className="relative bg-gradient-to-br from-green-100 to-blue-100 h-80 p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-green-200/30 to-blue-200/30"></div>
        
        {/* Tło mapy */}
        <div className="relative h-full rounded-xl overflow-hidden border-2 border-white shadow-inner">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-sky-100"></div>
          
          {/* Drogi */}
          <div className="absolute top-1/3 left-0 right-0 h-2 bg-gray-300 opacity-60"></div>
          <div className="absolute top-0 bottom-0 left-1/2 w-2 bg-gray-300 opacity-60"></div>
          <div className="absolute top-2/3 left-1/4 right-1/4 h-1 bg-gray-300 opacity-40"></div>
          
          {/* Punkty magazynów */}
          {locations.map((location, index) => (
            <div
              key={location.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
                selectedLocation === location.id ? 'scale-125' : 'hover:scale-110'
              }`}
              style={{
                left: `${30 + index * 20}%`,
                top: `${25 + index * 25}%`
              }}
              onClick={() => onLocationSelect?.(location.id)}
            >
              <div className="relative">
                <div className={`w-8 h-8 rounded-full shadow-lg border-4 border-white flex items-center justify-center text-white font-bold text-sm ${
                  selectedLocation === location.id 
                    ? 'bg-red-500 animate-pulse' 
                    : location.availableSpace > 70 
                      ? 'bg-green-500' 
                      : location.availableSpace > 40 
                        ? 'bg-yellow-500' 
                        : 'bg-red-500'
                }`}>
                  📍
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="font-semibold">{location.name}</div>
                  <div className="text-xs opacity-75">{location.availableSpace}% wolne</div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black/80 rotate-45"></div>
                </div>
                
                {/* Pulsujące kółko dla wybranej lokalizacji */}
                {selectedLocation === location.id && (
                  <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping"></div>
                )}
              </div>
            </div>
          ))}
          
          {/* Legenda */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <h4 className="font-semibold text-slate-800 mb-2 text-sm">Status dostępności:</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span className="text-slate-600">Dużo miejsca (70%+)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                <span className="text-slate-600">Średnio miejsca (40-70%)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                <span className="text-slate-600">Mało miejsca (&lt;40%)</span>
              </div>
            </div>
          </div>
          
          {/* Kompas */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
            <div className="w-8 h-8 flex items-center justify-center">
              <div className="text-red-500 font-bold text-sm">N</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Lista lokalizacji */}
      <div className="p-6">
        <h4 className="font-bold text-slate-800 mb-4">Dostępne punkty:</h4>
        <div className="grid gap-3">
          {locations.map((location) => (
            <div
              key={location.id}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                selectedLocation === location.id
                  ? 'border-red-300 bg-red-50'
                  : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:bg-blue-50'
              }`}
              onClick={() => onLocationSelect?.(location.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h5 className="font-semibold text-slate-800">{location.name}</h5>
                  <p className="text-sm text-slate-600">{location.address}</p>
                  <p className="text-xs text-slate-500">{location.openingHours}</p>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${
                    location.availableSpace > 70 ? 'text-green-600' :
                    location.availableSpace > 40 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {location.availableSpace}%
                  </div>
                  <div className="text-xs text-slate-500">wolne</div>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="mt-3 w-full bg-slate-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    location.availableSpace > 70 ? 'bg-green-500' :
                    location.availableSpace > 40 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${location.availableSpace}%` }}
                ></div>
              </div>
              
              {/* Icons */}
              <div className="flex gap-2 mt-2">
                {location.isAccessible && (
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                    ♿ Dostępny
                  </span>
                )}
                {location.hasColdStorage && (
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">
                    ❄️ Chłodnia
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Kontakt */}
      <div className="bg-gradient-to-r from-slate-100 to-blue-100 p-6 border-t border-slate-200">
        <div className="text-center">
          <h4 className="font-semibold text-slate-800 mb-2">Potrzebujesz pomocy?</h4>
          <p className="text-sm text-slate-600 mb-4">
            Skontaktuj się z nami, jeśli masz pytania dotyczące przekazania darów
          </p>
          <div className="flex justify-center gap-4">
            <a 
              href="tel:+48123456789" 
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
            >
              📞 Zadzwoń
            </a>
            <a 
              href="mailto:charity@kgw-grzegorzowka.pl" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
            >
              ✉️ Napisz
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorageMap;