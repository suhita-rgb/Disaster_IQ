import React, { useState } from 'react';
import {
  Building2,
  Bed,
  Activity,
  Clock,
  Phone,
  MapPin,
  Heart,
  Brain,
  Baby,
  Bone,
  Stethoscope,
  AlertCircle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Filter,
  Navigation,
  TrendingUp,
  TrendingDown,
  Users,
  Ambulance
} from 'lucide-react';

interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  status: 'accepting' | 'limited' | 'diverting';
  totalBeds: number;
  availableBeds: number;
  icuBeds: { total: number; available: number };
  erBeds: { total: number; available: number };
  traumaBeds: { total: number; available: number };
  waitTime: string;
  waitTrend: 'up' | 'down' | 'stable';
  specialties: string[];
  lastUpdate: string;
}

const HospitalAvailability: React.FC = () => {
  const [hospitals] = useState<Hospital[]>([
    {
      id: '1',
      name: 'Central Medical Center',
      address: '123 Healthcare Blvd, Downtown',
      distance: '2.3 mi',
      phone: '+1 555-0100',
      status: 'accepting',
      totalBeds: 450,
      availableBeds: 78,
      icuBeds: { total: 50, available: 8 },
      erBeds: { total: 30, available: 12 },
      traumaBeds: { total: 15, available: 4 },
      waitTime: '15 min',
      waitTrend: 'down',
      specialties: ['Trauma', 'Cardiac', 'Stroke', 'Pediatric'],
      lastUpdate: '2 min ago'
    },
    {
      id: '2',
      name: "St. Mary's Hospital",
      address: '456 Medical Drive, Westside',
      distance: '4.1 mi',
      phone: '+1 555-0200',
      status: 'accepting',
      totalBeds: 380,
      availableBeds: 45,
      icuBeds: { total: 40, available: 5 },
      erBeds: { total: 25, available: 8 },
      traumaBeds: { total: 10, available: 2 },
      waitTime: '25 min',
      waitTrend: 'up',
      specialties: ['Cardiac', 'Neurology', 'Orthopedic'],
      lastUpdate: '1 min ago'
    },
    {
      id: '3',
      name: 'University Medical Center',
      address: '789 University Ave, Northside',
      distance: '5.8 mi',
      phone: '+1 555-0300',
      status: 'limited',
      totalBeds: 620,
      availableBeds: 32,
      icuBeds: { total: 80, available: 3 },
      erBeds: { total: 40, available: 5 },
      traumaBeds: { total: 20, available: 1 },
      waitTime: '45 min',
      waitTrend: 'up',
      specialties: ['Trauma', 'Burns', 'Transplant', 'Pediatric', 'Neurology'],
      lastUpdate: '3 min ago'
    },
    {
      id: '4',
      name: 'Community General Hospital',
      address: '321 Community Lane, Eastside',
      distance: '3.5 mi',
      phone: '+1 555-0400',
      status: 'accepting',
      totalBeds: 280,
      availableBeds: 95,
      icuBeds: { total: 25, available: 10 },
      erBeds: { total: 20, available: 14 },
      traumaBeds: { total: 8, available: 5 },
      waitTime: '10 min',
      waitTrend: 'down',
      specialties: ['General', 'Orthopedic', 'Pediatric'],
      lastUpdate: '30 sec ago'
    },
    {
      id: '5',
      name: 'Regional Trauma Center',
      address: '555 Trauma Way, Central',
      distance: '6.2 mi',
      phone: '+1 555-0500',
      status: 'diverting',
      totalBeds: 200,
      availableBeds: 5,
      icuBeds: { total: 30, available: 0 },
      erBeds: { total: 25, available: 2 },
      traumaBeds: { total: 25, available: 0 },
      waitTime: '90+ min',
      waitTrend: 'up',
      specialties: ['Trauma', 'Burns', 'Critical Care'],
      lastUpdate: '5 min ago'
    }
  ]);

  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [showOnlyAccepting, setShowOnlyAccepting] = useState(false);

  const specialties = ['all', 'Trauma', 'Cardiac', 'Stroke', 'Pediatric', 'Neurology', 'Orthopedic', 'Burns'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepting': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'limited': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'diverting': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getCapacityColor = (available: number, total: number) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return 'bg-green-500';
    if (percentage > 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getCapacityPercentage = (available: number, total: number) => {
    return Math.round((available / total) * 100);
  };

  const getSpecialtyIcon = (specialty: string) => {
    switch (specialty) {
      case 'Cardiac': return <Heart className="w-3 h-3" />;
      case 'Neurology': case 'Stroke': return <Brain className="w-3 h-3" />;
      case 'Pediatric': return <Baby className="w-3 h-3" />;
      case 'Orthopedic': return <Bone className="w-3 h-3" />;
      case 'Trauma': case 'Burns': return <Activity className="w-3 h-3" />;
      default: return <Stethoscope className="w-3 h-3" />;
    }
  };

  const filteredHospitals = hospitals.filter(h => {
    if (showOnlyAccepting && h.status !== 'accepting') return false;
    if (selectedSpecialty !== 'all' && !h.specialties.includes(selectedSpecialty)) return false;
    return true;
  });

  const totalAvailableBeds = hospitals.reduce((acc, h) => acc + h.availableBeds, 0);
  const totalICUAvailable = hospitals.reduce((acc, h) => acc + h.icuBeds.available, 0);
  const totalERAvailable = hospitals.reduce((acc, h) => acc + h.erBeds.available, 0);
  const acceptingHospitals = hospitals.filter(h => h.status === 'accepting').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-cyan-500/20 rounded-lg">
              <Building2 className="w-6 h-6 text-cyan-400" />
            </div>
            Hospital Availability Tracker
          </h1>
          <p className="text-slate-400 mt-1">Real-time hospital capacity and bed availability</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-700 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-white text-sm">Live Data</span>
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
              <p className="text-slate-400 text-sm">Total Available Beds</p>
              <p className="text-3xl font-bold text-green-400">{totalAvailableBeds}</p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-xl">
              <Bed className="w-6 h-6 text-green-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-green-400 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+12 from last hour</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">ICU Beds Available</p>
              <p className="text-3xl font-bold text-blue-400">{totalICUAvailable}</p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-red-400 text-sm">
            <TrendingDown className="w-4 h-4" />
            <span>-3 from last hour</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">ER Capacity</p>
              <p className="text-3xl font-bold text-purple-400">{totalERAvailable}</p>
            </div>
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <Ambulance className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-slate-400 text-sm">
            <Activity className="w-4 h-4" />
            <span>Stable</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Accepting Patients</p>
              <p className="text-3xl font-bold text-cyan-400">{acceptingHospitals}/{hospitals.length}</p>
            </div>
            <div className="p-3 bg-cyan-500/20 rounded-xl">
              <CheckCircle className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-cyan-400 text-sm">
            <Users className="w-4 h-4" />
            <span>hospitals open</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-400" />
            <span className="text-white font-medium">Filters:</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-colors flex items-center gap-1 ${
                  selectedSpecialty === specialty
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {specialty !== 'all' && getSpecialtyIcon(specialty)}
                {specialty}
              </button>
            ))}
          </div>

          <div className="ml-auto">
            <button
              onClick={() => setShowOnlyAccepting(!showOnlyAccepting)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm transition-colors ${
                showOnlyAccepting
                  ? 'bg-green-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              Only Accepting
            </button>
          </div>
        </div>
      </div>

      {/* Hospital List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredHospitals.map((hospital) => (
          <div
            key={hospital.id}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden"
          >
            {/* Hospital Header */}
            <div className="p-4 border-b border-slate-700/50">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`p-3 rounded-xl ${
                    hospital.status === 'accepting' ? 'bg-green-500/20' :
                    hospital.status === 'limited' ? 'bg-yellow-500/20' : 'bg-red-500/20'
                  }`}>
                    <Building2 className={`w-6 h-6 ${
                      hospital.status === 'accepting' ? 'text-green-400' :
                      hospital.status === 'limited' ? 'text-yellow-400' : 'text-red-400'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">{hospital.name}</h3>
                    <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{hospital.address}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="text-slate-400">{hospital.distance}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">Updated {hospital.lastUpdate}</span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(hospital.status)}`}>
                  {hospital.status === 'accepting' && <CheckCircle className="w-4 h-4 inline mr-1" />}
                  {hospital.status === 'limited' && <AlertCircle className="w-4 h-4 inline mr-1" />}
                  {hospital.status === 'diverting' && <XCircle className="w-4 h-4 inline mr-1" />}
                  {hospital.status.charAt(0).toUpperCase() + hospital.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Bed Availability */}
            <div className="p-4">
              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                  <p className="text-2xl font-bold text-white">{hospital.availableBeds}</p>
                  <p className="text-slate-400 text-xs">Total Beds</p>
                  <div className="mt-2 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${getCapacityColor(hospital.availableBeds, hospital.totalBeds)}`}
                      style={{ width: `${getCapacityPercentage(hospital.availableBeds, hospital.totalBeds)}%` }}
                    />
                  </div>
                </div>
                <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                  <p className="text-2xl font-bold text-blue-400">{hospital.icuBeds.available}</p>
                  <p className="text-slate-400 text-xs">ICU</p>
                  <div className="mt-2 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${getCapacityColor(hospital.icuBeds.available, hospital.icuBeds.total)}`}
                      style={{ width: `${getCapacityPercentage(hospital.icuBeds.available, hospital.icuBeds.total)}%` }}
                    />
                  </div>
                </div>
                <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                  <p className="text-2xl font-bold text-purple-400">{hospital.erBeds.available}</p>
                  <p className="text-slate-400 text-xs">ER</p>
                  <div className="mt-2 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${getCapacityColor(hospital.erBeds.available, hospital.erBeds.total)}`}
                      style={{ width: `${getCapacityPercentage(hospital.erBeds.available, hospital.erBeds.total)}%` }}
                    />
                  </div>
                </div>
                <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                  <p className="text-2xl font-bold text-orange-400">{hospital.traumaBeds.available}</p>
                  <p className="text-slate-400 text-xs">Trauma</p>
                  <div className="mt-2 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${getCapacityColor(hospital.traumaBeds.available, hospital.traumaBeds.total)}`}
                      style={{ width: `${getCapacityPercentage(hospital.traumaBeds.available, hospital.traumaBeds.total)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Wait Time & Specialties */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-slate-400" />
                  <span className="text-white">Wait Time:</span>
                  <span className={`font-semibold ${
                    parseInt(hospital.waitTime) <= 15 ? 'text-green-400' :
                    parseInt(hospital.waitTime) <= 30 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {hospital.waitTime}
                  </span>
                  {hospital.waitTrend === 'up' && <TrendingUp className="w-4 h-4 text-red-400" />}
                  {hospital.waitTrend === 'down' && <TrendingDown className="w-4 h-4 text-green-400" />}
                </div>
              </div>

              {/* Specialties */}
              <div className="flex flex-wrap gap-2 mb-4">
                {hospital.specialties.map((specialty, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-slate-700/50 text-slate-300 rounded-lg text-xs flex items-center gap-1"
                  >
                    {getSpecialtyIcon(specialty)}
                    {specialty}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors">
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
                  <Phone className="w-4 h-4" />
                  Call
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition-colors">
                  <Ambulance className="w-4 h-4" />
                  Route Ambulance
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HospitalAvailability;
