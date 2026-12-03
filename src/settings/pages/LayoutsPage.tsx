import React, { useState } from 'react';
import { PageHeader } from '../components';
import type { Layout } from '../types';
import { mockLayouts, mockFormFields } from '../mock';

export const LayoutsPage: React.FC = () => {
  const [layouts] = useState<Layout[]>(mockLayouts);
  const [selectedLayout, setSelectedLayout] = useState<Layout>(layouts[0]);

  const getFieldLabel = (fieldId: string) => {
    const field = mockFormFields.find(f => f.id === fieldId);
    return field ? field.label : fieldId;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Page Layouts"
        description="Configure how fields are organized on your CRM pages"
      />

      {/* Layout Selector */}
      <div className="glass-card p-4">
        <label className="block text-sm font-medium text-gray-300 mb-3">
          Select Layout
        </label>
        <select
          value={selectedLayout.id}
          onChange={(e) => {
            const layout = layouts.find(l => l.id === e.target.value);
            if (layout) setSelectedLayout(layout);
          }}
          className="input-field max-w-md"
        >
          {layouts.map(layout => (
            <option key={layout.id} value={layout.id} className="bg-dark-800 text-gray-100">
              {layout.name} ({layout.module}) {layout.isDefault && '- Default'}
            </option>
          ))}
        </select>
      </div>

      {/* Layout Preview */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold">{selectedLayout.name}</h3>
            <p className="text-sm text-gray-400 mt-1">
              Module: <span className="capitalize text-primary-400">{selectedLayout.module}</span>
              {selectedLayout.isDefault && (
                <span className="ml-2 px-2 py-0.5 rounded text-xs bg-primary-500/20 text-primary-400">
                  Default
                </span>
              )}
            </p>
          </div>
          <button className="btn-primary">Edit Layout</button>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {selectedLayout.sections.map((section) => (
            <div key={section.id} className="border border-white/10 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-200">{section.name}</h4>
                <span className="text-xs text-gray-500">
                  {section.fields.length} field{section.fields.length !== 1 ? 's' : ''}
                </span>
              </div>

              {/* Fields Grid */}
              <div className="grid grid-cols-2 gap-4">
                {section.fields.map((fieldId) => (
                  <div
                    key={fieldId}
                    className="glass-card p-3 border border-white/5 hover:border-primary-500/30 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">{getFieldLabel(fieldId)}</span>
                      <div className="flex items-center gap-2">
                        {mockFormFields.find(f => f.id === fieldId)?.isRequired && (
                          <span className="text-xs text-red-400">*</span>
                        )}
                        <span className="text-xs text-gray-500">
                          {mockFormFields.find(f => f.id === fieldId)?.type}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Box */}
      <div className="glass-card p-4 border-l-4 border-primary-500">
        <div className="flex gap-3">
          <div className="text-primary-400 mt-0.5">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="font-medium text-gray-200 mb-1">About Page Layouts</h4>
            <p className="text-sm text-gray-400">
              Page layouts control which fields appear on your CRM forms and their organization into sections.
              Changes to layouts will affect all users in your organization. Custom fields can be added via
              the Form Fields page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
