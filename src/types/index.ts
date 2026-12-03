export interface User {
  _id: string;
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
}

export type PipelineStage = 'Open' | 'Verified Contact' | 'Warm Lead' | 'Cold Lead' | 'Follow Up';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'new' | 'contacted' | 'qualified' | 'lost';
  value: number;
  assignedTo: string;
  createdAt: string;
  source: string;
  pipelineStage: PipelineStage;
  locked?: boolean; // If true, prevents dragging
  // API fields for forms
  pipelineId?: string;
  stageId?: string;
  assignedToId?: string;
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
  company: string;
  contact: string;
  probability: number;
  closeDate: string;
  assignedTo: string;
  createdAt: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  avatar?: string;
  linkedDeals: string[];
  notes: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  assignedTo: string;
  relatedTo?: {
    type: 'lead' | 'deal' | 'contact';
    id: string;
  };
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'lead' | 'deal' | 'task' | 'note';
  action: string;
  user: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'call' | 'task' | 'reminder';
  attendees: string[];
  description?: string;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

export interface KPI {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
  icon: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  /** True while GET /auth/me is in-flight on app load */
  isVerifying: boolean;
  loading: boolean;
  error?: string;
}

export interface UIState {
  sidebarOpen: boolean;
  theme: 'dark' | 'light';
  isMobile: boolean;
}
