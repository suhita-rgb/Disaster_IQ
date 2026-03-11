import { ReactNode, useState } from 'react';
import {
  Bell,
  Home,
  Map,
  AlertTriangle,
  Users,
  Package,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Shield,
  Building2,
  Truck,
  Heart,
  Target,
  Route,
  Satellite,
  Brain,
  Globe,
  Check,
  Ambulance,
  Navigation,
  Phone,
  Activity,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { useLanguage, languages } from '../context/LanguageContext';

interface LayoutProps {
  children: ReactNode;
  currentView: string;
  onNavigate: (view: string) => void;
}

const roleIcons: Record<UserRole, React.ReactNode> = {
  admin: <Shield className="w-5 h-5" />,
  government: <Building2 className="w-5 h-5" />,
  rescue: <Truck className="w-5 h-5" />,
  volunteer: <Heart className="w-5 h-5" />,
  citizen: <Users className="w-5 h-5" />,
};

const roleColors: Record<UserRole, string> = {
  admin: 'bg-purple-500',
  government: 'bg-blue-500',
  rescue: 'bg-red-500',
  volunteer: 'bg-green-500',
  citizen: 'bg-amber-500',
};

const roleNavItems: Record<UserRole, { id: string; label: string; icon: React.ReactNode }[]> = {
  admin: [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'disasters', label: 'Disasters', icon: <AlertTriangle className="w-5 h-5" /> },
    { id: 'map', label: 'Live Map', icon: <Map className="w-5 h-5" /> },
    { id: 'resources', label: 'Resources', icon: <Package className="w-5 h-5" /> },
    { id: 'ai-decision', label: 'AI Decision Support', icon: <Brain className="w-5 h-5" /> },
    { id: 'evacuation', label: 'Evacuation Routes', icon: <Route className="w-5 h-5" /> },
    { id: 'shelters', label: 'Shelter Finder', icon: <Building2 className="w-5 h-5" /> },
    { id: 'satellite', label: 'Satellite Analysis', icon: <Satellite className="w-5 h-5" /> },
    { id: 'ambulance-dispatch', label: 'Ambulance Dispatch', icon: <Ambulance className="w-5 h-5" /> },
    { id: 'ambulance-tracking', label: 'Ambulance Tracking', icon: <Navigation className="w-5 h-5" /> },
    { id: 'ambulance-routing', label: 'Smart Routing', icon: <Activity className="w-5 h-5" /> },
    { id: 'hospital-availability', label: 'Hospital Availability', icon: <Building2 className="w-5 h-5" /> },
    { id: 'emergency-request', label: 'Emergency Request', icon: <Phone className="w-5 h-5" /> },
    { id: 'users', label: 'User Management', icon: <Users className="w-5 h-5" /> },
    { id: 'reports', label: 'Reports', icon: <FileText className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ],
  government: [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'disasters', label: 'Disaster Overview', icon: <AlertTriangle className="w-5 h-5" /> },
    { id: 'map', label: 'Live Map', icon: <Map className="w-5 h-5" /> },
    { id: 'resources', label: 'Resource Allocation', icon: <Package className="w-5 h-5" /> },
    { id: 'ai-decision', label: 'AI Decision Support', icon: <Brain className="w-5 h-5" /> },
    { id: 'evacuation', label: 'Evacuation Routes', icon: <Route className="w-5 h-5" /> },
    { id: 'satellite', label: 'Satellite Analysis', icon: <Satellite className="w-5 h-5" /> },
    { id: 'hospital-availability', label: 'Hospital Availability', icon: <Building2 className="w-5 h-5" /> },
    { id: 'reports', label: 'Analytics & Reports', icon: <FileText className="w-5 h-5" /> },
  ],
  rescue: [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'missions', label: 'Active Missions', icon: <Target className="w-5 h-5" /> },
    { id: 'map', label: 'Field Map', icon: <Map className="w-5 h-5" /> },
    { id: 'evacuation', label: 'Evacuation Routes', icon: <Route className="w-5 h-5" /> },
    { id: 'shelters', label: 'Shelter Finder', icon: <Building2 className="w-5 h-5" /> },
    { id: 'ambulance-dispatch', label: 'Ambulance Dispatch', icon: <Ambulance className="w-5 h-5" /> },
    { id: 'ambulance-tracking', label: 'Ambulance Tracking', icon: <Navigation className="w-5 h-5" /> },
    { id: 'ambulance-routing', label: 'Smart Routing', icon: <Activity className="w-5 h-5" /> },
    { id: 'hospital-availability', label: 'Hospital Availability', icon: <Building2 className="w-5 h-5" /> },
    { id: 'emergency-request', label: 'Emergency Request', icon: <Phone className="w-5 h-5" /> },
    { id: 'resources', label: 'Equipment', icon: <Package className="w-5 h-5" /> },
    { id: 'reports', label: 'Mission Reports', icon: <FileText className="w-5 h-5" /> },
  ],
  volunteer: [
    { id: 'dashboard', label: 'Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'tasks', label: 'Available Tasks', icon: <Target className="w-5 h-5" /> },
    { id: 'map', label: 'Area Map', icon: <Map className="w-5 h-5" /> },
    { id: 'shelters', label: 'Shelter Finder', icon: <Building2 className="w-5 h-5" /> },
    { id: 'emergency-request', label: 'Emergency Request', icon: <Phone className="w-5 h-5" /> },
    { id: 'reports', label: 'Submit Report', icon: <FileText className="w-5 h-5" /> },
  ],
  citizen: [
    { id: 'dashboard', label: 'Safety Dashboard', icon: <Home className="w-5 h-5" /> },
    { id: 'alerts', label: 'Alerts', icon: <AlertTriangle className="w-5 h-5" /> },
    { id: 'map', label: 'Safe Zones Map', icon: <Map className="w-5 h-5" /> },
    { id: 'evacuation', label: 'Evacuation Routes', icon: <Route className="w-5 h-5" /> },
    { id: 'shelters', label: 'Find Shelter', icon: <Building2 className="w-5 h-5" /> },
    { id: 'hospital-availability', label: 'Hospital Availability', icon: <Building2 className="w-5 h-5" /> },
    { id: 'emergency-request', label: 'Emergency Request', icon: <Phone className="w-5 h-5" /> },
    { id: 'reports', label: 'Report Incident', icon: <FileText className="w-5 h-5" /> },
  ],
};

export function Layout({ children, currentView, onNavigate }: LayoutProps) {
  const { currentUser, setSelectedRole, setCurrentUser, alerts } = useApp();
  const { language, setLanguage } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  if (!currentUser) return null;

  const navItems = roleNavItems[currentUser.role];
  const unreadAlerts = alerts.filter(a => !a.read && a.targetRoles.includes(currentUser.role));
  const currentLang = languages.find(l => l.code === language);

  const handleSwitchRole = () => {
    setCurrentUser(null);
    setSelectedRole(null);
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setCurrentUser(null);
    setSelectedRole(null);
    setShowLogoutConfirm(false);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-slate-800 border-r border-slate-700 z-50 transform transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">DisasterIQ</h1>
                <p className="text-xs text-slate-400">AI Prediction System</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentView === item.id
                    ? 'bg-red-500/20 text-red-400'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-slate-700">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 ${roleColors[currentUser.role]} rounded-full flex items-center justify-center text-white`}>
                {roleIcons[currentUser.role]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
                <p className="text-xs text-slate-400 capitalize">{currentUser.role}</p>
              </div>
            </div>
            <div className="space-y-2">
              <button
                onClick={handleSwitchRole}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors border border-slate-600"
              >
                <Users className="w-4 h-4" />
                Switch Role
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-slate-800/80 backdrop-blur border-b border-slate-700">
          <div className="flex items-center justify-between px-4 h-16">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1 lg:flex-none" />

            <div className="flex items-center gap-3">
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                  className="flex items-center gap-2 p-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Globe className="w-5 h-5" />
                  <span className="hidden sm:inline text-sm">{currentLang?.flag} {currentLang?.code.toUpperCase()}</span>
                </button>

                {showLanguageMenu && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
                    <div className="p-2 border-b border-slate-700">
                      <h3 className="text-sm font-medium text-white px-2">Select Language</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto p-1">
                      {languages.map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setShowLanguageMenu(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                            language === lang.code
                              ? 'bg-red-500/20 text-red-400'
                              : 'text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{lang.flag}</span>
                            <div className="text-left">
                              <div className="font-medium">{lang.name}</div>
                              <div className="text-xs text-slate-500">{lang.nativeName}</div>
                            </div>
                          </div>
                          {language === lang.code && (
                            <Check className="w-4 h-4 text-red-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Bell className="w-6 h-6" />
                  {unreadAlerts.length > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                      {unreadAlerts.length}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden">
                    <div className="p-3 border-b border-slate-700 flex items-center justify-between">
                      <h3 className="font-semibold text-white">Notifications</h3>
                      <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-white">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {alerts.filter(a => a.targetRoles.includes(currentUser.role)).slice(0, 5).map(alert => (
                        <div
                          key={alert.id}
                          className={`p-3 border-b border-slate-700/50 ${!alert.read ? 'bg-slate-700/30' : ''}`}
                        >
                          <div className="flex items-start gap-2">
                            <div
                              className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${
                                alert.severity === 'critical'
                                  ? 'bg-red-500'
                                  : alert.severity === 'danger'
                                  ? 'bg-orange-500'
                                  : alert.severity === 'warning'
                                  ? 'bg-yellow-500'
                                  : 'bg-blue-500'
                              }`}
                            />
                            <div>
                              <p className="text-sm font-medium text-white">{alert.title}</p>
                              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{alert.message}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">{children}</main>
      </div>

      {/* Language Menu Backdrop */}
      {showLanguageMenu && (
        <div className="fixed inset-0 z-40" onClick={() => setShowLanguageMenu(false)} />
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-500/20 rounded-full">
                <LogOut className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white text-center mb-2">Confirm Logout</h3>
              <p className="text-slate-400 text-center mb-6">
                Are you sure you want to logout? You will need to select your role again to access the system.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 bg-slate-700 hover:bg-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmLogout}
                  className="flex-1 px-4 py-3 rounded-xl text-sm font-medium text-white bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
