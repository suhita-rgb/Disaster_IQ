import { useState } from 'react';
import { Bell, Shield, Globe, Palette, Save } from 'lucide-react';

export function SettingsView() {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sms: false,
      criticalOnly: false,
    },
    display: {
      darkMode: true,
      compactView: false,
      showMap: true,
    },
    alerts: {
      earthquakes: true,
      floods: true,
      hurricanes: true,
      wildfires: true,
      tsunamis: true,
      tornados: true,
    },
  });

  const handleToggle = (category: string, key: string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: !prev[category as keyof typeof prev][key as keyof (typeof prev)[keyof typeof prev]],
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-slate-400">Configure your DisasterIQ preferences</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors">
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Notifications</h2>
              <p className="text-sm text-slate-400">Choose how you want to be notified</p>
            </div>
          </div>
          <div className="space-y-4">
            <ToggleOption
              label="Email Notifications"
              description="Receive alerts via email"
              checked={settings.notifications.email}
              onChange={() => handleToggle('notifications', 'email')}
            />
            <ToggleOption
              label="Push Notifications"
              description="Browser and mobile push alerts"
              checked={settings.notifications.push}
              onChange={() => handleToggle('notifications', 'push')}
            />
            <ToggleOption
              label="SMS Alerts"
              description="Text message notifications"
              checked={settings.notifications.sms}
              onChange={() => handleToggle('notifications', 'sms')}
            />
            <ToggleOption
              label="Critical Alerts Only"
              description="Only notify for critical emergencies"
              checked={settings.notifications.criticalOnly}
              onChange={() => handleToggle('notifications', 'criticalOnly')}
            />
          </div>
        </div>

        {/* Alert Types */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Alert Types</h2>
              <p className="text-sm text-slate-400">Select disaster types to monitor</p>
            </div>
          </div>
          <div className="space-y-4">
            <ToggleOption
              label="🌍 Earthquakes"
              description="Seismic activity alerts"
              checked={settings.alerts.earthquakes}
              onChange={() => handleToggle('alerts', 'earthquakes')}
            />
            <ToggleOption
              label="🌊 Floods"
              description="Flooding and water level alerts"
              checked={settings.alerts.floods}
              onChange={() => handleToggle('alerts', 'floods')}
            />
            <ToggleOption
              label="🌀 Hurricanes"
              description="Tropical storm warnings"
              checked={settings.alerts.hurricanes}
              onChange={() => handleToggle('alerts', 'hurricanes')}
            />
            <ToggleOption
              label="🔥 Wildfires"
              description="Fire danger and evacuation alerts"
              checked={settings.alerts.wildfires}
              onChange={() => handleToggle('alerts', 'wildfires')}
            />
            <ToggleOption
              label="🌊 Tsunamis"
              description="Ocean surge warnings"
              checked={settings.alerts.tsunamis}
              onChange={() => handleToggle('alerts', 'tsunamis')}
            />
            <ToggleOption
              label="🌪️ Tornados"
              description="Tornado watch and warnings"
              checked={settings.alerts.tornados}
              onChange={() => handleToggle('alerts', 'tornados')}
            />
          </div>
        </div>

        {/* Display Settings */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Palette className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Display</h2>
              <p className="text-sm text-slate-400">Customize your interface</p>
            </div>
          </div>
          <div className="space-y-4">
            <ToggleOption
              label="Dark Mode"
              description="Use dark theme (recommended)"
              checked={settings.display.darkMode}
              onChange={() => handleToggle('display', 'darkMode')}
            />
            <ToggleOption
              label="Compact View"
              description="Reduce spacing for more content"
              checked={settings.display.compactView}
              onChange={() => handleToggle('display', 'compactView')}
            />
            <ToggleOption
              label="Show Map by Default"
              description="Display live map on dashboard"
              checked={settings.display.showMap}
              onChange={() => handleToggle('display', 'showMap')}
            />
          </div>
        </div>

        {/* Location Settings */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Location</h2>
              <p className="text-sm text-slate-400">Set your monitored areas</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Primary Location</label>
              <input
                type="text"
                defaultValue="Houston, TX"
                className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Alert Radius</label>
              <select className="w-full px-4 py-2.5 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-red-500">
                <option>25 miles</option>
                <option>50 miles</option>
                <option>100 miles</option>
                <option>250 miles</option>
                <option>500 miles</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Additional Locations</label>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-slate-700 rounded-lg text-sm text-slate-300 flex items-center gap-2">
                  Miami, FL
                  <button className="text-slate-400 hover:text-red-400">×</button>
                </span>
                <span className="px-3 py-1.5 bg-slate-700 rounded-lg text-sm text-slate-300 flex items-center gap-2">
                  San Francisco, CA
                  <button className="text-slate-400 hover:text-red-400">×</button>
                </span>
                <button className="px-3 py-1.5 border border-dashed border-slate-600 rounded-lg text-sm text-slate-400 hover:border-slate-500 hover:text-slate-300 transition-colors">
                  + Add Location
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleOption({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative w-11 h-6 rounded-full transition-colors ${
          checked ? 'bg-red-500' : 'bg-slate-600'
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </div>
  );
}
