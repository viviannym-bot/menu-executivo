import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Clock, Star, X } from 'lucide-react';
import { Establishment, EstablishmentType } from '../../types';
import { establishments } from '../../data/establishments';

// Fix Leaflet default icon issue with bundlers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const typeColors: Record<EstablishmentType, string> = {
  restaurante: '#E76F51',
  mercado: '#2D6A4F',
  cafeteria: '#F4A261',
  'food-service': '#9b59b6',
  adega: '#8e44ad',
};

const typeLabels: Record<EstablishmentType, string> = {
  restaurante: 'Restaurante',
  mercado: 'Mercado',
  cafeteria: 'Cafeteria',
  'food-service': 'Food Service',
  adega: 'Adega',
};

function createIcon(type: EstablishmentType) {
  return L.divIcon({
    html: `<div style="background:${typeColors[type]};width:28px;height:28px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
      <svg width="14" height="14" fill="white" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
    </div>`,
    className: '',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });
}

const ALL_TYPES: EstablishmentType[] = ['restaurante', 'mercado', 'cafeteria', 'food-service', 'adega'];

export default function EstablishmentMap() {
  const [activeFilter, setActiveFilter] = useState<EstablishmentType | 'all'>('all');
  const [selected, setSelected] = useState<Establishment | null>(null);

  const filtered = activeFilter === 'all'
    ? establishments
    : establishments.filter((e) => e.type === activeFilter);

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
            activeFilter === 'all' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Todos ({establishments.length})
        </button>
        {ALL_TYPES.map((type) => {
          const count = establishments.filter((e) => e.type === type).length;
          return (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeFilter === type ? 'text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={activeFilter === type ? { backgroundColor: typeColors[type] } : {}}
            >
              {typeLabels[type]} ({count})
            </button>
          );
        })}
      </div>

      <div className="flex flex-col lg:flex-row gap-4" style={{ height: '520px' }}>
        {/* Map */}
        <div className="flex-1 rounded-xl overflow-hidden border border-gray-200">
          <MapContainer
            center={[-23.56, -46.66]}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filtered.map((est) => (
              <Marker
                key={est.id}
                position={[est.lat, est.lng]}
                icon={createIcon(est.type)}
                eventHandlers={{ click: () => setSelected(est) }}
              >
                <Popup>
                  <div className="text-sm font-bold">{est.name}</div>
                  <div className="text-xs text-gray-500">{typeLabels[est.type]}</div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Sidebar list */}
        <div className="lg:w-72 overflow-y-auto space-y-2 pr-1">
          {filtered.map((est) => (
            <button
              key={est.id}
              onClick={() => setSelected(est)}
              className={`w-full text-left bg-white border rounded-xl p-3 hover:shadow-md transition-shadow ${
                selected?.id === est.id ? 'border-verde-400 ring-1 ring-verde-400' : 'border-gray-100'
              }`}
            >
              <div className="flex items-start gap-2">
                <div
                  className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                  style={{ backgroundColor: typeColors[est.type] }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 leading-tight">{est.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{typeLabels[est.type]} — {est.neighborhood}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={11} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-medium text-gray-700">{est.rating}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-[1000] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48">
              <img src={selected.imageUrl} alt={selected.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/70 transition-colors"
              >
                <X size={16} />
              </button>
              <div
                className="absolute bottom-3 left-3 text-white text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ backgroundColor: typeColors[selected.type] }}
              >
                {typeLabels[selected.type]}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-gray-900">{selected.name}</h3>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold text-gray-700">{selected.rating}</span>
                </div>
              </div>
              <p className="text-sm text-verde-600 font-medium mt-0.5">{selected.specialty}</p>
              <div className="mt-3 space-y-2 text-sm text-gray-600">
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <span>{selected.address}, {selected.neighborhood} — {selected.city}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <span>{selected.hours}</span>
                </div>
                {selected.phone && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-xs">Tel:</span>
                    <a href={`tel:${selected.phone}`} className="text-verde-500 hover:underline">{selected.phone}</a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
