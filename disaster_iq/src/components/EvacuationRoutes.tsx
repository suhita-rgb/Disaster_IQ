import { useState } from 'react';
import {
  Route,
  Navigation,
  AlertTriangle,
  Clock,
  Users,
  MapPin,
  Shield,
  RefreshCw,
  ChevronRight,
  XCircle,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface EvacuationRoute {
  id: string;
  name: string;
  type: 'primary' | 'alternative' | 'emergency';
  origin: string;
  destination: string;
  distance: string;
  duration: string;
  safetyScore: number;
  traffic: 'low' | 'medium' | 'high' | 'severe';
  hazards: string[];
  waypoints: string[];
  capacity: number;
  currentLoad: number;
}

interface Shelter {
  id: string;
  name: string;
  distance: string;
  capacity: number;
  occupancy: number;
  status: 'open' | 'near_capacity' | 'full';
}

export function EvacuationRoutes() {
  useLanguage(); // For future translations
  const [selectedRoute, setSelectedRoute] = useState<string | null>('route-1');
  const [isCalculating, setIsCalculating] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const routes: EvacuationRoute[] = [
    {
      id: 'route-1',
      name: 'Primary Route A',
      type: 'primary',
      origin: 'Downtown District',
      destination: 'Highland Safe Zone',
      distance: '12.4 km',
      duration: '18 min',
      safetyScore: 94,
      traffic: 'low',
      hazards: [],
      waypoints: ['Main St', 'Highway 101', 'Exit 24', 'Highland Blvd'],
      capacity: 2000,
      currentLoad: 856,
    },
    {
      id: 'route-2',
      name: 'Alternative Route B',
      type: 'alternative',
      origin: 'Downtown District',
      destination: 'Valley Shelter',
      distance: '15.8 km',
      duration: '24 min',
      safetyScore: 87,
      traffic: 'medium',
      hazards: ['Road construction at mile 8'],
      waypoints: ['Oak Ave', 'Route 45', 'Bridge Junction', 'Valley Road'],
      capacity: 1500,
      currentLoad: 423,
    },
    {
      id: 'route-3',
      name: 'Emergency Route C',
      type: 'emergency',
      origin: 'Downtown District',
      destination: 'Mountain Emergency Center',
      distance: '22.1 km',
      duration: '35 min',
      safetyScore: 78,
      traffic: 'high',
      hazards: ['Flooding reported', 'Debris on road'],
      waypoints: ['Center St', 'Industrial Pkwy', 'Mountain Pass', 'Emergency Rd'],
      capacity: 800,
      currentLoad: 612,
    },
  ];

  const shelters: Shelter[] = [
    { id: 's1', name: 'Highland Safe Zone', distance: '12.4 km', capacity: 5000, occupancy: 2145, status: 'open' },
    { id: 's2', name: 'Valley Shelter', distance: '15.8 km', capacity: 3000, occupancy: 2750, status: 'near_capacity' },
    { id: 's3', name: 'Mountain Emergency Center', distance: '22.1 km', capacity: 2000, occupancy: 2000, status: 'full' },
    { id: 's4', name: 'Community Center East', distance: '8.2 km', capacity: 1500, occupancy: 890, status: 'open' },
  ];

  const regenerateRoutes = () => {
    setIsCalculating(true);
    setTimeout(() => setIsCalculating(false), 2000);
  };

  const getTrafficColor = (traffic: string) => {
    switch (traffic) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-orange-400';
      case 'severe': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'primary': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'alternative': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'emergency': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const selectedRouteData = routes.find(r => r.id === selectedRoute);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <Route className="w-6 h-6 text-white" />
            </div>
            AI Evacuation Route Planning
          </h1>
          <p className="text-slate-400 mt-1">Optimized evacuation routes powered by AI analysis</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors border ${
              voiceEnabled 
                ? 'bg-green-500/20 border-green-500/30 text-green-400' 
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            Voice Navigation
          </button>
          <button
            onClick={regenerateRoutes}
            disabled={isCalculating}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-green-500/50 text-white rounded-xl transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isCalculating ? 'animate-spin' : ''}`} />
            {isCalculating ? 'Calculating...' : 'Regenerate Routes'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">People Evacuating</span>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">1,891</div>
          <div className="text-green-400 text-sm">+124 in last 10 min</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Active Routes</span>
            <Route className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-white">3</div>
          <div className="text-slate-400 text-sm">All routes operational</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Avg. Travel Time</span>
            <Clock className="w-5 h-5 text-yellow-400" />
          </div>
          <div className="text-2xl font-bold text-white">22 min</div>
          <div className="text-yellow-400 text-sm">+5 min due to traffic</div>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">Shelter Capacity</span>
            <Shield className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white">68%</div>
          <div className="text-slate-400 text-sm">3,715 spots remaining</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Route List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-semibold text-white">Available Routes</h2>
          
          {routes.map(route => (
            <div
              key={route.id}
              onClick={() => setSelectedRoute(route.id)}
              className={`bg-slate-800 border rounded-xl p-4 cursor-pointer transition-all ${
                selectedRoute === route.id
                  ? 'border-green-500 ring-2 ring-green-500/20'
                  : 'border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">{route.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getTypeColor(route.type)}`}>
                      {route.type}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm mt-1">{route.origin} → {route.destination}</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-white">{route.safetyScore}%</div>
                  <div className="text-xs text-slate-400">Safety</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                  <div className="text-white font-medium">{route.distance}</div>
                  <div className="text-slate-400 text-xs">Distance</div>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                  <div className="text-white font-medium">{route.duration}</div>
                  <div className="text-slate-400 text-xs">Duration</div>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                  <div className={`font-medium ${getTrafficColor(route.traffic)}`}>{route.traffic}</div>
                  <div className="text-slate-400 text-xs">Traffic</div>
                </div>
              </div>

              {route.hazards.length > 0 && (
                <div className="mt-3 p-2 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <div className="flex items-center gap-2 text-red-400 text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>{route.hazards.length} hazard(s) detected</span>
                  </div>
                </div>
              )}

              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Route Capacity</span>
                  <span className="text-white">{route.currentLoad}/{route.capacity}</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      route.currentLoad / route.capacity > 0.8 
                        ? 'bg-red-500' 
                        : route.currentLoad / route.capacity > 0.5 
                        ? 'bg-yellow-500' 
                        : 'bg-green-500'
                    }`}
                    style={{ width: `${(route.currentLoad / route.capacity) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
            <div className="relative aspect-video">
              <img
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1200&h=800&fit=crop"
                alt="Map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              
              {/* Route visualization overlay */}
              <svg className="absolute inset-0 w-full h-full">
                {/* Primary Route */}
                {selectedRoute === 'route-1' && (
                  <path
                    d="M 100 350 Q 200 300 350 280 Q 500 260 650 200 Q 800 140 900 100"
                    stroke="#22c55e"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="10,5"
                    className="animate-pulse"
                  />
                )}
                {/* Alternative Route */}
                {selectedRoute === 'route-2' && (
                  <path
                    d="M 100 350 Q 150 400 250 380 Q 400 350 550 300 Q 700 250 900 150"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="10,5"
                    className="animate-pulse"
                  />
                )}
                {/* Emergency Route */}
                {selectedRoute === 'route-3' && (
                  <path
                    d="M 100 350 Q 200 450 400 420 Q 600 390 750 320 Q 850 270 950 200"
                    stroke="#ef4444"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="10,5"
                    className="animate-pulse"
                  />
                )}
              </svg>

              {/* Origin marker */}
              <div className="absolute left-[10%] bottom-[15%] transform -translate-x-1/2">
                <div className="relative">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/90 px-2 py-1 rounded text-xs text-white">
                    Origin
                  </div>
                </div>
              </div>

              {/* Destination marker */}
              <div className="absolute right-[10%] top-[20%] transform -translate-x-1/2">
                <div className="relative">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/90 px-2 py-1 rounded text-xs text-white">
                    Safe Zone
                  </div>
                </div>
              </div>

              {/* Hazard markers */}
              {selectedRoute === 'route-3' && (
                <>
                  <div className="absolute left-[40%] bottom-[25%]">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-bounce">
                      <AlertTriangle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="absolute left-[60%] bottom-[35%]">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center animate-bounce">
                      <AlertTriangle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </>
              )}

              {/* Legend */}
              <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-sm rounded-lg p-3">
                <div className="text-white text-sm font-medium mb-2">Route Legend</div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-0.5 bg-green-500" />
                    <span className="text-slate-300">Primary</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-0.5 bg-blue-500" />
                    <span className="text-slate-300">Alternative</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-0.5 bg-red-500" />
                    <span className="text-slate-300">Emergency</span>
                  </div>
                </div>
              </div>

              {/* Live indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-white text-sm">LIVE</span>
              </div>
            </div>

            {/* Route details */}
            {selectedRouteData && (
              <div className="p-4 border-t border-slate-700">
                <h3 className="font-semibold text-white mb-3">Route Details: {selectedRouteData.name}</h3>
                
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {selectedRouteData.waypoints.map((waypoint, index) => (
                    <div key={index} className="flex items-center">
                      <div className="px-3 py-1.5 bg-slate-700 rounded-lg text-sm text-white whitespace-nowrap">
                        {waypoint}
                      </div>
                      {index < selectedRouteData.waypoints.length - 1 && (
                        <ChevronRight className="w-4 h-4 text-slate-500 mx-1" />
                      )}
                    </div>
                  ))}
                </div>

                {selectedRouteData.hazards.length > 0 && (
                  <div className="mt-3 space-y-2">
                    <div className="text-sm font-medium text-red-400">Hazards on Route:</div>
                    {selectedRouteData.hazards.map((hazard, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-slate-300">
                        <XCircle className="w-4 h-4 text-red-400" />
                        {hazard}
                      </div>
                    ))}
                  </div>
                )}

                <button className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-colors font-medium">
                  <Navigation className="w-5 h-5" />
                  Start Navigation
                </button>
              </div>
            )}
          </div>

          {/* Shelters */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
            <h3 className="font-semibold text-white mb-3">Destination Shelters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {shelters.map(shelter => (
                <div key={shelter.id} className="bg-slate-700/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{shelter.name}</h4>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      shelter.status === 'open' ? 'bg-green-500/20 text-green-400' :
                      shelter.status === 'near_capacity' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {shelter.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{shelter.distance}</span>
                    <span>{shelter.occupancy}/{shelter.capacity}</span>
                  </div>
                  <div className="mt-2 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        shelter.status === 'full' ? 'bg-red-500' :
                        shelter.status === 'near_capacity' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${(shelter.occupancy / shelter.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
