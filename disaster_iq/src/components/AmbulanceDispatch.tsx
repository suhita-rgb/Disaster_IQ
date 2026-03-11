import React, { useState } from 'react';
import {
  Ambulance,
  Phone,
  MapPin,
  Clock,
  User,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Navigation,
  Radio,
  Zap,
  Activity,
  Users,
  Truck,
  RefreshCw,
  Plus,
  Volume2
} from 'lucide-react';

interface EmergencyRequest {
  id: string;
  patientName: string;
  phone: string;
  location: string;
  coordinates: { lat: number; lng: number };
  emergencyType: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  symptoms: string;
  timeReceived: string;
  status: 'pending' | 'dispatched' | 'en-route' | 'on-scene' | 'transporting' | 'completed';
  assignedUnit?: string;
}

interface AmbulanceUnit {
  id: string;
  unitNumber: string;
  type: 'ALS' | 'BLS' | 'MICU';
  status: 'available' | 'dispatched' | 'en-route' | 'on-scene' | 'transporting' | 'maintenance';
  crew: string[];
  location: string;
  equipment: string[];
  currentCall?: string;
  eta?: string;
}

const AmbulanceDispatch: React.FC = () => {
  const [emergencyRequests] = useState<EmergencyRequest[]>([
    {
      id: 'ER-001',
      patientName: 'John Smith',
      phone: '+1 555-0123',
      location: '123 Main Street, Downtown',
      coordinates: { lat: 34.0522, lng: -118.2437 },
      emergencyType: 'Cardiac Arrest',
      priority: 'critical',
      symptoms: 'Chest pain, difficulty breathing, unconscious',
      timeReceived: '2 min ago',
      status: 'pending'
    },
    {
      id: 'ER-002',
      patientName: 'Maria Garcia',
      phone: '+1 555-0456',
      location: '456 Oak Avenue, Westside',
      coordinates: { lat: 34.0612, lng: -118.2537 },
      emergencyType: 'Trauma',
      priority: 'high',
      symptoms: 'Fall from height, leg injury, conscious',
      timeReceived: '5 min ago',
      status: 'pending'
    },
    {
      id: 'ER-003',
      patientName: 'Robert Chen',
      phone: '+1 555-0789',
      location: '789 Pine Road, Eastside',
      coordinates: { lat: 34.0422, lng: -118.2337 },
      emergencyType: 'Respiratory',
      priority: 'high',
      symptoms: 'Severe asthma attack, wheezing',
      timeReceived: '8 min ago',
      status: 'dispatched',
      assignedUnit: 'AMB-103'
    },
    {
      id: 'ER-004',
      patientName: 'Sarah Johnson',
      phone: '+1 555-0321',
      location: '321 Elm Street, Northside',
      coordinates: { lat: 34.0722, lng: -118.2637 },
      emergencyType: 'Medical',
      priority: 'medium',
      symptoms: 'High fever, dehydration',
      timeReceived: '12 min ago',
      status: 'en-route',
      assignedUnit: 'AMB-107'
    }
  ]);

  const [ambulanceUnits] = useState<AmbulanceUnit[]>([
    {
      id: '1',
      unitNumber: 'AMB-101',
      type: 'ALS',
      status: 'available',
      crew: ['Paramedic J. Wilson', 'EMT K. Brown'],
      location: 'Station 1 - Downtown',
      equipment: ['Defibrillator', 'Ventilator', 'Cardiac Monitor']
    },
    {
      id: '2',
      unitNumber: 'AMB-102',
      type: 'MICU',
      status: 'available',
      crew: ['Dr. M. Patel', 'Paramedic S. Lee', 'EMT R. Davis'],
      location: 'Station 2 - Central',
      equipment: ['Advanced Life Support', 'Surgical Kit', 'Blood Supply']
    },
    {
      id: '3',
      unitNumber: 'AMB-103',
      type: 'ALS',
      status: 'dispatched',
      crew: ['Paramedic A. Martinez', 'EMT L. Thompson'],
      location: 'En Route - Eastside',
      equipment: ['Defibrillator', 'Oxygen', 'Trauma Kit'],
      currentCall: 'ER-003',
      eta: '4 min'
    },
    {
      id: '4',
      unitNumber: 'AMB-104',
      type: 'BLS',
      status: 'on-scene',
      crew: ['EMT P. Anderson', 'EMT J. White'],
      location: 'Scene - 555 Harbor Blvd',
      equipment: ['Basic Life Support', 'Stretcher', 'Oxygen'],
      currentCall: 'ER-005'
    },
    {
      id: '5',
      unitNumber: 'AMB-105',
      type: 'ALS',
      status: 'transporting',
      crew: ['Paramedic D. Kim', 'EMT M. Robinson'],
      location: 'Transporting to General Hospital',
      equipment: ['Defibrillator', 'IV Equipment', 'Medications'],
      currentCall: 'ER-006',
      eta: '6 min'
    },
    {
      id: '6',
      unitNumber: 'AMB-106',
      type: 'BLS',
      status: 'maintenance',
      crew: [],
      location: 'Station 3 - Maintenance Bay',
      equipment: ['Under Inspection']
    },
    {
      id: '7',
      unitNumber: 'AMB-107',
      type: 'ALS',
      status: 'en-route',
      crew: ['Paramedic T. Harris', 'EMT C. Miller'],
      location: 'En Route - Northside',
      equipment: ['Defibrillator', 'Pediatric Kit', 'Oxygen'],
      currentCall: 'ER-004',
      eta: '3 min'
    }
  ]);

  const [autoDispatch, setAutoDispatch] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'active'>('all');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500/20 text-green-400';
      case 'dispatched': return 'bg-blue-500/20 text-blue-400';
      case 'en-route': return 'bg-purple-500/20 text-purple-400';
      case 'on-scene': return 'bg-orange-500/20 text-orange-400';
      case 'transporting': return 'bg-cyan-500/20 text-cyan-400';
      case 'maintenance': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getUnitTypeColor = (type: string) => {
    switch (type) {
      case 'MICU': return 'bg-red-500/20 text-red-400';
      case 'ALS': return 'bg-blue-500/20 text-blue-400';
      case 'BLS': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const availableUnits = ambulanceUnits.filter(u => u.status === 'available');
  const activeDispatches = ambulanceUnits.filter(u => ['dispatched', 'en-route', 'on-scene', 'transporting'].includes(u.status));
  const pendingRequests = emergencyRequests.filter(r => r.status === 'pending');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <Ambulance className="w-6 h-6 text-red-400" />
            </div>
            Ambulance Dispatch System
          </h1>
          <p className="text-slate-400 mt-1">Manage emergency dispatches and ambulance assignments</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors">
            <Plus className="w-4 h-4" />
            New Dispatch
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Pending Requests</p>
              <p className="text-3xl font-bold text-red-400">{pendingRequests.length}</p>
            </div>
            <div className="p-3 bg-red-500/20 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-red-400 text-sm">
            <Zap className="w-4 h-4" />
            <span>1 critical priority</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Active Dispatches</p>
              <p className="text-3xl font-bold text-blue-400">{activeDispatches.length}</p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Truck className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-blue-400 text-sm">
            <Navigation className="w-4 h-4" />
            <span>2 en route</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Available Units</p>
              <p className="text-3xl font-bold text-green-400">{availableUnits.length}</p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-xl">
              <Ambulance className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-green-400 text-sm">
            <CheckCircle className="w-4 h-4" />
            <span>Ready for dispatch</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Avg Response Time</p>
              <p className="text-3xl font-bold text-purple-400">4.2<span className="text-lg">min</span></p>
            </div>
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-green-400 text-sm">
            <Activity className="w-4 h-4" />
            <span>12% faster today</span>
          </div>
        </div>
      </div>

      {/* Auto Dispatch Toggle */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-white font-medium">AI Auto-Dispatch</h3>
              <p className="text-slate-400 text-sm">Automatically assign nearest available ambulance to emergencies</p>
            </div>
          </div>
          <button
            onClick={() => setAutoDispatch(!autoDispatch)}
            className={`relative w-14 h-7 rounded-full transition-colors ${
              autoDispatch ? 'bg-purple-600' : 'bg-slate-600'
            }`}
          >
            <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
              autoDispatch ? 'translate-x-8' : 'translate-x-1'
            }`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emergency Requests Queue */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
          <div className="p-4 border-b border-slate-700/50">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Radio className="w-5 h-5 text-red-400" />
                Emergency Request Queue
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filter === 'all' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('pending')}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filter === 'pending' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setFilter('active')}
                  className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                    filter === 'active' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Active
                </button>
              </div>
            </div>
          </div>
          <div className="p-4 space-y-3 max-h-[500px] overflow-y-auto">
            {emergencyRequests
              .filter(req => {
                if (filter === 'pending') return req.status === 'pending';
                if (filter === 'active') return req.status !== 'pending' && req.status !== 'completed';
                return true;
              })
              .map((request) => (
              <div
                key={request.id}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedRequest === request.id
                    ? 'bg-slate-700/50 border-blue-500/50'
                    : 'bg-slate-700/30 border-slate-600/50 hover:border-slate-500/50'
                } ${request.priority === 'critical' ? 'animate-pulse' : ''}`}
                onClick={() => setSelectedRequest(request.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${getPriorityColor(request.priority)}`}>
                      {request.priority.toUpperCase()}
                    </span>
                    <span className="text-slate-400 text-sm">{request.id}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 text-sm">
                    <Clock className="w-4 h-4" />
                    {request.timeReceived}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span className="text-white font-medium">{request.emergencyType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">{request.patientName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300 text-sm">{request.location}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{request.symptoms}</p>
                </div>

                {request.status === 'pending' ? (
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition-colors">
                      <Ambulance className="w-4 h-4" />
                      Dispatch
                    </button>
                    <button className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Ambulance className="w-4 h-4 text-blue-400" />
                      <span className="text-blue-400 font-medium">{request.assignedUnit}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(request.status)}`}>
                      {request.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Ambulance Units */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
          <div className="p-4 border-b border-slate-700/50">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Ambulance className="w-5 h-5 text-blue-400" />
                Ambulance Fleet
              </h2>
              <span className="text-slate-400 text-sm">{ambulanceUnits.length} units total</span>
            </div>
          </div>
          <div className="p-4 space-y-3 max-h-[500px] overflow-y-auto">
            {ambulanceUnits.map((unit) => (
              <div
                key={unit.id}
                className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/50"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      unit.status === 'available' ? 'bg-green-500/20' : 
                      unit.status === 'maintenance' ? 'bg-gray-500/20' : 'bg-blue-500/20'
                    }`}>
                      <Ambulance className={`w-5 h-5 ${
                        unit.status === 'available' ? 'text-green-400' : 
                        unit.status === 'maintenance' ? 'text-gray-400' : 'text-blue-400'
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{unit.unitNumber}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getUnitTypeColor(unit.type)}`}>
                          {unit.type}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(unit.status)}`}>
                          {unit.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                  {unit.eta && (
                    <div className="text-right">
                      <p className="text-slate-400 text-xs">ETA</p>
                      <p className="text-white font-semibold">{unit.eta}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-300">{unit.location}</span>
                  </div>
                  {unit.crew.length > 0 && (
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 text-slate-400 mt-0.5" />
                      <div className="text-slate-300">
                        {unit.crew.join(', ')}
                      </div>
                    </div>
                  )}
                </div>

                {unit.status === 'available' && (
                  <div className="mt-3 flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm">
                      <Navigation className="w-4 h-4" />
                      Assign to Call
                    </button>
                    <button className="px-3 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors">
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {unit.currentCall && (
                  <div className="mt-3 p-2 bg-blue-500/10 rounded-lg border border-blue-500/30">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-400 text-sm">Current Call: {unit.currentCall}</span>
                      <button className="text-red-400 hover:text-red-300 text-sm">
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmbulanceDispatch;
