import React, { useState } from 'react';
import {
  Navigation,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle,
  Zap,
  RefreshCw,
  Route,
  Car,
  Construction,
  CloudRain,
  Ambulance,
  ArrowRight,
  TrendingUp,
  Fuel,
  Timer,
  Radio,
  Volume2
} from 'lucide-react';

interface RouteOption {
  id: string;
  name: string;
  distance: string;
  duration: string;
  trafficLevel: 'low' | 'medium' | 'high' | 'severe';
  hazards: string[];
  trafficLights: number;
  aiScore: number;
  fuelEfficiency: number;
  recommended: boolean;
}

interface ActiveRoute {
  ambulanceId: string;
  unitNumber: string;
  origin: string;
  destination: string;
  currentLocation: string;
  progress: number;
  eta: string;
  selectedRoute: string;
  status: 'en-route' | 'delayed' | 'rerouting';
}

const SmartAmbulanceRouting: React.FC = () => {
  const [routes] = useState<RouteOption[]>([
    {
      id: '1',
      name: 'Highway 101 Express',
      distance: '4.2 mi',
      duration: '6 min',
      trafficLevel: 'low',
      hazards: [],
      trafficLights: 2,
      aiScore: 96,
      fuelEfficiency: 92,
      recommended: true
    },
    {
      id: '2',
      name: 'Main Street Direct',
      distance: '3.8 mi',
      duration: '9 min',
      trafficLevel: 'medium',
      hazards: ['Construction Zone'],
      trafficLights: 8,
      aiScore: 78,
      fuelEfficiency: 85,
      recommended: false
    },
    {
      id: '3',
      name: 'Riverside Boulevard',
      distance: '5.1 mi',
      duration: '8 min',
      trafficLevel: 'low',
      hazards: [],
      trafficLights: 5,
      aiScore: 88,
      fuelEfficiency: 90,
      recommended: false
    },
    {
      id: '4',
      name: 'Downtown Route',
      distance: '3.5 mi',
      duration: '14 min',
      trafficLevel: 'severe',
      hazards: ['Heavy Traffic', 'Road Work'],
      trafficLights: 12,
      aiScore: 45,
      fuelEfficiency: 65,
      recommended: false
    }
  ]);

  const [activeRoutes] = useState<ActiveRoute[]>([
    {
      ambulanceId: '1',
      unitNumber: 'AMB-101',
      origin: 'Station 1 - Downtown',
      destination: '456 Oak Avenue',
      currentLocation: 'Highway 101 Exit 42',
      progress: 65,
      eta: '2 min',
      selectedRoute: 'Highway 101 Express',
      status: 'en-route'
    },
    {
      ambulanceId: '2',
      unitNumber: 'AMB-103',
      origin: '789 Pine Road',
      destination: 'Central Hospital',
      currentLocation: 'Main Street & 5th Ave',
      progress: 40,
      eta: '5 min',
      selectedRoute: 'Main Street Direct',
      status: 'delayed'
    },
    {
      ambulanceId: '3',
      unitNumber: 'AMB-107',
      origin: 'Scene - Harbor District',
      destination: "St. Mary's Medical Center",
      currentLocation: 'Harbor Blvd',
      progress: 25,
      eta: '8 min',
      selectedRoute: 'Riverside Boulevard',
      status: 'en-route'
    }
  ]);

  const [trafficAlerts] = useState([
    { id: '1', type: 'accident', location: 'Highway 101 near Exit 38', severity: 'high', delay: '+5 min' },
    { id: '2', type: 'construction', location: 'Main Street (2nd-4th Ave)', severity: 'medium', delay: '+3 min' },
    { id: '3', type: 'weather', location: 'Riverside Boulevard', severity: 'low', delay: '+1 min' },
    { id: '4', type: 'event', location: 'Downtown Convention Center', severity: 'medium', delay: '+4 min' }
  ]);

  const [selectedRoute, setSelectedRoute] = useState<string>('1');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [voiceNavigation, setVoiceNavigation] = useState(true);

  const getTrafficColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-400 bg-green-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'high': return 'text-orange-400 bg-orange-500/20';
      case 'severe': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'accident': return <Car className="w-4 h-4" />;
      case 'construction': return <Construction className="w-4 h-4" />;
      case 'weather': return <CloudRain className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => setIsOptimizing(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Route className="w-6 h-6 text-purple-400" />
            </div>
            Smart Ambulance Routing
          </h1>
          <p className="text-slate-400 mt-1">AI-optimized route planning with real-time traffic analysis</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setVoiceNavigation(!voiceNavigation)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              voiceNavigation ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-300'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            Voice Nav
          </button>
          <button
            onClick={handleOptimize}
            disabled={isOptimizing}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isOptimizing ? 'animate-spin' : ''}`} />
            {isOptimizing ? 'Optimizing...' : 'Optimize All Routes'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Active Routes</p>
              <p className="text-3xl font-bold text-blue-400">{activeRoutes.length}</p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Navigation className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Avg Time Saved</p>
              <p className="text-3xl font-bold text-green-400">3.2<span className="text-lg">min</span></p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-xl">
              <Timer className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Fuel Efficiency</p>
              <p className="text-3xl font-bold text-purple-400">89<span className="text-lg">%</span></p>
            </div>
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <Fuel className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Traffic Alerts</p>
              <p className="text-3xl font-bold text-orange-400">{trafficAlerts.length}</p>
            </div>
            <div className="p-3 bg-orange-500/20 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Route Map */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden">
          <div className="p-4 border-b border-slate-700/50">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              Route Visualization
            </h2>
          </div>
          
          <div className="relative h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop"
              alt="Route Map"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            
            {/* Route Lines */}
            <svg className="absolute inset-0 w-full h-full">
              {/* Recommended Route - Green */}
              <path
                d="M 100 400 Q 200 350 300 300 Q 400 250 500 200 Q 600 150 700 120"
                fill="none"
                stroke="#22c55e"
                strokeWidth="4"
                strokeDasharray="10,5"
                className="animate-pulse"
              />
              {/* Alternative Route 1 - Yellow */}
              <path
                d="M 100 400 Q 150 300 200 280 Q 350 260 450 220 Q 550 180 700 120"
                fill="none"
                stroke="#eab308"
                strokeWidth="3"
                opacity="0.6"
              />
              {/* Alternative Route 2 - Blue */}
              <path
                d="M 100 400 Q 200 420 300 380 Q 450 320 550 250 Q 650 180 700 120"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                opacity="0.6"
              />
            </svg>

            {/* Origin Marker */}
            <div className="absolute left-[100px] top-[400px] transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <Ambulance className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-900 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
                Origin
              </div>
            </div>

            {/* Destination Marker */}
            <div className="absolute right-[100px] top-[120px] transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-900 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
                Destination
              </div>
            </div>

            {/* Hazard Markers */}
            <div className="absolute left-[200px] top-[280px] transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center animate-pulse">
                <Construction className="w-3 h-3 text-white" />
              </div>
            </div>

            <div className="absolute left-[400px] top-[350px] transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                <Car className="w-3 h-3 text-white" />
              </div>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-sm rounded-lg p-3">
              <h4 className="text-white text-sm font-medium mb-2">Route Legend</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-1 bg-green-500 rounded" />
                  <span className="text-slate-300">Recommended</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-1 bg-yellow-500 rounded" />
                  <span className="text-slate-300">Alternative 1</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-1 bg-blue-500 rounded" />
                  <span className="text-slate-300">Alternative 2</span>
                </div>
              </div>
            </div>

            {/* AI Optimization Badge */}
            <div className="absolute top-4 right-4 bg-purple-500/20 backdrop-blur-sm rounded-lg px-3 py-2 border border-purple-500/50">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 text-sm font-medium">AI Optimized</span>
              </div>
            </div>
          </div>
        </div>

        {/* Route Options */}
        <div className="space-y-4">
          {/* Route Selection */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
            <div className="p-4 border-b border-slate-700/50">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Route className="w-5 h-5 text-purple-400" />
                Available Routes
              </h2>
            </div>
            
            <div className="p-4 space-y-3 max-h-[300px] overflow-y-auto">
              {routes.map((route) => (
                <div
                  key={route.id}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedRoute === route.id
                      ? 'bg-purple-500/10 border-purple-500/50'
                      : 'bg-slate-700/30 border-slate-600/50 hover:border-slate-500/50'
                  }`}
                  onClick={() => setSelectedRoute(route.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-white font-medium">{route.name}</h3>
                        {route.recommended && (
                          <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Best
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">{route.duration}</p>
                      <p className="text-slate-400 text-sm">{route.distance}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <span className={`px-2 py-0.5 rounded-full text-xs ${getTrafficColor(route.trafficLevel)}`}>
                      {route.trafficLevel} traffic
                    </span>
                    <span className="text-slate-400">{route.trafficLights} lights</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {route.aiScore}%
                    </span>
                  </div>

                  {route.hazards.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {route.hazards.map((hazard, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-orange-500/20 text-orange-400 text-xs rounded-full">
                          {hazard}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Alerts */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
            <div className="p-4 border-b border-slate-700/50">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Live Traffic Alerts
              </h2>
            </div>
            
            <div className="p-4 space-y-3 max-h-[250px] overflow-y-auto">
              {trafficAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-lg"
                >
                  <div className={`p-2 rounded-lg ${
                    alert.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                    alert.severity === 'medium' ? 'bg-orange-500/20 text-orange-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm">{alert.location}</p>
                    <p className="text-slate-400 text-xs capitalize">{alert.type}</p>
                  </div>
                  <span className="text-red-400 text-sm font-medium">{alert.delay}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Active Routes */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
        <div className="p-4 border-b border-slate-700/50">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Radio className="w-5 h-5 text-blue-400" />
            Active Ambulance Routes
          </h2>
        </div>
        
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeRoutes.map((route) => (
            <div key={route.ambulanceId} className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Ambulance className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-white font-semibold">{route.unitNumber}</span>
                </div>
                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                  route.status === 'en-route' ? 'bg-green-500/20 text-green-400' :
                  route.status === 'delayed' ? 'bg-orange-500/20 text-orange-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {route.status.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2 text-sm mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-slate-400 truncate">{route.origin}</span>
                </div>
                <div className="flex items-center gap-2 pl-0.5">
                  <ArrowRight className="w-3 h-3 text-slate-500" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <span className="text-slate-400 truncate">{route.destination}</span>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-slate-400">Progress</span>
                  <span className="text-white">{route.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-600 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${route.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-sm">{route.selectedRoute}</span>
                <div className="flex items-center gap-1 text-white">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span className="font-semibold">ETA: {route.eta}</span>
                </div>
              </div>

              <button className="w-full mt-3 flex items-center justify-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 transition-colors text-sm">
                <RefreshCw className="w-4 h-4" />
                Recalculate Route
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SmartAmbulanceRouting;
