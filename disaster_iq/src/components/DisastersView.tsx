import { useState } from 'react';
import { MapPin, Users, Clock, TrendingUp, Search, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Disaster } from '../types';

export function DisastersView() {
  const { disasters } = useApp();
  const [filter, setFilter] = useState<'all' | 'active' | 'predicted' | 'resolved'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDisasters = disasters.filter(d => {
    if (filter !== 'all' && d.status !== filter) return false;
    if (typeFilter !== 'all' && d.type !== typeFilter) return false;
    if (searchTerm && !d.location.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Disaster Monitoring</h1>
          <p className="text-slate-400">AI-powered disaster tracking and predictions</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-red-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="predicted">Predicted</option>
            <option value="resolved">Resolved</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-red-500"
          >
            <option value="all">All Types</option>
            <option value="earthquake">Earthquake</option>
            <option value="flood">Flood</option>
            <option value="hurricane">Hurricane</option>
            <option value="wildfire">Wildfire</option>
            <option value="tornado">Tornado</option>
            <option value="tsunami">Tsunami</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-red-500">{disasters.filter(d => d.status === 'active').length}</p>
          <p className="text-sm text-slate-400">Active</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-yellow-500">{disasters.filter(d => d.status === 'predicted').length}</p>
          <p className="text-sm text-slate-400">Predicted</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-orange-500">{disasters.filter(d => d.severity === 'critical').length}</p>
          <p className="text-sm text-slate-400">Critical</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-blue-500">
            {disasters.reduce((acc, d) => acc + d.affectedPopulation, 0).toLocaleString()}
          </p>
          <p className="text-sm text-slate-400">People Affected</p>
        </div>
      </div>

      {/* Disaster Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredDisasters.map(disaster => (
          <DisasterCard key={disaster.id} disaster={disaster} />
        ))}
      </div>
    </div>
  );
}

function DisasterCard({ disaster }: { disaster: Disaster }) {
  const [expanded, setExpanded] = useState(false);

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
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-slate-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'predicted': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'resolved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center text-3xl">
            {getDisasterIcon(disaster.type)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg font-semibold text-white capitalize">{disaster.type}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor(disaster.severity)} text-white`}>
                {disaster.severity}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(disaster.status)}`}>
                {disaster.status}
              </span>
            </div>
            <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
              <MapPin className="w-4 h-4" /> {disaster.location}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center p-3 bg-slate-700/50 rounded-lg">
            <div className="flex items-center justify-center gap-1 text-blue-400 mb-1">
              <TrendingUp className="w-4 h-4" />
            </div>
            <p className="text-lg font-bold text-white">{disaster.probability}%</p>
            <p className="text-xs text-slate-400">AI Confidence</p>
          </div>
          <div className="text-center p-3 bg-slate-700/50 rounded-lg">
            <div className="flex items-center justify-center gap-1 text-green-400 mb-1">
              <Users className="w-4 h-4" />
            </div>
            <p className="text-lg font-bold text-white">{(disaster.affectedPopulation / 1000).toFixed(0)}K</p>
            <p className="text-xs text-slate-400">Affected</p>
          </div>
          <div className="text-center p-3 bg-slate-700/50 rounded-lg">
            <div className="flex items-center justify-center gap-1 text-yellow-400 mb-1">
              <Clock className="w-4 h-4" />
            </div>
            <p className="text-lg font-bold text-white">
              {new Date(disaster.predictedTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </p>
            <p className="text-xs text-slate-400">Expected</p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-center gap-1 mt-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          {expanded ? 'Show Less' : 'Show More'}
          <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-slate-700">
            <p className="text-sm text-slate-300">{disaster.description}</p>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 text-sm font-medium hover:bg-red-500/30 transition-colors">
                Issue Alert
              </button>
              <button className="flex-1 py-2 bg-blue-500/20 border border-blue-500/30 rounded-lg text-blue-400 text-sm font-medium hover:bg-blue-500/30 transition-colors">
                Deploy Team
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
