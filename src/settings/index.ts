/**
 * Settings Module Export
 * 
 * Main entry point for the CRM Settings module.
 * This module provides a comprehensive settings interface with:
 * - Lead configuration (statuses, sources)
 * - Contact configuration (tags, categories)
 * - Custom form fields management
 * - Page layout management
 * - Pipeline and stage configuration
 * - Lead-to-Contact conversion mapping
 * 
 * Usage in App.tsx:
 * ```tsx
 * import { SettingsLayout } from './settings';
 * import { LeadsModulePage, ... } from './settings/pages';
 * ```
 */

// Layouts
export { SettingsLayout } from './layouts/SettingsLayout';

// Pages
export {
  LeadsModulePage,
  ContactsModulePage,
  FormFieldsPage,
  LayoutsPage,
  PipelinesPage,
  ConversionMappingPage,
} from './pages';

// Components (for reuse in other parts of the app if needed)
export {
  SettingsSidebar,
  SettingsModal,
  DataTable,
  PageHeader,
} from './components';

// Types (for external use)
export type {
  LeadStatus,
  LeadSource,
  ContactTag,
  ContactCategory,
  FormField,
  FieldType,
  Layout,
  LayoutSection,
  Pipeline,
  PipelineStage,
  ConversionMapping,
  FieldMapping,
} from './types';

// Mock data (for testing/development)
export {
  mockLeadStatuses,
  mockLeadSources,
  mockContactTags,
  mockContactCategories,
  mockFormFields,
  mockLayouts,
  mockPipelines,
  mockConversionMappings,
} from './mock';
