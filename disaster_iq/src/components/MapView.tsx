import { useState } from 'react';
import { Truck, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function MapView() {
  const { disasters } = useApp();
  const [selectedDisaster, setSelectedDisaster] = useState<string | null>(null);
  const [showLayers, setShowLayers] = useState({
    disasters: true,
    resources: true,
    shelters: true,
    teams: true,
  });

  const [mapType, setMapType] = useState<'satellite' | 'terrain' | 'street'>('satellite');

  const mapImages = {
    satellite: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&q=80',
    terrain: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1920&q=80',
    street: 'https://images.unsplash.com/photo-1519500099198-fd81846b8f03?w=1920&q=80'
  };

  const getDisasterIcon = (type: string) => {
    switch (type) {
      case 'earthquake': return '🌍';
      case 'flood': return '🌊';
      case 'hurricane': return '🌀';
      case 'wildfire': return '🔥';
      case 'tsunami': return '🌊';
      case 'tornado': return '🌪️';
      default: return '⚠️';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500 bg-red-500/20';
      case 'high': return 'border-orange-500 bg-orange-500/20';
      case 'medium': return 'border-yellow-500 bg-yellow-500/20';
      case 'low': return 'border-green-500 bg-green-500/20';
      default: return 'border-slate-500 bg-slate-500/20';
    }
  };

  // Mock shelter locations
  const shelters = [
    { id: 1, name: 'Houston Convention Center', capacity: 5000, current: 2340, lat: 29.75, lng: -95.36 },
    { id: 2, name: 'George R. Brown Center', capacity: 3000, current: 1890, lat: 29.76, lng: -95.35 },
    { id: 3, name: 'NRG Stadium', capacity: 8000, current: 4500, lat: 29.68, lng: -95.41 },
  ];

  // Mock rescue team locations
  const rescueTeams = [
    { id: 1, name: 'Alpha Team', members: 12, status: 'active', location: 'Zone A' },
    { id: 2, name: 'Bravo Team', members: 8, status: 'active', location: 'Zone B' },
    { id: 3, name: 'Charlie Team', members: 10, status: 'en-route', location: 'Zone C' },
    { id: 4, name: 'Delta Team', members: 15, status: 'standby', location: 'Base' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Live Disaster Map</h1>
          <p className="text-slate-400">Real-time visualization of disasters, resources, and response teams</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Area */}
        <div className="lg:col-span-3 bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
          {/* Map Controls */}
          <div className="p-4 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Layers:</span>
              {Object.entries(showLayers).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setShowLayers(prev => ({ ...prev, [key]: !value }))}
                  className={`px-3 py-1 text-xs rounded-full border transition-colors capitalize ${
                    value
                      ? 'bg-red-500/20 border-red-500/30 text-red-400'
                      : 'bg-slate-700 border-slate-600 text-slate-400'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Map Type:</span>
              {(['satellite', 'terrain', 'street'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setMapType(type)}
                  className={`px-3 py-1 text-xs rounded-full border transition-colors capitalize ${
                    mapType === type
                      ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                      : 'bg-slate-700 border-slate-600 text-slate-400'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Live Map with Real Imagery */}
          <div className="relative h-[500px] bg-slate-900">
            {/* Real Map Image - OpenStreetMap / Satellite hybrid style */}
            <div className="absolute inset-0">
              <img 
                src={mapImages[mapType]} 
                alt={`${mapType} Map View`}
                className="w-full h-full object-cover opacity-60 transition-all duration-500"
              />
              {/* Dark overlay for better marker visibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/20 to-slate-900/60" />
            </div>

            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `
                linear-gradient(to right, #60a5fa 1px, transparent 1px),
                linear-gradient(to bottom, #60a5fa 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }} />

            {/* Radar scan effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
                <div className="absolute inset-0 rounded-full border border-red-500/20 animate-ping" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-8 rounded-full border border-red-500/15 animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
                <div className="absolute inset-16 rounded-full border border-red-500/10 animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }} />
              </div>
            </div>

            {/* Map coordinates overlay */}
            <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-700">
              <p className="text-xs text-slate-400 font-mono">LAT: 29.7604° N</p>
              <p className="text-xs text-slate-400 font-mono">LNG: 95.3698° W</p>
            </div>

            {/* Live indicator */}
            <div className="absolute top-2 right-2 flex items-center gap-2 bg-slate-900/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-xs text-red-400 font-semibold">LIVE</span>
            </div>

            {/* Zoom level indicator */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-1 bg-slate-900/80 backdrop-blur-sm rounded-lg border border-slate-700 overflow-hidden">
              <button className="px-3 py-1.5 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors text-lg font-bold">+</button>
              <div className="border-t border-slate-700" />
              <button className="px-3 py-1.5 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors text-lg font-bold">−</button>
            </div>

            {/* Scale bar */}
            <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-16 h-1 bg-white/50 rounded" />
                <span className="text-xs text-slate-400">10 km</span>
              </div>
            </div>

            {/* Disaster markers */}
            {showLayers.disasters && disasters.map((disaster, index) => (
              <button
                key={disaster.id}
                onClick={() => setSelectedDisaster(selectedDisaster === disaster.id ? null : disaster.id)}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                  selectedDisaster === disaster.id ? 'scale-125 z-20' : 'z-10'
                }`}
                style={{
                  left: `${20 + (index * 15)}%`,
                  top: `${30 + (index * 10)}%`,
                }}
              >
                <div className={`relative`}>
                  <div className={`w-12 h-12 rounded-full border-2 ${getSeverityColor(disaster.severity)} flex items-center justify-center text-2xl animate-pulse`}>
                    {getDisasterIcon(disaster.type)}
                  </div>
                  {disaster.status === 'active' && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-slate-900 animate-ping" />
                  )}
                </div>
              </button>
            ))}

            {/* Shelter markers */}
            {showLayers.shelters && shelters.map((shelter, index) => (
              <div
                key={shelter.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${50 + (index * 10)}%`,
                  top: `${50 + (index * 8)}%`,
                }}
              >
                <div className="w-8 h-8 bg-green-500/20 border border-green-500/50 rounded-lg flex items-center justify-center">
                  <Home className="w-4 h-4 text-green-400" />
                </div>
              </div>
            ))}

            {/* Team markers */}
            {showLayers.teams && rescueTeams.slice(0, 3).map((team, index) => (
              <div
                key={team.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${35 + (index * 12)}%`,
                  top: `${40 + (index * 12)}%`,
                }}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  team.status === 'active' ? 'bg-blue-500/20 border border-blue-500/50' :
                  team.status === 'en-route' ? 'bg-yellow-500/20 border border-yellow-500/50' :
                  'bg-slate-500/20 border border-slate-500/50'
                }`}>
                  <Truck className={`w-4 h-4 ${
                    team.status === 'active' ? 'text-blue-400' :
                    team.status === 'en-route' ? 'text-yellow-400' :
                    'text-slate-400'
                  }`} />
                </div>
              </div>
            ))}

            {/* Selected disaster info popup */}
            {selectedDisaster && (
              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 bg-slate-800 border border-slate-700 rounded-xl p-4 z-30">
                {(() => {
                  const disaster = disasters.find(d => d.id === selectedDisaster);
                  if (!disaster) return null;
                  return (
                    <>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{getDisasterIcon(disaster.type)}</span>
                        <div>
                          <h3 className="font-semibold text-white capitalize">{disaster.type}</h3>
                          <p className="text-xs text-slate-400">{disaster.location}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-300 mb-3">{disaster.description}</p>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="bg-slate-700/50 rounded p-2">
                          <p className="text-slate-400">Severity</p>
                          <p className="text-white capitalize">{disaster.severity}</p>
                        </div>
                        <div className="bg-slate-700/50 rounded p-2">
                          <p className="text-slate-400">Probability</p>
                          <p className="text-white">{disaster.probability}%</p>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="p-4 border-t border-slate-700 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-3 h-3 bg-red-500 rounded-full" /> Critical
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-3 h-3 bg-orange-500 rounded-full" /> High
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-3 h-3 bg-yellow-500 rounded-full" /> Medium
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-3 h-3 bg-green-500 rounded-full" /> Shelter
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-3 h-3 bg-blue-500 rounded-full" /> Rescue Team
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Shelters */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Home className="w-4 h-4 text-green-400" /> Emergency Shelters
            </h3>
            <div className="space-y-3">
              {shelters.map(shelter => (
                <div key={shelter.id} className="p-3 bg-slate-700/50 rounded-lg">
                  <p className="text-sm font-medium text-white">{shelter.name}</p>
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Capacity</span>
                      <span>{shelter.current}/{shelter.capacity}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-600 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          shelter.current / shelter.capacity > 0.8 ? 'bg-red-500' :
                          shelter.current / shelter.capacity > 0.5 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${(shelter.current / shelter.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rescue Teams */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Truck className="w-4 h-4 text-blue-400" /> Rescue Teams
            </h3>
            <div className="space-y-2">
              {rescueTeams.map(team => (
                <div key={team.id} className="flex items-center justify-between p-2 bg-slate-700/50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-white">{team.name}</p>
                    <p className="text-xs text-slate-400">{team.members} members • {team.location}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    team.status === 'active' ? 'bg-green-500/20 text-green-400' :
                    team.status === 'en-route' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-slate-500/20 text-slate-400'
                  }`}>
                    {team.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
