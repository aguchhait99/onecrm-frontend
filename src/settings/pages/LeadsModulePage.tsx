import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader, DataTable, SettingsModal } from '../components';
import type { LeadStatus, LeadSource } from '../types';
import { mockLeadStatuses, mockLeadSources } from '../mock';

export const LeadsModulePage: React.FC = () => {
  // State for Lead Statuses
  const [statuses, setStatuses] = useState<LeadStatus[]>(mockLeadStatuses);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [editingStatus, setEditingStatus] = useState<LeadStatus | null>(null);
  const [statusFormData, setStatusFormData] = useState({
    name: '',
    color: '#3b82f6',
  });

  // State for Lead Sources
  const [sources, setSources] = useState<LeadSource[]>(mockLeadSources);
  const [isSourceModalOpen, setIsSourceModalOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<LeadSource | null>(null);
  const [sourceFormData, setSourceFormData] = useState({
    name: '',
    description: '',
    isActive: true,
  });

  // ============================================
  // Lead Status Handlers
  // ============================================

  const handleAddStatus = () => {
    setEditingStatus(null);
    setStatusFormData({ name: '', color: '#3b82f6' });
    setIsStatusModalOpen(true);
  };

  const handleEditStatus = (status: LeadStatus) => {
    setEditingStatus(status);
    setStatusFormData({ name: status.name, color: status.color });
    setIsStatusModalOpen(true);
  };

  const handleSaveStatus = () => {
    if (editingStatus) {
      // Update existing status
      setStatuses(statuses.map(s =>
        s.id === editingStatus.id
          ? { ...s, name: statusFormData.name, color: statusFormData.color }
          : s
      ));
    } else {
      // Add new status
      const newStatus: LeadStatus = {
        id: Date.now().toString(),
        name: statusFormData.name,
        color: statusFormData.color,
        order: statuses.length + 1,
        isDefault: false,
      };
      setStatuses([...statuses, newStatus]);
    }
    setIsStatusModalOpen(false);
  };

  const handleDeleteStatus = (status: LeadStatus) => {
    if (status.isDefault) {
      alert('Cannot delete default status');
      return;
    }
    if (confirm(`Are you sure you want to delete "${status.name}"?`)) {
      setStatuses(statuses.filter(s => s.id !== status.id));
    }
  };

  // ============================================
  // Lead Source Handlers
  // ============================================

  const handleAddSource = () => {
    setEditingSource(null);
    setSourceFormData({ name: '', description: '', isActive: true });
    setIsSourceModalOpen(true);
  };

  const handleEditSource = (source: LeadSource) => {
    setEditingSource(source);
    setSourceFormData({
      name: source.name,
      description: source.description || '',
      isActive: source.isActive,
    });
    setIsSourceModalOpen(true);
  };

  const handleSaveSource = () => {
    if (editingSource) {
      // Update existing source
      setSources(sources.map(s =>
        s.id === editingSource.id
          ? { ...s, ...sourceFormData }
          : s
      ));
    } else {
      // Add new source
      const newSource: LeadSource = {
        id: Date.now().toString(),
        ...sourceFormData,
      };
      setSources([...sources, newSource]);
    }
    setIsSourceModalOpen(false);
  };

  const handleDeleteSource = (source: LeadSource) => {
    if (confirm(`Are you sure you want to delete "${source.name}"?`)) {
      setSources(sources.filter(s => s.id !== source.id));
    }
  };

  const statusColumns = [
    { key: 'name', label: 'Status Name' },
    {
      key: 'color',
      label: 'Color',
      render: (item: LeadStatus) => (
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded border border-white/20"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm text-gray-400">{item.color}</span>
        </div>
      ),
    },
    {
      key: 'isDefault',
      label: 'Default',
      render: (item: LeadStatus) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            item.isDefault ? 'bg-primary-500/20 text-primary-400' : 'bg-gray-700 text-gray-400'
          }`}
        >
          {item.isDefault ? 'Yes' : 'No'}
        </span>
      ),
    },
  ];

  const sourceColumns = [
    { key: 'name', label: 'Source Name' },
    { key: 'description', label: 'Description' },
    {
      key: 'isActive',
      label: 'Status',
      render: (item: LeadSource) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            item.isActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
          }`}
        >
          {item.isActive ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Lead Statuses Section */}
      <div>
        <PageHeader
          title="Lead Statuses"
          description="Manage the statuses for your leads"
          action={
            <button onClick={handleAddStatus} className="btn-primary flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <span>Add Status</span>
            </button>
          }
        />
        <DataTable
          data={statuses}
          columns={statusColumns}
          onEdit={handleEditStatus}
          onDelete={handleDeleteStatus}
        />
      </div>

      {/* Lead Sources Section */}
      <div>
        <PageHeader
          title="Lead Sources"
          description="Manage the sources from which leads are generated"
          action={
            <button onClick={handleAddSource} className="btn-primary flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <span>Add Source</span>
            </button>
          }
        />
        <DataTable
          data={sources}
          columns={sourceColumns}
          onEdit={handleEditSource}
          onDelete={handleDeleteSource}
        />
      </div>

      {/* Status Modal */}
      <SettingsModal
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
        title={editingStatus ? 'Edit Lead Status' : 'Add Lead Status'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Status Name
            </label>
            <input
              type="text"
              value={statusFormData.name}
              onChange={(e) => setStatusFormData({ ...statusFormData, name: e.target.value })}
              className="input-field"
              placeholder="e.g., Qualified"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={statusFormData.color}
                onChange={(e) => setStatusFormData({ ...statusFormData, color: e.target.value })}
                className="h-10 w-20 rounded border border-white/20 bg-transparent cursor-pointer"
              />
              <input
                type="text"
                value={statusFormData.color}
                onChange={(e) => setStatusFormData({ ...statusFormData, color: e.target.value })}
                className="input-field flex-1"
                placeholder="#3b82f6"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsStatusModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveStatus}
              className="btn-primary flex-1"
              disabled={!statusFormData.name}
            >
              {editingStatus ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>

      {/* Source Modal */}
      <SettingsModal
        isOpen={isSourceModalOpen}
        onClose={() => setIsSourceModalOpen(false)}
        title={editingSource ? 'Edit Lead Source' : 'Add Lead Source'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Source Name
            </label>
            <input
              type="text"
              value={sourceFormData.name}
              onChange={(e) => setSourceFormData({ ...sourceFormData, name: e.target.value })}
              className="input-field"
              placeholder="e.g., Website"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={sourceFormData.description}
              onChange={(e) => setSourceFormData({ ...sourceFormData, description: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Brief description of this source"
            />
          </div>
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={sourceFormData.isActive}
                onChange={(e) => setSourceFormData({ ...sourceFormData, isActive: e.target.checked })}
                className="w-4 h-4 rounded border-gray-600 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-300">Active</span>
            </label>
          </div>
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsSourceModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveSource}
              className="btn-primary flex-1"
              disabled={!sourceFormData.name}
            >
              {editingSource ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>
    </div>
  );
};
