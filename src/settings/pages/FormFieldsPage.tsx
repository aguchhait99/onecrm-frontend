import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader, DataTable, SettingsModal } from '../components';
import type { FormField, FieldType } from '../types';
import { mockFormFields } from '../mock';

const fieldTypeOptions: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'number', label: 'Number' },
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'date', label: 'Date' },
  { value: 'textarea', label: 'Text Area' },
  { value: 'checkbox', label: 'Checkbox' },
];

const moduleOptions = [
  { value: 'lead', label: 'Lead' },
  { value: 'contact', label: 'Contact' },
  { value: 'deal', label: 'Deal' },
];

export const FormFieldsPage: React.FC = () => {
  const [fields, setFields] = useState<FormField[]>(mockFormFields);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<FormField | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    label: string;
    type: FieldType;
    module: 'lead' | 'contact' | 'deal';
    isRequired: boolean;
    options: string;
  }>({
    name: '',
    label: '',
    type: 'text',
    module: 'lead',
    isRequired: false,
    options: '',
  });

  const [filterModule, setFilterModule] = useState<string>('all');

  const handleAdd = () => {
    setEditingField(null);
    setFormData({
      name: '',
      label: '',
      type: 'text',
      module: 'lead',
      isRequired: false,
      options: '',
    });
    setIsModalOpen(true);
  };

  const handleEdit = (field: FormField) => {
    setEditingField(field);
    setFormData({
      name: field.name,
      label: field.label,
      type: field.type,
      module: field.module,
      isRequired: field.isRequired,
      options: field.options?.join(', ') || '',
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    const optionsArray = formData.type === 'dropdown' && formData.options
      ? formData.options.split(',').map(o => o.trim()).filter(Boolean)
      : undefined;

    if (editingField) {
      setFields(fields.map(f =>
        f.id === editingField.id
          ? {
              ...f,
              name: formData.name,
              label: formData.label,
              type: formData.type,
              module: formData.module,
              isRequired: formData.isRequired,
              options: optionsArray,
            }
          : f
      ));
    } else {
      const newField: FormField = {
        id: Date.now().toString(),
        name: formData.name,
        label: formData.label,
        type: formData.type,
        module: formData.module,
        isRequired: formData.isRequired,
        isCustom: true,
        options: optionsArray,
        order: fields.length + 1,
      };
      setFields([...fields, newField]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (field: FormField) => {
    if (!field.isCustom) {
      alert('Cannot delete system fields');
      return;
    }
    if (confirm(`Are you sure you want to delete "${field.label}"?`)) {
      setFields(fields.filter(f => f.id !== field.id));
    }
  };

  const handleToggleRequired = (field: FormField) => {
    if (!field.isCustom) {
      alert('Cannot modify system fields');
      return;
    }
    setFields(fields.map(f =>
      f.id === field.id ? { ...f, isRequired: !f.isRequired } : f
    ));
  };

  const filteredFields = filterModule === 'all'
    ? fields
    : fields.filter(f => f.module === filterModule);

  const columns = [
    { key: 'label', label: 'Field Label' },
    { key: 'name', label: 'API Name' },
    {
      key: 'type',
      label: 'Type',
      render: (item: FormField) => (
        <span className="px-2 py-1 rounded text-xs bg-primary-500/20 text-primary-400">
          {item.type}
        </span>
      ),
    },
    {
      key: 'module',
      label: 'Module',
      render: (item: FormField) => (
        <span className="capitalize text-sm text-gray-300">{item.module}</span>
      ),
    },
    {
      key: 'isRequired',
      label: 'Required',
      render: (item: FormField) => (
        <button
          onClick={() => handleToggleRequired(item)}
          className={`px-2 py-1 rounded text-xs ${
            item.isRequired
              ? 'bg-green-500/20 text-green-400'
              : 'bg-gray-700 text-gray-400'
          }`}
          disabled={!item.isCustom}
        >
          {item.isRequired ? 'Yes' : 'No'}
        </button>
      ),
    },
    {
      key: 'isCustom',
      label: 'Custom',
      render: (item: FormField) => (
        <span
          className={`px-2 py-1 rounded text-xs ${
            item.isCustom ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-700 text-gray-400'
          }`}
        >
          {item.isCustom ? 'Yes' : 'System'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Form Fields"
        description="Manage custom fields for leads, contacts, and deals"
        action={
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span>Add Field</span>
          </button>
        }
      />

      {/* Filter */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-300">Filter by Module:</label>
          <select
            value={filterModule}
            onChange={(e) => setFilterModule(e.target.value)}
            className="glass-card px-4 py-2 rounded-lg text-gray-100"
          >
            <option value="all" className="bg-dark-800 text-gray-100">All Modules</option>
            <option value="lead" className="bg-dark-800 text-gray-100">Lead</option>
            <option value="contact" className="bg-dark-800 text-gray-100">Contact</option>
            <option value="deal" className="bg-dark-800 text-gray-100">Deal</option>
          </select>
        </div>
      </div>

      <DataTable
        data={filteredFields}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Add/Edit Modal */}
      <SettingsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingField ? 'Edit Form Field' : 'Add Form Field'}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Field Label
              </label>
              <input
                type="text"
                value={formData.label}
                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                className="input-field"
                placeholder="e.g., Company Size"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                API Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                placeholder="e.g., companySize"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Field Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as FieldType })}
                className="input-field"
              >
                {fieldTypeOptions.map(option => (
                  <option key={option.value} value={option.value} className="bg-dark-800 text-gray-100">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Module
              </label>
              <select
                value={formData.module}
                onChange={(e) => setFormData({ ...formData, module: e.target.value as typeof formData.module })}
                className="input-field"
              >
                {moduleOptions.map(option => (
                  <option key={option.value} value={option.value} className="bg-dark-800 text-gray-100">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {formData.type === 'dropdown' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Options (comma-separated)
              </label>
              <input
                type="text"
                value={formData.options}
                onChange={(e) => setFormData({ ...formData, options: e.target.value })}
                className="input-field"
                placeholder="Option 1, Option 2, Option 3"
              />
            </div>
          )}

          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isRequired}
                onChange={(e) => setFormData({ ...formData, isRequired: e.target.checked })}
                className="w-4 h-4 rounded border-gray-600 text-primary-500 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-300">Required Field</span>
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="btn-primary flex-1"
              disabled={!formData.name || !formData.label}
            >
              {editingField ? 'Update' : 'Create'}
            </button>
          </div>
        </div>
      </SettingsModal>
    </div>
  );
};
