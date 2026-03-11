import { useState } from 'react';
import { Heart, MapPin, Users, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function VolunteerTasksView() {
  const { volunteerTasks } = useApp();
  const [filter, setFilter] = useState<'all' | 'open' | 'in-progress' | 'completed'>('all');

  const filteredTasks = volunteerTasks.filter(t => filter === 'all' || t.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in-progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'completed': return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Volunteer Opportunities</h1>
          <p className="text-slate-400">Find ways to help your community during disasters</p>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-green-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Your Impact</h2>
            <p className="text-sm text-green-400">Thank you for making a difference!</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-sm text-slate-400">Tasks Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">48</p>
            <p className="text-sm text-slate-400">Hours Volunteered</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">156</p>
            <p className="text-sm text-slate-400">People Helped</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {(['all', 'open', 'in-progress', 'completed'] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filter === status
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-slate-800 text-slate-400 border border-slate-700 hover:text-white'
            }`}
          >
            {status === 'all' ? 'All Tasks' : status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </button>
        ))}
      </div>

      {/* Task Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredTasks.map(task => (
          <div key={task.id} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
            <div className="p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-white">{task.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">{task.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-sm mb-4">
                <span className="flex items-center gap-1 text-slate-400">
                  <MapPin className="w-4 h-4" /> {task.location}
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Calendar className="w-4 h-4" /> {new Date(task.startTime).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Users className="w-4 h-4" /> {task.volunteers.length}/{task.maxVolunteers} volunteers
                </span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {task.requiredSkills.map(skill => (
                  <span key={skill} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300 capitalize">
                    {skill}
                  </span>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Volunteers Needed</span>
                  <span>{task.volunteers.length}/{task.maxVolunteers}</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${(task.volunteers.length / task.maxVolunteers) * 100}%` }}
                  />
                </div>
              </div>

              {task.status === 'open' && (
                <button className="w-full py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors">
                  Sign Up to Volunteer
                </button>
              )}
              {task.status === 'in-progress' && (
                <button className="w-full py-2.5 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg font-medium">
                  You're Signed Up
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
