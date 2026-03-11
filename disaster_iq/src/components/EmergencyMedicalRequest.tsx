import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  User,
  AlertTriangle,
  Clock,
  CheckCircle,
  Navigation,
  Heart,
  Activity,
  Thermometer,
  Brain,
  Bone,
  Baby,
  Ambulance,
  Send,
  Loader2,
  History,
  XCircle,
  Crosshair,
  MessageSquare,
  Shield
} from 'lucide-react';

interface MedicalRequest {
  id: string;
  patientName: string;
  age: string;
  phone: string;
  emergencyType: string;
  location: string;
  symptoms: string;
  isConscious: boolean;
  isBreathing: boolean;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'pending' | 'dispatched' | 'en-route' | 'arrived' | 'completed' | 'cancelled';
  assignedUnit?: string;
  eta?: string;
  submittedAt: string;
}

const EmergencyMedicalRequest: React.FC = () => {
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    phone: '',
    emergencyType: '',
    location: '',
    symptoms: '',
    isConscious: true,
    isBreathing: true
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [myRequests] = useState<MedicalRequest[]>([
    {
      id: 'REQ-2024-001',
      patientName: 'Self',
      age: '35',
      phone: '+1 555-0123',
      emergencyType: 'Chest Pain',
      location: '123 Main Street, Apt 4B',
      symptoms: 'Sharp chest pain, difficulty breathing',
      isConscious: true,
      isBreathing: true,
      priority: 'critical',
      status: 'en-route',
      assignedUnit: 'AMB-101',
      eta: '4 min',
      submittedAt: '10 min ago'
    },
    {
      id: 'REQ-2024-002',
      patientName: 'John Doe',
      age: '65',
      phone: '+1 555-0456',
      emergencyType: 'Fall',
      location: '456 Oak Avenue',
      symptoms: 'Fell down stairs, hip pain',
      isConscious: true,
      isBreathing: true,
      priority: 'high',
      status: 'completed',
      assignedUnit: 'AMB-103',
      submittedAt: '2 hours ago'
    }
  ]);

  const emergencyTypes = [
    { id: 'cardiac', name: 'Cardiac/Chest Pain', icon: Heart, color: 'text-red-400 bg-red-500/20' },
    { id: 'trauma', name: 'Trauma/Injury', icon: Activity, color: 'text-orange-400 bg-orange-500/20' },
    { id: 'respiratory', name: 'Breathing Difficulty', icon: Activity, color: 'text-blue-400 bg-blue-500/20' },
    { id: 'stroke', name: 'Stroke/Neurological', icon: Brain, color: 'text-purple-400 bg-purple-500/20' },
    { id: 'fracture', name: 'Fracture/Bone Injury', icon: Bone, color: 'text-yellow-400 bg-yellow-500/20' },
    { id: 'pediatric', name: 'Pediatric Emergency', icon: Baby, color: 'text-pink-400 bg-pink-500/20' },
    { id: 'fever', name: 'High Fever/Infection', icon: Thermometer, color: 'text-cyan-400 bg-cyan-500/20' },
    { id: 'other', name: 'Other Emergency', icon: AlertTriangle, color: 'text-gray-400 bg-gray-500/20' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEmergencyTypeSelect = (type: string) => {
    setFormData(prev => ({ ...prev, emergencyType: type }));
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    // Simulate GPS location
    setTimeout(() => {
      setFormData(prev => ({ ...prev, location: '123 Current Street, Your City, State 12345' }));
      setIsLocating(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'dispatched': return 'bg-blue-500/20 text-blue-400';
      case 'en-route': return 'bg-purple-500/20 text-purple-400';
      case 'arrived': return 'bg-green-500/20 text-green-400';
      case 'completed': return 'bg-green-500/20 text-green-400';
      case 'cancelled': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <Phone className="w-6 h-6 text-red-400" />
            </div>
            Emergency Medical Request
          </h1>
          <p className="text-slate-400 mt-1">Request emergency medical assistance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-lg border border-green-500/50">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">24/7 Emergency Service</span>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4 flex items-center gap-4">
          <div className="p-3 bg-green-500/30 rounded-full">
            <CheckCircle className="w-6 h-6 text-green-400" />
          </div>
          <div>
            <h3 className="text-green-400 font-semibold">Request Submitted Successfully!</h3>
            <p className="text-green-300 text-sm">An ambulance has been dispatched. Request ID: REQ-2024-003</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-green-400 font-bold text-xl">ETA: 5 min</p>
            <p className="text-green-300 text-sm">AMB-102 assigned</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
            <div className="p-4 border-b border-slate-700/50">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                Emergency Details
              </h2>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Emergency Type Selection */}
              <div>
                <label className="block text-white font-medium mb-3">Type of Emergency *</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {emergencyTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => handleEmergencyTypeSelect(type.id)}
                        className={`p-4 rounded-xl border transition-all text-center ${
                          formData.emergencyType === type.id
                            ? 'border-red-500 bg-red-500/10'
                            : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg ${type.color} flex items-center justify-center mx-auto mb-2`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-white text-sm">{type.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Patient Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Patient Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleInputChange}
                      placeholder="Enter patient name"
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-red-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Age</label>
                  <input
                    type="text"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="Age"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-2">Contact Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 555-0000"
                      className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-red-500 focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-slate-400 text-sm mb-2">Location *</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Enter address or use GPS"
                    className="w-full pl-10 pr-32 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-red-500 focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={isLocating}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm disabled:opacity-50"
                  >
                    {isLocating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Crosshair className="w-4 h-4" />
                    )}
                    {isLocating ? 'Locating...' : 'Use GPS'}
                  </button>
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <label className="block text-slate-400 text-sm mb-2">Describe Symptoms/Situation *</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <textarea
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleInputChange}
                    placeholder="Describe what happened and current symptoms..."
                    rows={4}
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-red-500 focus:outline-none resize-none"
                    required
                  />
                </div>
              </div>

              {/* Patient Condition */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-700/30 rounded-xl">
                  <label className="block text-white font-medium mb-3">Is the patient conscious?</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, isConscious: true }))}
                      className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                        formData.isConscious
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, isConscious: false }))}
                      className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                        !formData.isConscious
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
                <div className="p-4 bg-slate-700/30 rounded-xl">
                  <label className="block text-white font-medium mb-3">Is the patient breathing?</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, isBreathing: true }))}
                      className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                        formData.isBreathing
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                      }`}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, isBreathing: false }))}
                      className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                        !formData.isBreathing
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                      }`}
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>

              {/* Priority Warning */}
              {(!formData.isConscious || !formData.isBreathing) && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-red-400 font-semibold">Critical Emergency Detected</h4>
                    <p className="text-red-300 text-sm">This request will be prioritized. Stay on the line and follow dispatcher instructions.</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-red-600 text-white rounded-xl hover:bg-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  <>
                    <Send className="w-6 h-6" />
                    Request Emergency Ambulance
                  </>
                )}
              </button>

              <p className="text-center text-slate-400 text-sm">
                By submitting, you confirm this is a genuine emergency. False reports may result in legal action.
              </p>
            </div>
          </form>
        </div>

        {/* My Requests */}
        <div className="space-y-4">
          {/* Quick Stats */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-400" />
                Response Stats
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-700/30 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-400">4.2</p>
                <p className="text-slate-400 text-xs">Avg. Response (min)</p>
              </div>
              <div className="p-3 bg-slate-700/30 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-400">98%</p>
                <p className="text-slate-400 text-xs">Success Rate</p>
              </div>
            </div>
          </div>

          {/* My Requests */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
            <div className="p-4 border-b border-slate-700/50">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <History className="w-5 h-5 text-purple-400" />
                My Requests
              </h2>
            </div>
            
            <div className="p-4 space-y-4 max-h-[400px] overflow-y-auto">
              {myRequests.map((request) => (
                <div
                  key={request.id}
                  className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/50"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">{request.id}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getPriorityColor(request.priority)}`}>
                          {request.priority}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm mt-1">{request.emergencyType}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(request.status)}`}>
                      {request.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-300">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="truncate">{request.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span>{request.submittedAt}</span>
                    </div>
                  </div>

                  {request.status === 'en-route' && request.assignedUnit && (
                    <div className="mt-3 p-3 bg-purple-500/10 rounded-lg border border-purple-500/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Ambulance className="w-5 h-5 text-purple-400" />
                          <span className="text-purple-400 font-medium">{request.assignedUnit}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-purple-400" />
                          <span className="text-purple-400 font-bold">ETA: {request.eta}</span>
                        </div>
                      </div>
                      <div className="mt-2 flex gap-2">
                        <button className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors text-xs">
                          <Navigation className="w-3 h-3" />
                          Track
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors text-xs">
                          <XCircle className="w-3 h-3" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {request.status === 'completed' && (
                    <div className="mt-3 p-2 bg-green-500/10 rounded-lg border border-green-500/30">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-green-400 text-sm">Completed by {request.assignedUnit}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Numbers */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <Phone className="w-5 h-5 text-red-400" />
              Emergency Numbers
            </h3>
            <div className="space-y-2">
              <a href="tel:911" className="flex items-center justify-between p-3 bg-red-500/20 rounded-lg hover:bg-red-500/30 transition-colors">
                <span className="text-white font-medium">Emergency Services</span>
                <span className="text-red-400 font-bold">911</span>
              </a>
              <a href="tel:+15550100" className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                <span className="text-slate-300">Poison Control</span>
                <span className="text-blue-400">1-800-222-1222</span>
              </a>
              <a href="tel:+15550200" className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                <span className="text-slate-300">Crisis Hotline</span>
                <span className="text-blue-400">988</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyMedicalRequest;
