export type UserRole = 'admin' | 'government' | 'rescue' | 'volunteer' | 'citizen';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  location?: string;
  phone?: string;
}

export interface Disaster {
  id: string;
  type: 'earthquake' | 'flood' | 'hurricane' | 'wildfire' | 'tsunami' | 'tornado';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  coordinates: { lat: number; lng: number };
  predictedTime: string;
  probability: number;
  affectedPopulation: number;
  status: 'predicted' | 'active' | 'resolved';
  description: string;
  createdAt: string;
}

export interface Alert {
  id: string;
  disasterId: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'danger' | 'critical';
  targetRoles: UserRole[];
  createdAt: string;
  read: boolean;
}

export interface Resource {
  id: string;
  name: string;
  type: 'medical' | 'food' | 'shelter' | 'transport' | 'equipment' | 'personnel';
  quantity: number;
  location: string;
  status: 'available' | 'deployed' | 'reserved';
  assignedTo?: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  disasterId: string;
  assignedTeam: string[];
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  location: string;
  createdAt: string;
  completedAt?: string;
}

export interface VolunteerTask {
  id: string;
  title: string;
  description: string;
  location: string;
  requiredSkills: string[];
  volunteers: string[];
  maxVolunteers: number;
  status: 'open' | 'in-progress' | 'completed';
  startTime: string;
  endTime?: string;
}

export interface Report {
  id: string;
  type: 'incident' | 'resource' | 'damage' | 'rescue';
  title: string;
  description: string;
  location: string;
  reportedBy: string;
  status: 'pending' | 'verified' | 'resolved';
  images?: string[];
  createdAt: string;
}
