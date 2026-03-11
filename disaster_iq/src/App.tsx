import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { RoleSelector } from './components/RoleSelector';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { DisastersView } from './components/DisastersView';
import { MapView } from './components/MapView';
import { ResourcesView } from './components/ResourcesView';
import { MissionsView } from './components/MissionsView';
import { VolunteerTasksView } from './components/VolunteerTasksView';
import { ReportsView } from './components/ReportsView';
import { AlertsView } from './components/AlertsView';
import { UsersView } from './components/UsersView';
import { SettingsView } from './components/SettingsView';
import { AIDecisionSupport } from './components/AIDecisionSupport';
import { EvacuationRoutes } from './components/EvacuationRoutes';
import { ShelterFinder } from './components/ShelterFinder';
import { SatelliteAnalysis } from './components/SatelliteAnalysis';
import AmbulanceDispatch from './components/AmbulanceDispatch';
import AmbulanceLiveTracking from './components/AmbulanceLiveTracking';
import SmartAmbulanceRouting from './components/SmartAmbulanceRouting';
import HospitalAvailability from './components/HospitalAvailability';
import EmergencyMedicalRequest from './components/EmergencyMedicalRequest';

function AppContent() {
  const { selectedRole, currentUser } = useApp();
  const [currentView, setCurrentView] = useState('dashboard');

  if (!selectedRole || !currentUser) {
    return <RoleSelector />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'disasters':
        return <DisastersView />;
      case 'map':
        return <MapView />;
      case 'resources':
        return <ResourcesView />;
      case 'missions':
        return <MissionsView />;
      case 'tasks':
        return <VolunteerTasksView />;
      case 'reports':
        return <ReportsView />;
      case 'alerts':
        return <AlertsView />;
      case 'users':
        return <UsersView />;
      case 'settings':
        return <SettingsView />;
      case 'ai-decision':
        return <AIDecisionSupport />;
      case 'evacuation':
        return <EvacuationRoutes />;
      case 'shelters':
        return <ShelterFinder />;
      case 'satellite':
        return <SatelliteAnalysis />;
      case 'ambulance-dispatch':
        return <AmbulanceDispatch />;
      case 'ambulance-tracking':
        return <AmbulanceLiveTracking />;
      case 'ambulance-routing':
        return <SmartAmbulanceRouting />;
      case 'hospital-availability':
        return <HospitalAvailability />;
      case 'emergency-request':
        return <EmergencyMedicalRequest />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
