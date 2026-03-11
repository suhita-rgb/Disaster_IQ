import {
  AlertTriangle,
  Users,
  Package,
  Activity,
  MapPin,
  Shield,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';

const predictionData = [
  { name: 'Jan', earthquakes: 4, floods: 7, hurricanes: 2, wildfires: 3 },
  { name: 'Feb', earthquakes: 3, floods: 5, hurricanes: 1, wildfires: 4 },
  { name: 'Mar', earthquakes: 5, floods: 8, hurricanes: 3, wildfires: 6 },
  { name: 'Apr', earthquakes: 2, floods: 12, hurricanes: 2, wildfires: 5 },
  { name: 'May', earthquakes: 4, floods: 15, hurricanes: 4, wildfires: 8 },
  { name: 'Jun', earthquakes: 3, floods: 10, hurricanes: 6, wildfires: 12 },
];

const resourceData = [
  { name: 'Medical', value: 35, color: '#ef4444' },
  { name: 'Food', value: 25, color: '#f97316' },
  { name: 'Shelter', value: 20, color: '#eab308' },
  { name: 'Transport', value: 12, color: '#22c55e' },
  { name: 'Equipment', value: 8, color: '#3b82f6' },
];

const responseTimeData = [
  { name: 'Mon', time: 12 },
  { name: 'Tue', time: 8 },
  { name: 'Wed', time: 15 },
  { name: 'Thu', time: 10 },
  { name: 'Fri', time: 7 },
  { name: 'Sat', time: 9 },
  { name: 'Sun', time: 11 },
];

export function Dashboard() {
  const { currentUser, disasters, resources, missions } = useApp();

  if (!currentUser) return null;

  const activeDisasters = disasters.filter(d => d.status === 'active');
  const predictedDisasters = disasters.filter(d => d.status === 'predicted');
  
  const activeMissions = missions.filter(m => m.status === 'in-progress');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-slate-500';
    }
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {currentUser.role === 'citizen' ? 'Safety Dashboard' : 'Command Center'}
          </h1>
          <p className="text-slate-400">
            Real-time disaster monitoring and AI predictions
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-400 text-sm font-medium">System Online</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-xs text-red-400 bg-red-500/20 px-2 py-1 rounded-full">Active</span>
          </div>
          <p className="text-2xl font-bold text-white">{activeDisasters.length}</p>
          <p className="text-sm text-slate-400">Active Disasters</p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-yellow-500" />
            </div>
            <span className="text-xs text-yellow-400 bg-yellow-500/20 px-2 py-1 rounded-full">Predicted</span>
          </div>
          <p className="text-2xl font-bold text-white">{predictedDisasters.length}</p>
          <p className="text-sm text-slate-400">AI Predictions</p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-blue-500" />
            </div>
            <span className="text-xs text-blue-400 bg-blue-500/20 px-2 py-1 rounded-full">In Progress</span>
          </div>
          <p className="text-2xl font-bold text-white">{activeMissions.length}</p>
          <p className="text-sm text-slate-400">Active Missions</p>
        </div>

        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-green-500" />
            </div>
            <span className="text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded-full">Available</span>
          </div>
          <p className="text-2xl font-bold text-white">{resources.filter(r => r.status === 'available').length}</p>
          <p className="text-sm text-slate-400">Resource Units</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prediction Trends Chart */}
        <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">AI Prediction Trends</h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded" /> Earthquakes</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-500 rounded" /> Floods</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-purple-500 rounded" /> Hurricanes</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-orange-500 rounded" /> Wildfires</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={predictionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="earthquakes" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
                <Area type="monotone" dataKey="floods" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="hurricanes" stackId="1" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} />
                <Area type="monotone" dataKey="wildfires" stackId="1" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Resource Distribution */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <h3 className="text-lg font-semibold text-white mb-4">Resource Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={resourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {resourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {resourceData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                <span className="text-slate-400">{item.name}</span>
                <span className="text-white font-medium ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Disasters & Critical Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Disasters */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Active & Predicted Disasters</h3>
            <span className="text-xs text-slate-400">{disasters.length} total</span>
          </div>
          <div className="space-y-3">
            {disasters.slice(0, 4).map(disaster => (
              <div key={disaster.id} className="flex items-start gap-3 p-3 bg-slate-700/50 rounded-lg">
                <span className="text-2xl">{getDisasterIcon(disaster.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-white capitalize">{disaster.type}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getSeverityColor(disaster.severity)} text-white`}>
                      {disaster.severity}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      disaster.status === 'active' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {disaster.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {disaster.location}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    AI Confidence: {disaster.probability}% • {disaster.affectedPopulation.toLocaleString()} affected
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Response Time Chart & Quick Actions */}
        <div className="space-y-6">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-white mb-4">Avg Response Time (minutes)</h3>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="time" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center gap-2 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400 hover:bg-red-500/30 transition-colors">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm font-medium">Issue Alert</span>
              </button>
              <button className="flex items-center gap-2 p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg text-blue-400 hover:bg-blue-500/30 transition-colors">
                <Users className="w-5 h-5" />
                <span className="text-sm font-medium">Deploy Team</span>
              </button>
              <button className="flex items-center gap-2 p-3 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400 hover:bg-green-500/30 transition-colors">
                <Package className="w-5 h-5" />
                <span className="text-sm font-medium">Allocate Resources</span>
              </button>
              <button className="flex items-center gap-2 p-3 bg-purple-500/20 border border-purple-500/30 rounded-lg text-purple-400 hover:bg-purple-500/30 transition-colors">
                <Shield className="w-5 h-5" />
                <span className="text-sm font-medium">Evacuation Plan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
