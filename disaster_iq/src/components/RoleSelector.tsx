import { Shield, Building2, Truck, Heart, Users } from 'lucide-react';
import { UserRole } from '../types';
import { useApp } from '../context/AppContext';

const roles: { role: UserRole; label: string; icon: React.ReactNode; description: string; color: string }[] = [
  {
    role: 'admin',
    label: 'Administrator',
    icon: <Shield className="w-8 h-8" />,
    description: 'Full system access and management',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    role: 'government',
    label: 'Government Authority',
    icon: <Building2 className="w-8 h-8" />,
    description: 'Policy decisions and resource allocation',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    role: 'rescue',
    label: 'Rescue Team',
    icon: <Truck className="w-8 h-8" />,
    description: 'Field operations and emergency response',
    color: 'from-red-500 to-orange-600',
  },
  {
    role: 'volunteer',
    label: 'Volunteer',
    icon: <Heart className="w-8 h-8" />,
    description: 'Community support and assistance',
    color: 'from-green-500 to-emerald-600',
  },
  {
    role: 'citizen',
    label: 'Citizen',
    icon: <Users className="w-8 h-8" />,
    description: 'Access alerts and report incidents',
    color: 'from-amber-500 to-yellow-600',
  },
];

export function RoleSelector() {
  const { setSelectedRole, setCurrentUser } = useApp();

  const handleRoleSelect = (role: UserRole) => {
    const user = {
      id: `user-${role}`,
      name: `Demo ${roles.find(r => r.role === role)?.label}`,
      email: `${role}@disasteriq.com`,
      role,
      location: 'San Francisco, CA',
    };
    setCurrentUser(user);
    setSelectedRole(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30">
            <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white">DisasterIQ</h1>
        </div>
        <p className="text-slate-400 text-lg">AI-Powered Disaster Prediction & Management Platform</p>
      </div>

      <div className="w-full max-w-5xl">
        <h2 className="text-xl font-semibold text-white text-center mb-6">Select Your Role to Continue</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map(({ role, label, icon, description, color }) => (
            <button
              key={role}
              onClick={() => handleRoleSelect(role)}
              className="group relative bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 text-left transition-all duration-300 hover:border-slate-500 hover:bg-slate-800 hover:scale-105 hover:shadow-2xl"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                {icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{label}</h3>
              <p className="text-slate-400 text-sm">{description}</p>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-slate-500 text-sm">
          Powered by Advanced AI & Machine Learning for Real-time Disaster Prediction
        </p>
      </div>
    </div>
  );
}
