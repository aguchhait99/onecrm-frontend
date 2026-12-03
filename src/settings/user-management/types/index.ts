// ============================================
// User Management Types
// ============================================

// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  teamId: string;
  shiftId: string;
  status: 'active' | 'inactive';
  phone?: string;
  avatar?: string;
  createdAt: string;
  lastActive: string;
}

export type UserRole = 'admin' | 'manager' | 'agent';

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  teamId?: string;
  shiftId?: string;
  phone?: string;
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {
  status?: 'active' | 'inactive';
}

// Team Types
export interface Team {
  id: string;
  name: string;
  description?: string;
  leaderId?: string;
  memberIds: string[];
  createdAt: string;
}

export interface CreateTeamRequest {
  name: string;
  description?: string;
  leaderId?: string;
}

// Permission Types
export type PermissionModule = 'leads' | 'contacts' | 'deals' | 'reports' | 'settings' | 'analytics' | 'activities';

export type PermissionAction = 'view' | 'create' | 'edit' | 'delete';

export interface RolePermission {
  name: UserRole;
  permissions: {
    [key in PermissionModule]: {
      [key in PermissionAction]: boolean;
    };
  };
}

export interface PermissionMatrix {
  [key: string]: RolePermission;
}

// Shift Types
export interface Shift {
  id: string;
  name: string;
  startTime: string; // Format: "HH:mm" (24-hour)
  endTime: string;
  days: DayOfWeek[];
  description?: string;
}

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface CreateShiftRequest {
  name: string;
  startTime: string;
  endTime: string;
  days: DayOfWeek[];
  description?: string;
}

// UI Helper Types
export interface SelectOption {
  value: string;
  label: string;
}
