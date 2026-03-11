import { useState } from 'react';
import { FileText, MapPin, Clock, Camera, Send, AlertTriangle, CheckCircle, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Report } from '../types';

export function ReportsView() {
  const { reports, addReport, currentUser } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'incident' as Report['type'],
    title: '',
    description: '',
    location: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport: Report = {
      id: `report-${Date.now()}`,
      ...formData,
      reportedBy: currentUser?.id || 'anonymous',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    addReport(newReport);
    setFormData({ type: 'incident', title: '', description: '', location: '' });
    setShowForm(false);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'incident': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'resource': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'damage': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'rescue': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'verified': return 'bg-blue-500/20 text-blue-400';
      case 'resolved': return 'bg-green-500/20 text-green-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'verified': return <CheckCircle className="w-4 h-4" />;
      case 'resolved': return <CheckCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {currentUser?.role === 'citizen' || currentUser?.role === 'volunteer' 
              ? 'Report an Incident' 
              : 'Incident Reports'}
          </h1>
          <p className="text-slate-400">
            {currentUser?.role === 'citizen' || currentUser?.role === 'volunteer'
              ? 'Help us respond faster by reporting incidents in your area'
              : 'Review and manage incident reports'}
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
        >
          <FileText className="w-5 h-5" />
          New Report
        </button>
      </div>

      {/* Report Form */}
      {showForm && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Submit New Report</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Report Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as Report['type'] })}
                  className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-red-500"
                >
                  <option value="incident">Incident</option>
                  <option value="rescue">Rescue Needed</option>
                  <option value="damage">Damage Report</option>
                  <option value="resource">Resource Request</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Enter location or address"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500"
                    required
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Brief description of the incident"
                className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Provide detailed information about the incident..."
                rows={4}
                className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-red-500 resize-none"
                required
              />
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-slate-300 hover:bg-slate-600 transition-colors"
              >
                <Camera className="w-5 h-5" />
                Add Photo
              </button>
              <div className="flex-1" />
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2.5 text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
              >
                <Send className="w-5 h-5" />
                Submit Report
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reports List */}
      <div className="space-y-4">
        {reports.map(report => (
          <div key={report.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getTypeColor(report.type)}`}>
                    {report.type}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${getStatusColor(report.status)}`}>
                    {getStatusIcon(report.status)}
                    {report.status}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{report.title}</h3>
                <p className="text-sm text-slate-400 mb-3">{report.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {report.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {new Date(report.createdAt).toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" /> {report.reportedBy}
                  </span>
                </div>
              </div>
              {(currentUser?.role === 'admin' || currentUser?.role === 'government' || currentUser?.role === 'rescue') && (
                <div className="flex gap-2">
                  {report.status === 'pending' && (
                    <button className="px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-colors">
                      Verify
                    </button>
                  )}
                  {report.status === 'verified' && (
                    <button className="px-3 py-1.5 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg text-sm hover:bg-green-500/30 transition-colors">
                      Mark Resolved
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
