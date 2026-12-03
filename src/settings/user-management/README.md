# User Management Module

## Overview

The User Management module provides comprehensive tools for managing users, teams, permissions, and work shifts within the CRM system. This module is integrated into the Settings section and follows the established architectural patterns.

## Features

### 1. Manage Users
- **User CRUD Operations**: Create, read, update, and delete user accounts
- **User Fields**:
  - First Name & Last Name
  - Email (unique identifier)
  - Role (Admin, Manager, Agent)
  - Team Assignment
  - Shift Assignment
  - Status (Active/Inactive)
- **Status Toggle**: Quick enable/disable user accounts
- **Last Active Tracking**: View when users were last active

### 2. Manage Teams
- **Team Organization**: Create and manage sales/support teams
- **Team Leader Assignment**: Assign managers/admins as team leaders
- **Member Management**: Multi-select team member assignment
- **Team Details**:
  - Team Name
  - Description
  - Team Leader
  - Member List

### 3. Profile Permissions
- **Role-Based Access Control (RBAC)**: Configure permissions per role
- **Permission Matrix**: Control access to 6 modules (Leads, Deals, Contacts, Activities, Reports, Settings)
- **Granular Permissions**: 4 action types per module:
  - View: Read access
  - Create: Add new records
  - Edit: Modify existing records
  - Delete: Remove records
- **Bulk Actions**: Select All / Clear All per module
- **Real-Time Summary**: View enabled permissions per role
- **Unsaved Changes Warning**: Prevents accidental loss of changes

### 4. Manage Shifts
- **Shift Scheduling**: Define work shifts with time ranges
- **Day Selection**: Configure which days each shift covers
- **Shift Details**:
  - Shift Name (e.g., Morning Shift, Evening Shift)
  - Start Time & End Time
  - Working Days (Monday-Sunday)

## Architecture

### File Structure
```
src/settings/user-management/
├── types/
│   └── index.ts              # TypeScript interfaces
├── mock/
│   └── index.ts              # Mock data & helper functions
├── components/
│   ├── ToggleSwitch.tsx      # Reusable toggle component
│   ├── ConfirmDialog.tsx     # Confirmation dialog
│   └── index.ts              # Component exports
├── pages/
│   ├── ManageUsersPage.tsx
│   ├── ManageTeamsPage.tsx
│   ├── ProfilePermissionsPage.tsx
│   ├── ManageShiftsPage.tsx
│   └── index.ts
└── README.md
```

### Type Definitions

#### User Interface
```typescript
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'manager' | 'agent';
  teamId: string;
  shiftId: string;
  status: 'active' | 'inactive';
  createdAt: string;
  lastActive: string;
}
```

#### Team Interface
```typescript
interface Team {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  memberIds: string[];
}
```

#### RolePermission Interface
```typescript
interface ModulePermissions {
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
}

interface RolePermission {
  role: 'admin' | 'manager' | 'agent';
  permissions: {
    leads: ModulePermissions;
    deals: ModulePermissions;
    contacts: ModulePermissions;
    activities: ModulePermissions;
    reports: ModulePermissions;
    settings: ModulePermissions;
  };
}
```

#### Shift Interface
```typescript
interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  days: string[];
}
```

## Components

### 1. ToggleSwitch
Reusable toggle switch component for status changes and permission toggles.

**Props:**
- `checked: boolean` - Toggle state
- `onChange: (checked: boolean) => void` - Change handler
- `label?: string` - Optional label text
- `disabled?: boolean` - Disable interaction

**Usage:**
```tsx
<ToggleSwitch
  checked={user.status === 'active'}
  onChange={() => handleToggleStatus(user.id)}
  label="Active"
/>
```

### 2. ConfirmDialog
Confirmation dialog for destructive actions (delete operations).

**Props:**
- `isOpen: boolean` - Dialog visibility
- `onClose: () => void` - Close handler
- `onConfirm: () => void` - Confirm action handler
- `title: string` - Dialog title
- `message: string` - Confirmation message
- `confirmText?: string` - Confirm button text (default: "Confirm")
- `cancelText?: string` - Cancel button text (default: "Cancel")
- `variant?: 'danger' | 'warning' | 'info'` - Visual variant (default: "danger")

**Usage:**
```tsx
<ConfirmDialog
  isOpen={isDeleteDialogOpen}
  onClose={() => setIsDeleteDialogOpen(false)}
  onConfirm={confirmDelete}
  title="Delete User"
  message="Are you sure you want to delete this user?"
  variant="danger"
/>
```

## Mock Data

The module includes comprehensive mock data for development and testing:

- **6 Mock Users**: Admin, 2 Managers, 3 Agents
- **3 Mock Teams**: Sales Team A, Sales Team B, Support Team
- **3 Role Permission Sets**: Full access for admin, most access for manager, limited for agent
- **3 Mock Shifts**: Morning (8 AM - 4 PM), Evening (2 PM - 10 PM), Weekend (9 AM - 5 PM)

### Helper Functions

```typescript
// Get user name by ID
getUserName(userId: string): string

// Get team name by ID
getTeamName(teamId: string): string

// Get shift name by ID
getShiftName(shiftId: string): string

// Get role display name
getRoleName(role: User['role']): string
```

## Integration

### Routing
User Management routes are nested under Settings:

```tsx
<Route path="settings" element={<SettingsLayout />}>
  <Route path="users/manage" element={<ManageUsersPage />} />
  <Route path="users/teams" element={<ManageTeamsPage />} />
  <Route path="users/permissions" element={<ProfilePermissionsPage />} />
  <Route path="users/shifts" element={<ManageShiftsPage />} />
</Route>
```

### Sidebar Navigation
The Settings sidebar includes a dedicated "User Management" section:
- Manage Users
- Manage Teams
- Profile Permissions
- Manage Shifts

### Shared Components
Reuses existing Settings components:
- `DataTable<T>` - Generic data table with CRUD actions
- `SettingsModal` - Modal for add/edit forms
- `PageHeader` - Consistent page headers with action buttons

## API Integration (Future)

When integrating with a backend API, replace mock data with API calls:

```typescript
// Example API integration
import { usersApi } from '@/api';

// Fetch users
const users = await usersApi.getAll();

// Create user
await usersApi.create(userData);

// Update user
await usersApi.update(userId, userData);

// Delete user
await usersApi.delete(userId);

// Toggle user status
await usersApi.updateStatus(userId, status);
```

## Permissions Logic

The permission system uses a matrix approach:

1. **Admin Role**: Full access to all modules and actions
2. **Manager Role**: View, create, and edit access; limited delete permissions
3. **Agent Role**: View access to most modules; create/edit limited to leads and activities

### Permission Check Example
```typescript
function canUserPerformAction(
  user: User,
  module: keyof RolePermissions['permissions'],
  action: keyof ModulePermissions
): boolean {
  const rolePerms = mockRolePermissions.find(p => p.role === user.role);
  return rolePerms?.permissions[module][action] ?? false;
}
```

## Best Practices

1. **Validation**: Always validate user input (email format, required fields)
2. **Confirmation Dialogs**: Use ConfirmDialog for all delete operations
3. **Status Toggles**: Prefer status toggle over delete for user accounts
4. **Team Dependencies**: Check team assignments before deleting teams
5. **Shift Dependencies**: Reassign users before deleting shifts
6. **Permission Changes**: Show unsaved changes warning
7. **Real-Time Feedback**: Update UI immediately after actions

## Testing Checklist

- [ ] Create new user with all fields
- [ ] Edit existing user
- [ ] Toggle user status
- [ ] Delete user with confirmation
- [ ] Create team with members
- [ ] Edit team and reassign members
- [ ] Delete team
- [ ] Toggle permissions for each role
- [ ] Save permission changes
- [ ] Create shift with day selection
- [ ] Edit shift timing
- [ ] Delete shift
- [ ] Test form validations
- [ ] Test error states
- [ ] Verify responsive design

## Future Enhancements

- [ ] User profile pictures/avatars
- [ ] Bulk user import (CSV)
- [ ] User activity logs
- [ ] Advanced permission templates
- [ ] Shift conflict detection
- [ ] Team performance metrics
- [ ] User invitation via email
- [ ] Two-factor authentication settings
- [ ] Role hierarchy visualization
- [ ] Shift swap/trade functionality

## Troubleshooting

### Issue: Changes not persisting
**Solution**: Ensure state updates use immutable patterns and trigger re-renders

### Issue: Team members not showing
**Solution**: Check that `mockUsers` is imported and user IDs match

### Issue: Permission matrix not updating
**Solution**: Verify `hasChanges` flag is set and Save button is clicked

### Issue: Select dropdowns have invisible options
**Solution**: Apply `bg-dark-800 text-gray-100` classes to option elements

## Support

For issues or questions about the User Management module:
1. Check this documentation
2. Review mock data in `mock/index.ts`
3. Inspect type definitions in `types/index.ts`
4. Test with provided mock data before API integration
