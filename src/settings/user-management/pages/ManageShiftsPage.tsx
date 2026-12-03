import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { PageHeader } from '../../components/PageHeader';
import { DataTable } from '../../components/DataTable';
import { SettingsModal } from '../../components/SettingsModal';
import { ConfirmDialog } from '../components';
import type { Shift, DayOfWeek } from '../types';
import { mockShifts } from '../mock';

const DAYS_OF_WEEK: Array<{ key: DayOfWeek; label: string }> = [
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
  { key: 'sunday', label: 'Sunday' },
];

export const ManageShiftsPage: React.FC = () => {
  const [shifts, setShifts] = useState<Shift[]>(mockShifts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);
  const [shiftToDelete, setShiftToDelete] = useState<Shift | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    startTime: '',
    endTime: '',
    days: [] as DayOfWeek[],
  });

  const handleAdd = () => {
    setEditingShift(null);
    setFormData({
      name: '',
      startTime: '',
      endTime: '',
      days: [],
    });
    setIsModalOpen(true);
  };

  const handleEdit = (shift: Shift) => {
    setEditingShift(shift);
    setFormData({
      name: shift.name,
      startTime: shift.startTime,
      endTime: shift.endTime,
      days: shift.days,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (shift: Shift) => {
    setShiftToDelete(shift);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (shiftToDelete) {
      setShifts(shifts.filter(s => s.id !== shiftToDelete.id));
      setShiftToDelete(null);
    }
  };

  const handleSubmit = () => {
    if (editingShift) {
      // Update existing shift
      setShifts(shifts.map(s =>
        s.id === editingShift.id
          ? { ...s, ...formData }
          : s
      ));
    } else {
      // Add new shift
      const newShift: Shift = {
        id: `shift-${Date.now()}`,
        ...formData,
      };
      setShifts([...shifts, newShift]);
    }
    setIsModalOpen(false);
  };

  const handleToggleDay = (day: DayOfWeek) => {
    setFormData(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day],
    }));
  };

  const columns = [
    {
      key: 'name' as keyof Shift,
      label: 'Shift Name',
      render: (shift: Shift) => (
        <span className="font-medium">{shift.name}</span>
      ),
    },
    {
      key: 'startTime' as keyof Shift,
      label: 'Time Range',
      render: (shift: Shift) => (
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-gray-400" />
          <span>{shift.startTime} - {shift.endTime}</span>
        </div>
      ),
    },
    {
      key: 'days' as keyof Shift,
      label: 'Days',
      render: (shift: Shift) => (
        <div className="flex flex-wrap gap-1">
          {shift.days.map(day => (
            <span
              key={day}
              className="px-2 py-1 rounded text-xs bg-primary-500/20 text-primary-400"
            >
              {day.substring(0, 3)}
            </span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Shifts"
        description="Define work shifts and schedules"
        action={
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Add Shift
          </button>
        }
      />

      <DataTable
        data={shifts}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <SettingsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingShift ? 'Edit Shift' : 'Add New Shift'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Shift Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="input-field"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Morning Shift"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Start Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                className="input-field"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                End Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                className="input-field"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">
              Working Days <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {DAYS_OF_WEEK.map(day => (
                <label
                  key={day.key}
                  className="flex items-center gap-3 p-3 rounded glass-card hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={formData.days.includes(day.key)}
                    onChange={() => handleToggleDay(day.key)}
                    className="w-4 h-4 accent-primary-500"
                  />
                  <span className="text-sm">{day.label}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {formData.days.length} day(s) selected
            </p>
          </div>

          {formData.days.length === 0 && (
            <div className="glass-card p-3 border border-yellow-500/30 bg-yellow-500/10">
              <p className="text-sm text-yellow-400">
                ⚠️ Please select at least one working day
              </p>
            </div>
          )}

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
              disabled={!formData.name || !formData.startTime || !formData.endTime || formData.days.length === 0}
            >
              {editingShift ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Shift"
        message={`Are you sure you want to delete ${shiftToDelete?.name}? Users assigned to this shift will need to be reassigned.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
