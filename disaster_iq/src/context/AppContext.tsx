import { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole, Disaster, Alert, Resource, Mission, VolunteerTask, Report } from '../types';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  selectedRole: UserRole | null;
  setSelectedRole: (role: UserRole | null) => void;
  disasters: Disaster[];
  alerts: Alert[];
  resources: Resource[];
  missions: Mission[];
  volunteerTasks: VolunteerTask[];
  reports: Report[];
  addReport: (report: Report) => void;
  updateMissionStatus: (id: string, status: Mission['status']) => void;
  markAlertRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock data
const mockDisasters: Disaster[] = [
  {
    id: '1',
    type: 'earthquake',
    severity: 'high',
    location: 'San Francisco, CA',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    predictedTime: '2024-01-15T14:30:00Z',
    probability: 78,
    affectedPopulation: 850000,
    status: 'predicted',
    description: 'AI models predict a magnitude 6.2 earthquake based on seismic activity patterns.',
    createdAt: '2024-01-14T10:00:00Z',
  },
  {
    id: '2',
    type: 'flood',
    severity: 'critical',
    location: 'Houston, TX',
    coordinates: { lat: 29.7604, lng: -95.3698 },
    predictedTime: '2024-01-16T08:00:00Z',
    probability: 92,
    affectedPopulation: 1200000,
    status: 'active',
    description: 'Severe flooding expected due to heavy rainfall and dam overflow risk.',
    createdAt: '2024-01-13T15:00:00Z',
  },
  {
    id: '3',
    type: 'hurricane',
    severity: 'critical',
    location: 'Miami, FL',
    coordinates: { lat: 25.7617, lng: -80.1918 },
    predictedTime: '2024-01-18T00:00:00Z',
    probability: 85,
    affectedPopulation: 2500000,
    status: 'predicted',
    description: 'Category 4 hurricane approaching Florida coast. Evacuation recommended.',
    createdAt: '2024-01-14T08:00:00Z',
  },
  {
    id: '4',
    type: 'wildfire',
    severity: 'high',
    location: 'Los Angeles, CA',
    coordinates: { lat: 34.0522, lng: -118.2437 },
    predictedTime: '2024-01-15T18:00:00Z',
    probability: 70,
    affectedPopulation: 450000,
    status: 'active',
    description: 'Wildfire spreading due to dry conditions and high winds.',
    createdAt: '2024-01-14T12:00:00Z',
  },
  {
    id: '5',
    type: 'tornado',
    severity: 'medium',
    location: 'Oklahoma City, OK',
    coordinates: { lat: 35.4676, lng: -97.5164 },
    predictedTime: '2024-01-15T20:00:00Z',
    probability: 65,
    affectedPopulation: 180000,
    status: 'predicted',
    description: 'Tornado watch issued based on atmospheric conditions.',
    createdAt: '2024-01-14T16:00:00Z',
  },
];

const mockAlerts: Alert[] = [
  {
    id: '1',
    disasterId: '2',
    title: 'CRITICAL: Flood Warning - Houston',
    message: 'Immediate evacuation required for zones A, B, and C. Shelters are open at designated locations.',
    severity: 'critical',
    targetRoles: ['admin', 'government', 'rescue', 'volunteer', 'citizen'],
    createdAt: '2024-01-14T10:30:00Z',
    read: false,
  },
  {
    id: '2',
    disasterId: '3',
    title: 'Hurricane Approaching - Miami',
    message: 'Category 4 hurricane expected to make landfall within 72 hours. Begin preparations immediately.',
    severity: 'danger',
    targetRoles: ['admin', 'government', 'rescue', 'volunteer', 'citizen'],
    createdAt: '2024-01-14T09:00:00Z',
    read: false,
  },
  {
    id: '3',
    disasterId: '1',
    title: 'Earthquake Risk Alert',
    message: 'Elevated seismic activity detected. Review emergency procedures.',
    severity: 'warning',
    targetRoles: ['admin', 'government', 'rescue'],
    createdAt: '2024-01-14T08:00:00Z',
    read: true,
  },
];

const mockResources: Resource[] = [
  { id: '1', name: 'Medical Supplies Kit', type: 'medical', quantity: 500, location: 'Houston Central Warehouse', status: 'available' },
  { id: '2', name: 'Emergency Food Packages', type: 'food', quantity: 2000, location: 'Houston Relief Center', status: 'deployed' },
  { id: '3', name: 'Rescue Boats', type: 'transport', quantity: 45, location: 'Houston Marina', status: 'deployed' },
  { id: '4', name: 'Portable Shelters', type: 'shelter', quantity: 150, location: 'Miami Stadium', status: 'reserved' },
  { id: '5', name: 'First Aid Personnel', type: 'personnel', quantity: 200, location: 'Various', status: 'available' },
  { id: '6', name: 'Heavy Equipment', type: 'equipment', quantity: 30, location: 'LA Fire Station', status: 'available' },
];

const mockMissions: Mission[] = [
  {
    id: '1',
    title: 'Evacuation Zone A - Houston',
    description: 'Evacuate residents from flood zone A to designated shelters.',
    disasterId: '2',
    assignedTeam: ['rescue-team-1', 'rescue-team-2'],
    status: 'in-progress',
    priority: 'urgent',
    location: 'Houston Zone A',
    createdAt: '2024-01-14T11:00:00Z',
  },
  {
    id: '2',
    title: 'Medical Supply Distribution',
    description: 'Distribute medical supplies to affected areas.',
    disasterId: '2',
    assignedTeam: ['rescue-team-3'],
    status: 'pending',
    priority: 'high',
    location: 'Houston Relief Centers',
    createdAt: '2024-01-14T12:00:00Z',
  },
  {
    id: '3',
    title: 'Search and Rescue - Sector 5',
    description: 'Search for stranded residents in flooded sector 5.',
    disasterId: '2',
    assignedTeam: ['rescue-team-4', 'rescue-team-5'],
    status: 'in-progress',
    priority: 'urgent',
    location: 'Houston Sector 5',
    createdAt: '2024-01-14T13:00:00Z',
  },
];

const mockVolunteerTasks: VolunteerTask[] = [
  {
    id: '1',
    title: 'Shelter Support - Houston Convention Center',
    description: 'Help manage evacuee check-in and distribute supplies.',
    location: 'Houston Convention Center',
    requiredSkills: ['communication', 'organization'],
    volunteers: ['vol-1', 'vol-2', 'vol-3'],
    maxVolunteers: 20,
    status: 'in-progress',
    startTime: '2024-01-14T14:00:00Z',
  },
  {
    id: '2',
    title: 'Food Distribution',
    description: 'Help distribute food packages to affected families.',
    location: 'Houston Community Center',
    requiredSkills: ['physical fitness'],
    volunteers: ['vol-4', 'vol-5'],
    maxVolunteers: 15,
    status: 'open',
    startTime: '2024-01-15T08:00:00Z',
  },
  {
    id: '3',
    title: 'Medical Assistance Support',
    description: 'Assist medical personnel with non-clinical tasks.',
    location: 'Houston Medical Camp',
    requiredSkills: ['first aid', 'communication'],
    volunteers: ['vol-6'],
    maxVolunteers: 10,
    status: 'open',
    startTime: '2024-01-15T06:00:00Z',
  },
];

const mockReports: Report[] = [
  {
    id: '1',
    type: 'incident',
    title: 'Road Blocked - Main Street',
    description: 'Fallen trees blocking main evacuation route.',
    location: 'Main Street & 5th Ave, Houston',
    reportedBy: 'citizen-1',
    status: 'verified',
    createdAt: '2024-01-14T11:30:00Z',
  },
  {
    id: '2',
    type: 'rescue',
    title: 'Family Stranded on Roof',
    description: 'Family of 4 stranded on roof due to rising water levels.',
    location: '123 Oak Lane, Houston',
    reportedBy: 'citizen-2',
    status: 'pending',
    createdAt: '2024-01-14T12:15:00Z',
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [disasters] = useState<Disaster[]>(mockDisasters);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [resources] = useState<Resource[]>(mockResources);
  const [missions, setMissions] = useState<Mission[]>(mockMissions);
  const [volunteerTasks] = useState<VolunteerTask[]>(mockVolunteerTasks);
  const [reports, setReports] = useState<Report[]>(mockReports);

  const addReport = (report: Report) => {
    setReports(prev => [report, ...prev]);
  };

  const updateMissionStatus = (id: string, status: Mission['status']) => {
    setMissions(prev =>
      prev.map(m => (m.id === id ? { ...m, status, completedAt: status === 'completed' ? new Date().toISOString() : undefined } : m))
    );
  };

  const markAlertRead = (id: string) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, read: true } : a)));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        selectedRole,
        setSelectedRole,
        disasters,
        alerts,
        resources,
        missions,
        volunteerTasks,
        reports,
        addReport,
        updateMissionStatus,
        markAlertRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
