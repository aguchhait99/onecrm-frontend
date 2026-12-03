import type { User, Team, RolePermission, Shift } from '../types';

// ============================================
// User Mock Data
// ============================================

export const mockUsers: User[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    role: 'admin',
    teamId: '1',
    shiftId: '1',
    status: 'active',
    phone: '+1 (555) 123-4567',
    createdAt: '2024-01-15T10:00:00Z',
    lastActive: '2024-01-29T15:30:00Z',
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.j@company.com',
    role: 'manager',
    teamId: '1',
    shiftId: '1',
    status: 'active',
    phone: '+1 (555) 234-5678',
    createdAt: '2024-02-20T10:00:00Z',
    lastActive: '2024-01-29T14:15:00Z',
  },
  {
    id: '3',
    firstName: 'Mike',
    lastName: 'Chen',
    email: 'mike.chen@company.com',
    role: 'agent',
    teamId: '1',
    shiftId: '2',
    status: 'active',
    phone: '+1 (555) 345-6789',
    createdAt: '2024-03-10T10:00:00Z',
    lastActive: '2024-01-29T16:45:00Z',
  },
  {
    id: '4',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.d@company.com',
    role: 'agent',
    teamId: '2',
    shiftId: '1',
    status: 'active',
    phone: '+1 (555) 456-7890',
    createdAt: '2024-03-15T10:00:00Z',
    lastActive: '2024-01-29T13:20:00Z',
  },
  {
    id: '5',
    firstName: 'Robert',
    lastName: 'Wilson',
    email: 'robert.w@company.com',
    role: 'manager',
    teamId: '2',
    shiftId: '2',
    status: 'active',
    phone: '+1 (555) 567-8901',
    createdAt: '2024-04-01T10:00:00Z',
    lastActive: '2024-01-29T11:05:00Z',
  },
  {
    id: '6',
    firstName: 'Lisa',
    lastName: 'Anderson',
    email: 'lisa.a@company.com',
    role: 'agent',
    teamId: '2',
    shiftId: '1',
    status: 'inactive',
    phone: '+1 (555) 678-9012',
    createdAt: '2024-04-10T10:00:00Z',
    lastActive: '2024-01-25T09:00:00Z',
  },
];

// ============================================
// Team Mock Data
// ============================================

export const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Sales Team Alpha',
    description: 'Primary sales team handling enterprise clients',
    leaderId: '2',
    memberIds: ['1', '2', '3'],
    createdAt: '2024-01-01T10:00:00Z',
  },
  {
    id: '2',
    name: 'Sales Team Beta',
    description: 'Sales team focused on SMB segment',
    leaderId: '5',
    memberIds: ['4', '5', '6'],
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '3',
    name: 'Support Team',
    description: 'Customer support and success team',
    memberIds: [],
    createdAt: '2024-02-01T10:00:00Z',
  },
];

// ============================================
// Permissions Mock Data
// ============================================

export const mockRolePermissions: RolePermission[] = [
  {
    role: 'admin',
    permissions: {
      leads: { view: true, create: true, edit: true, delete: true },
      contacts: { view: true, create: true, edit: true, delete: true },
      deals: { view: true, create: true, edit: true, delete: true },
      activities: { view: true, create: true, edit: true, delete: true },
      reports: { view: true, create: true, edit: true, delete: true },
      settings: { view: true, create: true, edit: true, delete: true },
      analytics: { view: true, create: true, edit: true, delete: true },
    },
  },
  {
    role: 'manager',
    permissions: {
      leads: { view: true, create: true, edit: true, delete: true },
      contacts: { view: true, create: true, edit: true, delete: true },
      deals: { view: true, create: true, edit: true, delete: true },
      activities: { view: true, create: true, edit: true, delete: true },
      reports: { view: true, create: true, edit: false, delete: false },
      settings: { view: true, create: false, edit: false, delete: false },
      analytics: { view: true, create: false, edit: false, delete: false },
    },
  },
  {
    role: 'agent',
    permissions: {
      leads: { view: true, create: true, edit: true, delete: false },
      contacts: { view: true, create: true, edit: true, delete: false },
      deals: { view: true, create: true, edit: true, delete: false },
      activities: { view: true, create: true, edit: true, delete: false },
      reports: { view: true, create: false, edit: false, delete: false },
      settings: { view: false, create: false, edit: false, delete: false },
      analytics: { view: false, create: false, edit: false, delete: false },
    },
  },
];

// ============================================
// Shift Mock Data
// ============================================

export const mockShifts: Shift[] = [
  {
    id: '1',
    name: 'Morning Shift',
    startTime: '08:00',
    endTime: '16:00',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    description: 'Standard morning shift for sales team',
  },
  {
    id: '2',
    name: 'Evening Shift',
    startTime: '14:00',
    endTime: '22:00',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    description: 'Evening shift for extended coverage',
  },
  {
    id: '3',
    name: 'Weekend Shift',
    startTime: '09:00',
    endTime: '17:00',
    days: ['saturday', 'sunday'],
    description: 'Weekend coverage shift',
  },
];

// ============================================
// Helper Functions
// ============================================

export const getRoleName = (role: string): string => {
  const roles: { [key: string]: string } = {
    admin: 'Administrator',
    manager: 'Manager',
    agent: 'Agent',
  };
  return roles[role] || role;
};

export const getTeamName = (teamId: string | undefined): string => {
  if (!teamId) return 'No Team';
  const team = mockTeams.find(t => t.id === teamId);
  return team?.name || 'Unknown Team';
};

export const getShiftName = (shiftId: string | undefined): string => {
  if (!shiftId) return 'No Shift';
  const shift = mockShifts.find(s => s.id === shiftId);
  return shift?.name || 'Unknown Shift';
};

export const getUserName = (userId: string | undefined): string => {
  if (!userId) return 'Unassigned';
  const user = mockUsers.find(u => u.id === userId);
  return user ? `${user.firstName} ${user.lastName}` : 'Unknown User';
};
