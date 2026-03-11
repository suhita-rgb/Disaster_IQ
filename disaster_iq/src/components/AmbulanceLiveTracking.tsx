import React, { useState, useEffect } from 'react';
import {
  Ambulance,
  MapPin,
  Clock,
  Navigation,
  Activity,
  Phone,
  User,
  RefreshCw,
  Signal,
  Battery,
  Gauge,
  Radio,
  Eye,
  EyeOff,
  Maximize2,
  Layers
} from 'lucide-react';

interface TrackedAmbulance {
  id: string;
  unitNumber: string;
  type: 'ALS' | 'BLS' | 'MICU';
  status: 'available' | 'responding' | 'on-scene' | 'transporting' | 'returning';
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  speed: number;
  heading: string;
  crew: string[];
  lastUpdate: string;
  batteryLevel: number;
  signalStrength: number;
  currentPatient?: {
    name: string;
    condition: string;
    destination: string;
    eta: string;
  };
}

const AmbulanceLiveTracking: React.FC = () => {
  const [ambulances, setAmbulances] = useState<TrackedAmbulance[]>([
    {
      id: '1',
      unitNumber: 'AMB-101',
      type: 'ALS',
      status: 'responding',
      location: {
        address: 'Highway 101 near Exit 42',
        lat: 34.0622,
        lng: -118.2537
      },
      speed: 65,
      heading: 'NE',
      crew: ['J. Wilson', 'K. Brown'],
      lastUpdate: '5 sec ago',
      batteryLevel: 85,
      signalStrength: 4
    },
    {
      id: '2',
      unitNumber: 'AMB-102',
      type: 'MICU',
      status: 'on-scene',
      location: {
        address: '456 Oak Avenue, Westside',
        lat: 34.0522,
        lng: -118.2437
      },
      speed: 0,
      heading: 'N/A',
      crew: ['Dr. M. Patel', 'S. Lee', 'R. Davis'],
      lastUpdate: '12 sec ago',
      batteryLevel: 72,
      signalStrength: 5
    },
    {
      id: '3',
      unitNumber: 'AMB-103',
      type: 'ALS',
      status: 'transporting',
      location: {
        address: 'Main Street near Central Hospital',
        lat: 34.0722,
        lng: -118.2337
      },
      speed: 45,
      heading: 'S',
      crew: ['A. Martinez', 'L. Thompson'],
      lastUpdate: '3 sec ago',
      batteryLevel: 68,
      signalStrength: 4,
      currentPatient: {
        name: 'John Smith',
        condition: 'Cardiac - Stable',
        destination: 'Central Hospital',
        eta: '4 min'
      }
    },
    {
      id: '4',
      unitNumber: 'AMB-104',
      type: 'BLS',
      status: 'available',
      location: {
        address: 'Station 2 - Central District',
        lat: 34.0422,
        lng: -118.2637
      },
      speed: 0,
      heading: 'N/A',
      crew: ['P. Anderson', 'J. White'],
      lastUpdate: '8 sec ago',
      batteryLevel: 95,
      signalStrength: 5
    },
    {
      id: '5',
      unitNumber: 'AMB-105',
      type: 'ALS',
      status: 'returning',
      location: {
        address: 'Downtown - 5th Avenue',
        lat: 34.0572,
        lng: -118.2487
      },
      speed: 35,
      heading: 'W',
      crew: ['D. Kim', 'M. Robinson'],
      lastUpdate: '6 sec ago',
      batteryLevel: 55,
      signalStrength: 3
    }
  ]);

  const [selectedAmbulance, setSelectedAmbulance] = useState<string | null>('1');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'available'>('all');
  const [mapFullscreen, setMapFullscreen] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      setAmbulances(prev => prev.map(amb => ({
        ...amb,
        lastUpdate: `${Math.floor(Math.random() * 10) + 1} sec ago`,
        speed: amb.status === 'available' || amb.status === 'on-scene' 
          ? 0 
          : Math.floor(Math.random() * 30) + 30
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'responding': return 'bg-red-500 animate-pulse';
      case 'on-scene': return 'bg-orange-500';
      case 'transporting': return 'bg-blue-500';
      case 'returning': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500/20 text-green-400';
      case 'responding': return 'bg-red-500/20 text-red-400';
      case 'on-scene': return 'bg-orange-500/20 text-orange-400';
      case 'transporting': return 'bg-blue-500/20 text-blue-400';
      case 'returning': return 'bg-purple-500/20 text-purple-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const filteredAmbulances = ambulances.filter(amb => {
    if (filter === 'active') return amb.status !== 'available';
    if (filter === 'available') return amb.status === 'available';
    return true;
  });

  const selectedUnit = ambulances.find(a => a.id === selectedAmbulance);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Navigation className="w-6 h-6 text-blue-400" />
            </div>
            Ambulance Live Tracking
          </h1>
          <p className="text-slate-400 mt-1">Real-time GPS tracking of all ambulance units</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-700 rounded-lg">
            <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
            <span className="text-white text-sm">Live Updates</span>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`ml-2 p-1 rounded ${autoRefresh ? 'text-green-400' : 'text-gray-400'}`}
            >
              {autoRefresh ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Total Fleet</p>
              <p className="text-3xl font-bold text-white">{ambulances.length}</p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Ambulance className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Responding</p>
              <p className="text-3xl font-bold text-red-400">
                {ambulances.filter(a => a.status === 'responding').length}
              </p>
            </div>
            <div className="p-3 bg-red-500/20 rounded-xl animate-pulse">
              <Activity className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Available</p>
              <p className="text-3xl font-bold text-green-400">
                {ambulances.filter(a => a.status === 'available').length}
              </p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-xl">
              <Radio className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Transporting</p>
              <p className="text-3xl font-bold text-blue-400">
                {ambulances.filter(a => a.status === 'transporting').length}
              </p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Navigation className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Map */}
        <div className={`lg:col-span-2 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden ${mapFullscreen ? 'fixed inset-4 z-50' : ''}`}>
          <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              Live Fleet Map
            </h2>
            <div className="flex items-center gap-2">
              <button className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                <Layers className="w-4 h-4 text-slate-300" />
              </button>
              <button 
                onClick={() => setMapFullscreen(!mapFullscreen)}
                className="p-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
              >
                <Maximize2 className="w-4 h-4 text-slate-300" />
              </button>
            </div>
          </div>
          
          <div className="relative h-[500px]">
            {/* Map Background */}
            <img
              src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1200&h=800&fit=crop"
              alt="City Map"
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            
            {/* Grid Overlay */}
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%">
                <defs>
                  <pattern id="trackGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#3b82f6" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#trackGrid)" />
              </svg>
            </div>

            {/* Ambulance Markers */}
            {ambulances.map((amb, index) => (
              <div
                key={amb.id}
                className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                  selectedAmbulance === amb.id ? 'scale-125 z-20' : 'z-10'
                }`}
                style={{
                  left: `${15 + (index * 15)}%`,
                  top: `${20 + (index * 12)}%`
                }}
                onClick={() => setSelectedAmbulance(amb.id)}
              >
                <div className="relative">
                  <div className={`w-10 h-10 rounded-full ${getStatusColor(amb.status)} flex items-center justify-center shadow-lg`}>
                    <Ambulance className="w-5 h-5 text-white" />
                  </div>
                  {amb.status !== 'available' && amb.status !== 'on-scene' && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                      <Navigation className="w-3 h-3 text-blue-600" style={{ transform: `rotate(${amb.heading === 'NE' ? 45 : amb.heading === 'S' ? 180 : amb.heading === 'W' ? 270 : 0}deg)` }} />
                    </div>
                  )}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-900 px-2 py-0.5 rounded text-xs text-white whitespace-nowrap">
                    {amb.unitNumber}
                  </div>
                </div>
              </div>
            ))}

            {/* Selected Unit Info Popup */}
            {selectedUnit && (
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${getStatusBg(selectedUnit.status)}`}>
                      <Ambulance className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{selectedUnit.unitNumber}</h3>
                      <p className="text-slate-400 text-sm">{selectedUnit.location.address}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusBg(selectedUnit.status)}`}>
                    {selectedUnit.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="mt-3 grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <Gauge className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-white font-medium">{selectedUnit.speed} mph</p>
                    <p className="text-slate-500 text-xs">Speed</p>
                  </div>
                  <div className="text-center">
                    <Navigation className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-white font-medium">{selectedUnit.heading}</p>
                    <p className="text-slate-500 text-xs">Heading</p>
                  </div>
                  <div className="text-center">
                    <Battery className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-white font-medium">{selectedUnit.batteryLevel}%</p>
                    <p className="text-slate-500 text-xs">Battery</p>
                  </div>
                  <div className="text-center">
                    <Signal className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                    <p className="text-white font-medium">{selectedUnit.signalStrength}/5</p>
                    <p className="text-slate-500 text-xs">Signal</p>
                  </div>
                </div>

                {selectedUnit.currentPatient && (
                  <div className="mt-3 p-3 bg-blue-500/10 rounded-lg border border-blue-500/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-blue-400" />
                        <span className="text-white">{selectedUnit.currentPatient.name}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-400 text-sm">{selectedUnit.currentPatient.condition}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-400" />
                        <span className="text-blue-400 font-medium">ETA: {selectedUnit.currentPatient.eta}</span>
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm mt-1">Destination: {selectedUnit.currentPatient.destination}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Unit List */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
          <div className="p-4 border-b border-slate-700/50">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-white">Fleet Status</h2>
              <span className="text-slate-400 text-sm">{filteredAmbulances.length} units</span>
            </div>
            <div className="flex gap-2">
              {['all', 'active', 'available'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f as typeof filter)}
                  className={`px-3 py-1 rounded-lg text-sm capitalize transition-colors ${
                    filter === f 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          
          <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
            {filteredAmbulances.map((amb) => (
              <div
                key={amb.id}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedAmbulance === amb.id
                    ? 'bg-blue-500/10 border-blue-500/50'
                    : 'bg-slate-700/30 border-slate-600/50 hover:border-slate-500/50'
                }`}
                onClick={() => setSelectedAmbulance(amb.id)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(amb.status)}`} />
                    <span className="text-white font-semibold">{amb.unitNumber}</span>
                    <span className={`px-1.5 py-0.5 rounded text-xs ${
                      amb.type === 'MICU' ? 'bg-red-500/20 text-red-400' :
                      amb.type === 'ALS' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {amb.type}
                    </span>
                  </div>
                  <span className="text-slate-500 text-xs">{amb.lastUpdate}</span>
                </div>

                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-slate-300">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    <span className="truncate">{amb.location.address}</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1">
                      <Gauge className="w-3 h-3" />
                      {amb.speed} mph
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {amb.crew.length}
                    </span>
                  </div>
                </div>

                {amb.currentPatient && (
                  <div className="mt-2 pt-2 border-t border-slate-600/50">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-400">→ {amb.currentPatient.destination}</span>
                      <span className="text-white font-medium">{amb.currentPatient.eta}</span>
                    </div>
                  </div>
                )}

                <div className="mt-3 flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors text-xs">
                    <Phone className="w-3 h-3" />
                    Contact
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors text-xs">
                    <Navigation className="w-3 h-3" />
                    Track
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmbulanceLiveTracking;
