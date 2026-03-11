import { useState } from 'react';
import { Bell, AlertTriangle, Info, CheckCircle, MapPin, Clock, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AlertsView() {
  const { alerts, markAlertRead, currentUser, disasters } = useApp();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const userAlerts = alerts.filter(a => currentUser && a.targetRoles.includes(currentUser.role));
  const filteredAlerts = filter === 'unread' ? userAlerts.filter(a => !a.read) : userAlerts;

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          bg: 'bg-red-500/20',
          border: 'border-red-500/30',
          text: 'text-red-400',
          icon: <AlertTriangle className="w-6 h-6 text-red-500" />,
          pulse: true,
        };
      case 'danger':
        return {
          bg: 'bg-orange-500/20',
          border: 'border-orange-500/30',
          text: 'text-orange-400',
          icon: <AlertTriangle className="w-6 h-6 text-orange-500" />,
          pulse: true,
        };
      case 'warning':
        return {
          bg: 'bg-yellow-500/20',
          border: 'border-yellow-500/30',
          text: 'text-yellow-400',
          icon: <Bell className="w-6 h-6 text-yellow-500" />,
          pulse: false,
        };
      default:
        return {
          bg: 'bg-blue-500/20',
          border: 'border-blue-500/30',
          text: 'text-blue-400',
          icon: <Info className="w-6 h-6 text-blue-500" />,
          pulse: false,
        };
    }
  };

  const getDisasterInfo = (disasterId: string) => {
    return disasters.find(d => d.id === disasterId);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Emergency Alerts</h1>
          <p className="text-slate-400">Stay informed about disasters in your area</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-400">
            {userAlerts.filter(a => !a.read).length} unread
          </span>
        </div>
      </div>

      {/* Emergency Banner */}
      {userAlerts.some(a => a.severity === 'critical' && !a.read) && (
        <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 animate-pulse">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <div>
              <h2 className="text-lg font-bold text-red-400">CRITICAL ALERT</h2>
              <p className="text-sm text-red-300">
                There are critical alerts requiring your immediate attention. Please review them below.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'all'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:text-white'
          }`}
        >
          All Alerts
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            filter === 'unread'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'bg-slate-800 text-slate-400 border border-slate-700 hover:text-white'
          }`}
        >
          Unread ({userAlerts.filter(a => !a.read).length})
        </button>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map(alert => {
          const config = getSeverityConfig(alert.severity);
          const disaster = getDisasterInfo(alert.disasterId);
          
          return (
            <div
              key={alert.id}
              className={`${config.bg} border ${config.border} rounded-xl p-5 ${
                !alert.read ? 'ring-2 ring-offset-2 ring-offset-slate-900 ring-red-500/30' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 ${config.pulse ? 'animate-pulse' : ''}`}>
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`text-lg font-semibold ${config.text}`}>{alert.title}</h3>
                    {!alert.read && (
                      <span className="w-2 h-2 bg-red-500 rounded-full" />
                    )}
                  </div>
                  <p className="text-slate-300 mb-3">{alert.message}</p>
                  
                  {disaster && (
                    <div className="flex items-center gap-4 text-sm text-slate-400 mb-3">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {disaster.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {new Date(alert.createdAt).toLocaleString()}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    {!alert.read && (
                      <button
                        onClick={() => markAlertRead(alert.id)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-slate-300 transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Mark as Read
                      </button>
                    )}
                    <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-400 hover:text-white transition-colors">
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Safety Tips */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Safety Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg">
            <span className="text-2xl">🏠</span>
            <div>
              <h3 className="font-medium text-white">Shelter in Place</h3>
              <p className="text-sm text-slate-400">If advised, stay indoors and away from windows.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg">
            <span className="text-2xl">🎒</span>
            <div>
              <h3 className="font-medium text-white">Emergency Kit</h3>
              <p className="text-sm text-slate-400">Keep water, food, flashlight, and first aid ready.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg">
            <span className="text-2xl">📱</span>
            <div>
              <h3 className="font-medium text-white">Stay Connected</h3>
              <p className="text-sm text-slate-400">Keep your phone charged and monitor alerts.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg">
            <span className="text-2xl">🚗</span>
            <div>
              <h3 className="font-medium text-white">Know Your Routes</h3>
              <p className="text-sm text-slate-400">Plan multiple evacuation routes in advance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
