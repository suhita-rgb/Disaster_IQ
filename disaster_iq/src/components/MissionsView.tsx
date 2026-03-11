import { useState } from 'react';
import { Target, MapPin, Clock, Users, CheckCircle, Play, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Mission } from '../types';

export function MissionsView() {
  const { missions, updateMissionStatus, disasters } = useApp();
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all');

  const filteredMissions = missions.filter(m => filter === 'all' || m.status === filter);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-black';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'in-progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getDisasterInfo = (disasterId: string) => {
    return disasters.find(d => d.id === disasterId);
  };

  const handleStatusChange = (missionId: string, newStatus: Mission['status']) => {
    updateMissionStatus(missionId, newStatus);
  };

  const stats = {
    total: missions.length,
    pending: missions.filter(m => m.status === 'pending').length,
    inProgress: missions.filter(m => m.status === 'in-progress').length,
    completed: missions.filter(m => m.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Active Missions</h1>
          <p className="text-slate-400">Manage and track rescue operations</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-slate-400" />
            <span className="text-sm text-slate-400">Total</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-yellow-400" />
            <span className="text-sm text-slate-400">Pending</span>
          </div>
          <p className="text-2xl font-bold text-yellow-500">{stats.pending}</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Play className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-slate-400">In Progress</span>
          </div>
          <p className="text-2xl font-bold text-blue-500">{stats.inProgress}</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm text-slate-400">Completed</span>
          </div>
          <p className="text-2xl font-bold text-green-500">{stats.completed}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['all', 'pending', 'in-progress', 'completed'] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filter === status
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'bg-slate-800 text-slate-400 border border-slate-700 hover:text-white'
            }`}
          >
            {status === 'all' ? 'All Missions' : status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </button>
        ))}
      </div>

      {/* Mission Cards */}
      <div className="space-y-4">
        {filteredMissions.map(mission => {
          const disaster = getDisasterInfo(mission.disasterId);
          return (
            <div key={mission.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <h3 className="text-lg font-semibold text-white">{mission.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(mission.priority)}`}>
                      {mission.priority}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(mission.status)}`}>
                      {mission.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 mb-3">{mission.description}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="flex items-center gap-1 text-slate-400">
                      <MapPin className="w-4 h-4" /> {mission.location}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Users className="w-4 h-4" /> {mission.assignedTeam.length} teams
                    </span>
                    {disaster && (
                      <span className="flex items-center gap-1 text-slate-400">
                        <AlertTriangle className="w-4 h-4" /> Related: {disaster.type} ({disaster.location})
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2">
                  {mission.status === 'pending' && (
                    <button
                      onClick={() => handleStatusChange(mission.id, 'in-progress')}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <Play className="w-4 h-4" /> Start
                    </button>
                  )}
                  {mission.status === 'in-progress' && (
                    <button
                      onClick={() => handleStatusChange(mission.id, 'completed')}
                      className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" /> Complete
                    </button>
                  )}
                  {mission.status === 'completed' && (
                    <span className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium">
                      <CheckCircle className="w-4 h-4" /> Done
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
