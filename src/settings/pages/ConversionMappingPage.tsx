import React, { useState } from 'react';
import { Save, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components';
import type { ConversionMapping, FieldMapping } from '../types';
import { mockConversionMappings, mockFormFields } from '../mock';

export const ConversionMappingPage: React.FC = () => {
  const [mapping, setMapping] = useState<ConversionMapping>(mockConversionMappings[0]);

  // Get available fields for each module
  const leadFields = mockFormFields.filter(f => f.module === 'lead');
  const contactFields = mockFormFields.filter(f => f.module === 'contact');

  const handleMappingChange = (mappingId: string, field: 'leadField' | 'contactField', value: string) => {
    setMapping({
      ...mapping,
      mappings: mapping.mappings.map(m =>
        m.id === mappingId ? { ...m, [field]: value } : m
      ),
    });
  };

  const handleAddMapping = () => {
    const newMapping: FieldMapping = {
      id: Date.now().toString(),
      leadField: '',
      contactField: '',
    };
    setMapping({
      ...mapping,
      mappings: [...mapping.mappings, newMapping],
    });
  };

  const handleRemoveMapping = (mappingId: string) => {
    setMapping({
      ...mapping,
      mappings: mapping.mappings.filter(m => m.id !== mappingId),
    });
  };

  const handleSave = () => {
    // In a real app, this would call an API to save the mapping
    alert('Conversion mapping saved successfully!');
    console.log('Saved mapping:', mapping);
  };

  const getFieldLabel = (fieldName: string, module: 'lead' | 'contact') => {
    const field = mockFormFields.find(f => f.name === fieldName && f.module === module);
    return field ? field.label : fieldName;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Conversion Mapping"
        description="Configure how lead fields map to contact fields when converting"
      />

      {/* Info Banner */}
      <div className="glass-card p-4 border-l-4 border-primary-500">
        <div className="flex gap-3">
          <div className="text-primary-400 mt-0.5">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="font-medium text-gray-200 mb-1">About Conversion Mapping</h4>
            <p className="text-sm text-gray-400">
              When you convert a lead to a contact, these mappings determine which lead field values 
              are transferred to contact fields. This ensures data continuity and reduces manual data entry.
            </p>
          </div>
        </div>
      </div>

      {/* Mapping Configuration */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold">{mapping.name}</h3>
            <p className="text-sm text-gray-400 mt-1">
              Configure field mappings for lead to contact conversion
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAddMapping}
              className="btn-secondary"
            >
              Add Mapping
            </button>
            <button
              onClick={handleSave}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

        {/* Mappings Table */}
        <div className="space-y-3">
          {/* Header */}
          <div className="grid grid-cols-[1fr,auto,1fr,auto] gap-4 px-4 py-2 border-b border-white/10">
            <div className="text-sm font-medium text-gray-400">Lead Field</div>
            <div className="w-10"></div>
            <div className="text-sm font-medium text-gray-400">Contact Field</div>
            <div className="w-20"></div>
          </div>

          {/* Mapping Rows */}
          {mapping.mappings.map((fieldMapping) => (
            <div
              key={fieldMapping.id}
              className="grid grid-cols-[1fr,auto,1fr,auto] gap-4 items-center glass-card p-4 border border-white/5 hover:border-primary-500/30 transition-colors"
            >
              {/* Lead Field Selector */}
              <select
                value={fieldMapping.leadField}
                onChange={(e) => handleMappingChange(fieldMapping.id, 'leadField', e.target.value)}
                className="input-field"
              >
                <option value="" className="bg-dark-800 text-gray-100">Select Lead Field</option>
                {leadFields.map(field => (
                  <option key={field.id} value={field.name} className="bg-dark-800 text-gray-100">
                    {field.label}
                  </option>
                ))}
              </select>

              {/* Arrow */}
              <div className="flex justify-center text-gray-500">
                <ArrowRight className="w-5 h-5" />
              </div>

              {/* Contact Field Selector */}
              <select
                value={fieldMapping.contactField}
                onChange={(e) => handleMappingChange(fieldMapping.id, 'contactField', e.target.value)}
                className="input-field"
              >
                <option value="" className="bg-dark-800 text-gray-100">Select Contact Field</option>
                {contactFields.map(field => (
                  <option key={field.id} value={field.name} className="bg-dark-800 text-gray-100">
                    {field.label}
                  </option>
                ))}
              </select>

              {/* Remove Button */}
              <button
                onClick={() => handleRemoveMapping(fieldMapping.id)}
                className="px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded transition-colors"
              >
                Remove
              </button>
            </div>
          ))}

          {mapping.mappings.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p>No field mappings configured</p>
              <button
                onClick={handleAddMapping}
                className="mt-4 text-primary-400 hover:text-primary-300"
              >
                Add your first mapping
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Preview Section */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-4">Preview</h3>
        <div className="space-y-3">
          <p className="text-sm text-gray-400 mb-4">
            When a lead is converted to a contact, the following data will be transferred:
          </p>
          {mapping.mappings
            .filter(m => m.leadField && m.contactField)
            .map((fieldMapping) => (
              <div
                key={fieldMapping.id}
                className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
              >
                <div className="flex-1">
                  <span className="text-sm text-gray-300">
                    {getFieldLabel(fieldMapping.leadField, 'lead')}
                  </span>
                  <span className="text-xs text-gray-500 block">Lead</span>
                </div>
                <ArrowRight className="w-4 h-4 text-primary-400" />
                <div className="flex-1">
                  <span className="text-sm text-gray-300">
                    {getFieldLabel(fieldMapping.contactField, 'contact')}
                  </span>
                  <span className="text-xs text-gray-500 block">Contact</span>
                </div>
              </div>
            ))}
          {mapping.mappings.filter(m => m.leadField && m.contactField).length === 0 && (
            <p className="text-sm text-gray-500 text-center py-4">
              No valid mappings to preview
            </p>
          )}
        </div>
      </div>

      {/* API Integration Note */}
      <div className="glass-card p-4 bg-gray-800/30">
        <h4 className="text-sm font-medium text-gray-300 mb-2">
          🔧 API Integration Point
        </h4>
        <p className="text-xs text-gray-500">
          In production, the save button will call: <code className="text-primary-400">PUT /api/settings/conversion-mapping</code>
          <br />
          to persist these mappings. The conversion logic will use: <code className="text-primary-400">POST /api/leads/:id/convert</code>
        </p>
      </div>
    </div>
  );
};
