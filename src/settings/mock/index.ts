import type {
  LeadStatus,
  LeadSource,
  ContactTag,
  ContactCategory,
  FormField,
  Layout,
  Pipeline,
  ConversionMapping,
} from '../types';

// ============================================
// Lead Module Mock Data
// ============================================

export const mockLeadStatuses: LeadStatus[] = [
  { id: '1', name: 'New', color: '#3b82f6', order: 1, isDefault: true },
  { id: '2', name: 'Contacted', color: '#f59e0b', order: 2, isDefault: false },
  { id: '3', name: 'Qualified', color: '#10b981', order: 3, isDefault: false },
  { id: '4', name: 'Unqualified', color: '#6b7280', order: 4, isDefault: false },
  { id: '5', name: 'Lost', color: '#ef4444', order: 5, isDefault: false },
];

export const mockLeadSources: LeadSource[] = [
  { id: '1', name: 'Website', description: 'Leads from website contact forms', isActive: true },
  { id: '2', name: 'Referral', description: 'Customer referrals', isActive: true },
  { id: '3', name: 'Cold Call', description: 'Outbound cold calling', isActive: true },
  { id: '4', name: 'LinkedIn', description: 'LinkedIn campaigns', isActive: true },
  { id: '5', name: 'Trade Show', description: 'Industry events and exhibitions', isActive: false },
  { id: '6', name: 'Email Campaign', description: 'Marketing email campaigns', isActive: true },
];

// ============================================
// Contact Module Mock Data
// ============================================

export const mockContactTags: ContactTag[] = [
  { id: '1', name: 'VIP', color: '#f59e0b' },
  { id: '2', name: 'Decision Maker', color: '#8b5cf6' },
  { id: '3', name: 'Influencer', color: '#06b6d4' },
  { id: '4', name: 'Technical', color: '#10b981' },
  { id: '5', name: 'Budget Holder', color: '#ef4444' },
];

export const mockContactCategories: ContactCategory[] = [
  { id: '1', name: 'Customer', description: 'Active paying customers' },
  { id: '2', name: 'Prospect', description: 'Potential customers' },
  { id: '3', name: 'Partner', description: 'Business partners' },
  { id: '4', name: 'Vendor', description: 'Service providers' },
  { id: '5', name: 'Inactive', description: 'Former customers' },
];

// ============================================
// Form Fields Mock Data
// ============================================

export const mockFormFields: FormField[] = [
  // Lead Fields
  { id: '1', name: 'firstName', label: 'First Name', type: 'text', module: 'lead', isRequired: true, isCustom: false, order: 1 },
  { id: '2', name: 'lastName', label: 'Last Name', type: 'text', module: 'lead', isRequired: true, isCustom: false, order: 2 },
  { id: '3', name: 'email', label: 'Email', type: 'email', module: 'lead', isRequired: true, isCustom: false, order: 3 },
  { id: '4', name: 'phone', label: 'Phone', type: 'phone', module: 'lead', isRequired: false, isCustom: false, order: 4 },
  { id: '5', name: 'company', label: 'Company', type: 'text', module: 'lead', isRequired: false, isCustom: false, order: 5 },
  { id: '6', name: 'industry', label: 'Industry', type: 'dropdown', module: 'lead', isRequired: false, isCustom: true, order: 6, options: ['Technology', 'Finance', 'Healthcare', 'Manufacturing', 'Retail'] },
  { id: '7', name: 'budget', label: 'Budget', type: 'number', module: 'lead', isRequired: false, isCustom: true, order: 7 },
  
  // Contact Fields
  { id: '8', name: 'firstName', label: 'First Name', type: 'text', module: 'contact', isRequired: true, isCustom: false, order: 1 },
  { id: '9', name: 'lastName', label: 'Last Name', type: 'text', module: 'contact', isRequired: true, isCustom: false, order: 2 },
  { id: '10', name: 'email', label: 'Email', type: 'email', module: 'contact', isRequired: true, isCustom: false, order: 3 },
  { id: '11', name: 'phone', label: 'Phone', type: 'phone', module: 'contact', isRequired: false, isCustom: false, order: 4 },
  { id: '12', name: 'title', label: 'Job Title', type: 'text', module: 'contact', isRequired: false, isCustom: false, order: 5 },
  
  // Deal Fields
  { id: '13', name: 'dealName', label: 'Deal Name', type: 'text', module: 'deal', isRequired: true, isCustom: false, order: 1 },
  { id: '14', name: 'value', label: 'Deal Value', type: 'number', module: 'deal', isRequired: true, isCustom: false, order: 2 },
  { id: '15', name: 'closeDate', label: 'Expected Close Date', type: 'date', module: 'deal', isRequired: false, isCustom: false, order: 3 },
];

// ============================================
// Layouts Mock Data
// ============================================

export const mockLayouts: Layout[] = [
  {
    id: '1',
    name: 'Standard Lead Layout',
    module: 'lead',
    isDefault: true,
    sections: [
      { id: 's1', name: 'Basic Information', order: 1, fields: ['1', '2', '3', '4'] },
      { id: 's2', name: 'Company Details', order: 2, fields: ['5', '6'] },
      { id: 's3', name: 'Budget & Qualification', order: 3, fields: ['7'] },
    ],
  },
  {
    id: '2',
    name: 'Standard Contact Layout',
    module: 'contact',
    isDefault: true,
    sections: [
      { id: 's4', name: 'Personal Information', order: 1, fields: ['8', '9', '10', '11'] },
      { id: 's5', name: 'Professional Details', order: 2, fields: ['12'] },
    ],
  },
];

// ============================================
// Pipelines Mock Data
// ============================================

export const mockPipelines: Pipeline[] = [
  {
    id: '1',
    name: 'Sales Pipeline',
    description: 'Standard B2B sales process',
    isDefault: true,
    stages: [
      { id: 'st1', name: 'Prospecting', color: '#3b82f6', probability: 10, order: 1 },
      { id: 'st2', name: 'Qualification', color: '#8b5cf6', probability: 30, order: 2 },
      { id: 'st3', name: 'Proposal', color: '#f59e0b', probability: 50, order: 3 },
      { id: 'st4', name: 'Negotiation', color: '#ec4899', probability: 70, order: 4 },
      { id: 'st5', name: 'Closed Won', color: '#10b981', probability: 100, order: 5 },
      { id: 'st6', name: 'Closed Lost', color: '#ef4444', probability: 0, order: 6 },
    ],
  },
  {
    id: '2',
    name: 'SaaS Pipeline',
    description: 'Software as a Service sales pipeline',
    isDefault: false,
    stages: [
      { id: 'st7', name: 'Demo Scheduled', color: '#3b82f6', probability: 20, order: 1 },
      { id: 'st8', name: 'Trial Started', color: '#8b5cf6', probability: 40, order: 2 },
      { id: 'st9', name: 'Pricing Sent', color: '#f59e0b', probability: 60, order: 3 },
      { id: 'st10', name: 'Contract Review', color: '#ec4899', probability: 80, order: 4 },
      { id: 'st11', name: 'Won', color: '#10b981', probability: 100, order: 5 },
    ],
  },
];

// ============================================
// Conversion Mapping Mock Data
// ============================================

export const mockConversionMappings: ConversionMapping[] = [
  {
    id: '1',
    name: 'Default Lead to Contact Mapping',
    isDefault: true,
    mappings: [
      { id: 'm1', leadField: 'firstName', contactField: 'firstName' },
      { id: 'm2', leadField: 'lastName', contactField: 'lastName' },
      { id: 'm3', leadField: 'email', contactField: 'email' },
      { id: 'm4', leadField: 'phone', contactField: 'phone' },
      { id: 'm5', leadField: 'company', contactField: 'company' },
    ],
  },
];
