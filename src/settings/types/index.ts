// ============================================
// Settings Module Types
// ============================================

// Lead Module Types
export interface LeadStatus {
  id: string;
  name: string;
  color: string;
  order: number;
  isDefault: boolean;
}

export interface LeadSource {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
}

// Contact Module Types
export interface ContactTag {
  id: string;
  name: string;
  color: string;
}

export interface ContactCategory {
  id: string;
  name: string;
  description?: string;
}

// Form Fields Types
export type FieldType = 'text' | 'number' | 'email' | 'phone' | 'dropdown' | 'date' | 'textarea' | 'checkbox';

export interface FormField {
  id: string;
  name: string;
  label: string;
  type: FieldType;
  module: 'lead' | 'contact' | 'deal';
  isRequired: boolean;
  isCustom: boolean;
  options?: string[]; // For dropdown type
  order: number;
}

// Layout Types
export interface LayoutSection {
  id: string;
  name: string;
  order: number;
  fields: string[]; // Field IDs
}

export interface Layout {
  id: string;
  name: string;
  module: 'lead' | 'contact' | 'deal';
  sections: LayoutSection[];
  isDefault: boolean;
}

// Pipeline Types
export interface PipelineStage {
  id: string;
  name: string;
  color: string;
  probability: number;
  order: number;
}

export interface Pipeline {
  id: string;
  name: string;
  description?: string;
  stages: PipelineStage[];
  isDefault: boolean;
}

// Conversion Mapping Types
export interface FieldMapping {
  id: string;
  leadField: string;
  contactField: string;
}

export interface ConversionMapping {
  id: string;
  name: string;
  mappings: FieldMapping[];
  isDefault: boolean;
}

// Common Types
export interface SelectOption {
  value: string;
  label: string;
}
