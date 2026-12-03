import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { PageHeader } from '../../components/PageHeader';
import { DataTable } from '../../components/DataTable';
import { SettingsModal } from '../../components/SettingsModal';
import { ConfirmDialog, ToggleSwitch } from '../components';
import type { User } from '../types';
import { mockUsers, mockTeams, mockShifts, getTeamName, getShiftName } from '../mock';

export const ManageUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'agent' as User['role'],
    teamId: '',
    shiftId: '',
    status: 'active' as User['status'],
  });

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      role: 'agent',
      teamId: '',
      shiftId: '',
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      teamId: user.teamId,
      shiftId: user.shiftId,
      status: user.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (user: User) => {
    setUserToDelete(user);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      setUsers(users.filter(u => u.id !== userToDelete.id));
      setUserToDelete(null);
    }
  };

  const handleSubmit = () => {
    if (editingUser) {
      // Update existing user
      setUsers(users.map(u =>
        u.id === editingUser.id
          ? { ...u, ...formData }
          : u
      ));
    } else {
      // Add new user
      const newUser: User = {
        id: `user-${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
      };
      setUsers([...users, newUser]);
    }
    setIsModalOpen(false);
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(u =>
      u.id === userId
        ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
        : u
    ));
  };

  const columns = [
    {
      key: 'name' as keyof User,
      label: 'User Name',
      render: (user: User) => (
        <div>
          <p className="font-medium">{user.firstName} {user.lastName}</p>
          <p className="text-xs text-gray-400">{user.email}</p>
        </div>
      ),
    },
    {
      key: 'role' as keyof User,
      label: 'Role',
      render: (user: User) => {
        const roleColors = {
          admin: 'bg-purple-500/20 text-purple-400',
          manager: 'bg-blue-500/20 text-blue-400',
          agent: 'bg-green-500/20 text-green-400',
        };
        return (
          <span className={`px-2 py-1 rounded text-xs font-medium ${roleColors[user.role]}`}>
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </span>
        );
      },
    },
    {
      key: 'teamId' as keyof User,
      label: 'Team',
      render: (user: User) => (
        <span className="text-sm">{getTeamName(user.teamId)}</span>
      ),
    },
    {
      key: 'shiftId' as keyof User,
      label: 'Shift',
      render: (user: User) => (
        <span className="text-sm">{getShiftName(user.shiftId)}</span>
      ),
    },
    {
      key: 'status' as keyof User,
      label: 'Status',
      render: (user: User) => (
        <ToggleSwitch
          checked={user.status === 'active'}
          onChange={() => handleToggleStatus(user.id)}
          label={user.status === 'active' ? 'Active' : 'Inactive'}
        />
      ),
    },
    {
      key: 'lastActive' as keyof User,
      label: 'Last Active',
      render: (user: User) => (
        <span className="text-sm text-gray-400">
          {new Date(user.lastActive).toLocaleDateString()}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Users"
        description="Add, edit, and manage user accounts"
        action={
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            Add User
          </button>
        }
      />

      <DataTable
        data={users}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <SettingsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingUser ? 'Edit User' : 'Add New User'}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="input-field"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="input-field"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="input-field"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              className="input-field"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value as User['role'] })}
            >
              <option value="agent" className="bg-dark-800 text-gray-100">Agent</option>
              <option value="manager" className="bg-dark-800 text-gray-100">Manager</option>
              <option value="admin" className="bg-dark-800 text-gray-100">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Team <span className="text-red-500">*</span>
            </label>
            <select
              className="input-field"
              value={formData.teamId}
              onChange={(e) => setFormData({ ...formData, teamId: e.target.value })}
            >
              <option value="" className="bg-dark-800 text-gray-100">Select Team</option>
              {mockTeams.map(team => (
                <option key={team.id} value={team.id} className="bg-dark-800 text-gray-100">
                  {team.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Shift <span className="text-red-500">*</span>
            </label>
            <select
              className="input-field"
              value={formData.shiftId}
              onChange={(e) => setFormData({ ...formData, shiftId: e.target.value })}
            >
              <option value="" className="bg-dark-800 text-gray-100">Select Shift</option>
              {mockShifts.map(shift => (
                <option key={shift.id} value={shift.id} className="bg-dark-800 text-gray-100">
                  {shift.name} ({shift.startTime} - {shift.endTime})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Status</label>
            <select
              className="input-field"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as User['status'] })}
            >
              <option value="active" className="bg-dark-800 text-gray-100">Active</option>
              <option value="inactive" className="bg-dark-800 text-gray-100">Inactive</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="btn-primary flex-1"
              disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.teamId || !formData.shiftId}
            >
              {editingUser ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        title="Delete User"
        message={`Are you sure you want to delete ${userToDelete?.firstName} ${userToDelete?.lastName}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
