# User Management Quick Start Guide

## Overview
This guide helps you quickly navigate and use the User Management features in your CRM Settings.

## Accessing User Management

1. Navigate to **Settings** from the main sidebar
2. In the Settings sidebar, scroll to the **User Management** section
3. Choose from 4 available pages:
   - **Manage Users** - User accounts management
   - **Manage Teams** - Team organization
   - **Profile Permissions** - Role-based access control
   - **Manage Shifts** - Work schedule management

## Quick Tasks

### 1. Add a New User

**Steps:**
1. Go to **Settings > User Management > Manage Users**
2. Click the **"Add User"** button (top right)
3. Fill in the form:
   - First Name & Last Name
   - Email address
   - Select Role (Admin/Manager/Agent)
   - Assign to a Team
   - Assign a Shift
   - Set Status (Active/Inactive)
4. Click **"Save"**

**Tips:**
- Email must be unique
- All fields marked with * are required
- You can toggle status later without editing

### 2. Create a Team

**Steps:**
1. Go to **Settings > User Management > Manage Teams**
2. Click **"Add Team"**
3. Enter team details:
   - Team Name (e.g., "Sales Team A")
   - Description (optional)
   - Select Team Leader (must be Manager or Admin)
   - Check users to add as members
4. Click **"Save"**

**Tips:**
- Only Managers and Admins can be team leaders
- You can add/remove members anytime by editing
- Member count is shown in the teams table

### 3. Configure Role Permissions

**Steps:**
1. Go to **Settings > User Management > Profile Permissions**
2. Select a role to configure (Admin/Manager/Agent)
3. Check/uncheck permissions for each module:
   - **View** - Can see records
   - **Create** - Can add new records
   - **Edit** - Can modify records
   - **Delete** - Can remove records
4. Use **"Select All"** / **"Clear All"** for quick setup
5. Click **"Save Changes"** when done

**Tips:**
- Changes apply to all users with that role
- Permission summary shows enabled actions
- Unsaved changes are highlighted

### 4. Set Up Work Shifts

**Steps:**
1. Go to **Settings > User Management > Manage Shifts**
2. Click **"Add Shift"**
3. Enter shift information:
   - Shift Name (e.g., "Morning Shift")
   - Start Time & End Time
   - Select Working Days (Monday-Sunday)
4. Click **"Save"**

**Tips:**
- Users are assigned shifts when creating/editing their profile
- Multiple shifts can cover the same days
- Shifts show day abbreviations in the table (Mon, Tue, etc.)

## Common Workflows

### Onboarding a New Team Member

1. **Create Shift** (if needed): Settings > Shifts > Add Shift
2. **Create Team** (if needed): Settings > Teams > Add Team
3. **Add User**: Settings > Manage Users > Add User
   - Fill personal details
   - Assign to team and shift
   - Set role and status

### Reorganizing Teams

1. Go to **Settings > Manage Teams**
2. Click **Edit** (pencil icon) on the team
3. Modify team leader or members
4. Save changes

### Adjusting User Permissions

1. Go to **Settings > Profile Permissions**
2. Select the role (Admin/Manager/Agent)
3. Update permission checkboxes
4. **Save Changes**

### Deactivating a User

1. Go to **Settings > Manage Users**
2. Find the user in the table
3. Toggle their **Status** switch to Inactive
4. User is immediately deactivated (no save needed)

## Permission Matrix Reference

### Default Permissions

| Module     | Admin       | Manager     | Agent       |
|-----------|-------------|-------------|-------------|
| Leads     | All Actions | View/Create/Edit | View/Create |
| Deals     | All Actions | View/Create/Edit | View        |
| Contacts  | All Actions | View/Create/Edit | View/Create |
| Activities| All Actions | All Actions  | View/Create |
| Reports   | All Actions | View         | View        |
| Settings  | All Actions | View         | No Access   |

*All Actions = View, Create, Edit, Delete*

## Data Table Actions

Every data table includes these actions:

- **Edit** (Pencil icon): Modify existing record
- **Delete** (Trash icon): Remove record (with confirmation)
- **Toggle Status** (Users only): Enable/disable user account

## Form Validation

Forms validate the following:

- **Required Fields**: Marked with red asterisk (*)
- **Email Format**: Must be valid email
- **Unique Emails**: No duplicate user emails
- **Day Selection** (Shifts): At least one day required
- **Member Assignment** (Teams): Optional but shown in summary

## Keyboard Shortcuts

- **Escape**: Close modal/dialog
- **Enter**: Submit form (when in input field)
- **Tab**: Navigate between form fields

## Visual Indicators

### Role Colors
- **Admin**: Purple badge
- **Manager**: Blue badge
- **Agent**: Green badge

### Status
- **Active**: Green toggle (enabled)
- **Inactive**: Gray toggle (disabled)

### Unsaved Changes
- Yellow warning banner appears
- "Save Changes" button becomes prominent

## Troubleshooting

### Problem: Can't see team members in user list
**Solution**: Members are shown as count in Teams table. Click Edit to see/modify members.

### Problem: Shift days not showing correctly
**Solution**: Days appear as 3-letter abbreviations (Mon, Tue, Wed, etc.). Check Edit form for full details.

### Problem: Permission changes not saved
**Solution**: Must click "Save Changes" button after modifying permissions. Look for yellow warning if unsaved.

### Problem: Can't delete user/team/shift
**Solution**: Click Delete icon, then confirm in the dialog. Check if any dependencies exist.

### Problem: Select dropdown options not visible
**Solution**: Already fixed with dark theme styling. If issue persists, check browser compatibility.

## Mock Data Included

The module includes sample data for testing:

- **6 Users**: 1 Admin, 2 Managers, 3 Agents
- **3 Teams**: Sales Team A, Sales Team B, Support Team
- **3 Shifts**: Morning, Evening, Weekend

Feel free to edit or delete these to create your own.

## Next Steps

1. **Review Current Users**: Check the pre-populated mock users
2. **Configure Permissions**: Set up roles based on your needs
3. **Create Teams**: Organize users into teams
4. **Set Up Shifts**: Define work schedules
5. **Add Real Users**: Replace mock data with actual team members

## API Integration Notes

Currently using mock data (client-side only). To integrate with backend:

1. Replace mock imports with API calls
2. Add loading states during API requests
3. Handle API errors with try-catch
4. Add success/error notifications
5. Implement pagination for large datasets

See [README.md](./README.md) for detailed API integration guide.

## Additional Resources

- **Full Documentation**: `src/settings/user-management/README.md`
- **Type Definitions**: `src/settings/user-management/types/index.ts`
- **Mock Data**: `src/settings/user-management/mock/index.ts`
- **Components**: `src/settings/user-management/components/`

---

**Need Help?** Review the main README or check the inline comments in the component files.
