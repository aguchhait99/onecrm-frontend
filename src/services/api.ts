import type { Lead, Deal, Contact, Task, User, Activity, PipelineStage } from '../types';

// Mock data generators
export const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@techcorp.com',
    phone: '+1 555-0101',
    company: 'TechCorp Industries',
    status: 'qualified',
    value: 45000,
    assignedTo: 'John Doe',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    source: 'Website',
    pipelineStage: 'Warm Lead',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'mchen@innovate.io',
    phone: '+1 555-0102',
    company: 'Innovate Solutions',
    status: 'new',
    value: 78000,
    assignedTo: 'Jane Smith',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    source: 'Referral',
    pipelineStage: 'Open',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily@globaltech.com',
    phone: '+1 555-0103',
    company: 'Global Tech Partners',
    status: 'contacted',
    value: 125000,
    assignedTo: 'John Doe',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    source: 'LinkedIn',
    pipelineStage: 'Verified Contact',
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'dkim@startup.ai',
    phone: '+1 555-0104',
    company: 'StartupAI',
    status: 'new',
    value: 35000,
    assignedTo: 'Jane Smith',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    source: 'Cold Email',
    pipelineStage: 'Cold Lead',
    locked: true,
  },
];

export const mockDeals: Deal[] = [
  {
    id: '1',
    title: 'Enterprise Software License',
    value: 250000,
    stage: 'negotiation',
    company: 'TechCorp Industries',
    contact: 'Sarah Johnson',
    probability: 75,
    closeDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'John Doe',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Cloud Migration Project',
    value: 180000,
    stage: 'proposal',
    company: 'Innovate Solutions',
    contact: 'Michael Chen',
    probability: 60,
    closeDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'Jane Smith',
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Annual Support Contract',
    value: 95000,
    stage: 'qualification',
    company: 'Global Tech Partners',
    contact: 'Emily Rodriguez',
    probability: 50,
    closeDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'John Doe',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    title: 'AI Integration Package',
    value: 420000,
    stage: 'prospecting',
    company: 'StartupAI',
    contact: 'David Kim',
    probability: 30,
    closeDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'Jane Smith',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@techcorp.com',
    phone: '+1 555-0101',
    company: 'TechCorp Industries',
    position: 'VP of Technology',
    linkedDeals: ['1'],
    notes: 'Interested in enterprise solutions. Follow up next week.',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'mchen@innovate.io',
    phone: '+1 555-0102',
    company: 'Innovate Solutions',
    position: 'CTO',
    linkedDeals: ['2'],
    notes: 'Looking for cloud migration partners.',
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily@globaltech.com',
    phone: '+1 555-0103',
    company: 'Global Tech Partners',
    position: 'Director of Operations',
    linkedDeals: ['3'],
    notes: 'Requires 24/7 support coverage.',
    createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Follow up with Sarah Johnson',
    description: 'Discuss enterprise license pricing and implementation timeline',
    status: 'todo',
    priority: 'high',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'John Doe',
    relatedTo: { type: 'lead', id: '1' },
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Prepare proposal for Innovate Solutions',
    description: 'Create detailed cloud migration proposal with cost breakdown',
    status: 'in-progress',
    priority: 'high',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'Jane Smith',
    relatedTo: { type: 'deal', id: '2' },
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'Schedule demo for Global Tech',
    description: 'Set up product demo and Q&A session',
    status: 'todo',
    priority: 'medium',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: 'John Doe',
    relatedTo: { type: 'contact', id: '3' },
    createdAt: new Date().toISOString(),
  },
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'deal',
    action: 'moved Enterprise Software License to Negotiation',
    user: 'John Doe',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    type: 'lead',
    action: 'qualified lead from TechCorp Industries',
    user: 'John Doe',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    type: 'task',
    action: 'completed task: Send contract to client',
    user: 'Jane Smith',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    type: 'note',
    action: 'added note to Michael Chen contact',
    user: 'Jane Smith',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock API functions with delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Auth
  login: async (email: string, _password: string): Promise<{ user: User; token: string }> => {
    await delay(800);
    return {
      user: {
        _id: '1',
        id: '1',
        name: 'John Doe',
        email: email,
        role: 'Sales Manager',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      },
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  register: async (name: string, email: string, _password: string): Promise<{ user: User; token: string }> => {
    await delay(800);
    return {
      user: {
        _id: Date.now().toString(),
        id: Date.now().toString(),
        name,
        email,
        role: 'Sales Representative',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      },
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  // Leads
  getLeads: async (): Promise<Lead[]> => {
    await delay(500);
    return mockLeads;
  },

  createLead: async (lead: Partial<Lead>): Promise<Lead> => {
    await delay(500);
    return {
      id: Date.now().toString(),
      ...lead,
      createdAt: new Date().toISOString(),
    } as Lead;
  },

  updateLead: async (id: string, lead: Partial<Lead>): Promise<Lead> => {
    await delay(500);
    return { ...mockLeads.find(l => l.id === id)!, ...lead };
  },

  deleteLead: async (_id: string): Promise<void> => {
    await delay(500);
  },

  // Update lead pipeline stage
  updateLeadPipelineStage: async (id: string, stage: PipelineStage): Promise<Lead> => {
    await delay(500);
    // Simulate occasional API failure (10% chance) for testing error handling
    if (Math.random() < 0.1) {
      throw new Error('Failed to update pipeline stage');
    }
    const lead = mockLeads.find(l => l.id === id);
    if (!lead) {
      throw new Error('Lead not found');
    }
    return { ...lead, pipelineStage: stage };
  },

  // Deals
  getDeals: async (): Promise<Deal[]> => {
    await delay(500);
    return mockDeals;
  },

  createDeal: async (deal: Partial<Deal>): Promise<Deal> => {
    await delay(500);
    return {
      id: Date.now().toString(),
      ...deal,
      createdAt: new Date().toISOString(),
    } as Deal;
  },

  updateDeal: async (id: string, deal: Partial<Deal>): Promise<Deal> => {
    await delay(500);
    return { ...mockDeals.find(d => d.id === id)!, ...deal };
  },

  deleteDeal: async (_id: string): Promise<void> => {
    await delay(500);
  },

  // Contacts
  getContacts: async (): Promise<Contact[]> => {
    await delay(500);
    return mockContacts;
  },

  createContact: async (contact: Partial<Contact>): Promise<Contact> => {
    await delay(500);
    return {
      id: Date.now().toString(),
      ...contact,
      createdAt: new Date().toISOString(),
    } as Contact;
  },

  updateContact: async (id: string, contact: Partial<Contact>): Promise<Contact> => {
    await delay(500);
    return { ...mockContacts.find(c => c.id === id)!, ...contact };
  },

  deleteContact: async (_id: string): Promise<void> => {
    await delay(500);
  },

  // Tasks
  getTasks: async (): Promise<Task[]> => {
    await delay(500);
    return mockTasks;
  },

  createTask: async (task: Partial<Task>): Promise<Task> => {
    await delay(500);
    return {
      id: Date.now().toString(),
      ...task,
      createdAt: new Date().toISOString(),
    } as Task;
  },

  updateTask: async (id: string, task: Partial<Task>): Promise<Task> => {
    await delay(500);
    return { ...mockTasks.find(t => t.id === id)!, ...task };
  },

  deleteTask: async (_id: string): Promise<void> => {
    await delay(500);
  },

  // Activities
  getActivities: async (): Promise<Activity[]> => {
    await delay(500);
    return mockActivities;
  },
};
