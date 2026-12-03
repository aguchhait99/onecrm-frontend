# CRM Settings Module

A comprehensive settings module for managing CRM configurations with a clean, modular architecture.

## 📁 Folder Structure

```
src/settings/
├── components/          # Reusable UI components
│   ├── DataTable.tsx        # Generic data table with CRUD actions
│   ├── PageHeader.tsx       # Consistent page headers
│   ├── SettingsModal.tsx    # Modal dialogs for forms
│   ├── SettingsSidebar.tsx  # Secondary navigation sidebar
│   └── index.ts
├── layouts/             # Layout components
│   └── SettingsLayout.tsx   # Two-column settings layout
├── mock/                # Mock data (API-ready structure)
│   └── index.ts
├── pages/               # Individual settings pages
│   ├── ContactsModulePage.tsx
│   ├── ConversionMappingPage.tsx
│   ├── FormFieldsPage.tsx
│   ├── LayoutsPage.tsx
│   ├── LeadsModulePage.tsx
│   ├── PipelinesPage.tsx
│   └── index.ts
└── types/               # TypeScript interfaces
    └── index.ts
```

## 🎯 Features

### 1. **Leads Module** (`/settings/leads`)
- Manage lead statuses with custom colors
- Configure lead sources
- Add/Edit/Delete functionality
- Visual color picker

### 2. **Contacts Module** (`/settings/contacts`)
- Contact tags management
- Contact categories
- Full CRUD operations

### 3. **Form Fields** (`/settings/fields`)
- Custom field creation for Leads, Contacts, and Deals
- Support for multiple field types:
  - Text, Number, Email, Phone
  - Dropdown, Date, Textarea, Checkbox
- Toggle required/optional
- Module filtering
- System vs Custom field distinction

### 4. **Layouts** (`/settings/layouts`)
- Visual page layout manager
- Organize fields into sections
- Preview layout structure
- Module-specific layouts

### 5. **Manage Pipelines** (`/settings/pipelines`)
- Create and manage sales pipelines
- Configure pipeline stages
- Set stage colors and win probabilities
- Drag-drop ready structure (visual only, no implementation)
- Default pipeline designation

### 6. **Conversion Mapping** (`/settings/conversion`)
- Map lead fields to contact fields
- Visual field mapping interface
- Real-time preview
- Ensures data continuity during lead conversion

## 🚀 Getting Started

### Navigation

1. Click **Settings** in the main sidebar
2. A secondary sidebar appears with 6 menu options
3. Click any option to view/manage that module
4. Changes are stored in local state (mock data)

### Routes

```tsx
/settings              → Redirects to /settings/leads
/settings/leads        → Lead statuses and sources
/settings/contacts     → Contact tags and categories
/settings/fields       → Custom form fields
/settings/layouts      → Page layout manager
/settings/pipelines    → Sales pipelines and stages
/settings/conversion   → Lead-to-contact field mapping
```

## 🔌 API Integration Points

Each module is designed to easily integrate with real APIs. Here's where to add API calls:

### Leads Module
```typescript
// In src/settings/pages/LeadsModulePage.tsx
// Replace mock data imports with API calls:

// Fetch statuses
const { data: statuses } = await api.get('/settings/lead-statuses');

// Create status
await api.post('/settings/lead-statuses', statusData);

// Update status
await api.put(`/settings/lead-statuses/${id}`, statusData);

// Delete status
await api.delete(`/settings/lead-statuses/${id}`);
```

### Form Fields
```typescript
// In src/settings/pages/FormFieldsPage.tsx

// Fetch fields
const { data: fields } = await api.get('/settings/fields');

// Create field
await api.post('/settings/fields', fieldData);

// Update field
await api.put(`/settings/fields/${id}`, fieldData);

// Delete field
await api.delete(`/settings/fields/${id}`);
```

### Pipelines
```typescript
// In src/settings/pages/PipelinesPage.tsx

// Fetch pipelines
const { data: pipelines } = await api.get('/settings/pipelines');

// Create pipeline
await api.post('/settings/pipelines', pipelineData);

// Add stage to pipeline
await api.post(`/settings/pipelines/${pipelineId}/stages`, stageData);

// Reorder stages
await api.put(`/settings/pipelines/${pipelineId}/stages/reorder`, { stageOrders });
```

### Conversion Mapping
```typescript
// In src/settings/pages/ConversionMappingPage.tsx

// Fetch mapping
const { data: mapping } = await api.get('/settings/conversion-mapping');

// Save mapping
await api.put('/settings/conversion-mapping', mappingData);
```

## 🎨 Styling

The module uses:
- **Tailwind CSS** for styling
- **Glass morphism** effects via existing utility classes
- **Dark theme** consistent with main app
- **Responsive design** for mobile/tablet/desktop

Key classes used:
- `glass-card` - Glassmorphism card effect
- `btn-primary` - Primary action button
- `btn-secondary` - Secondary action button
- `input-field` - Form input styling

## 🧩 Reusable Components

### DataTable
Generic table with built-in CRUD actions:

```tsx
<DataTable
  data={items}
  columns={[
    { key: 'name', label: 'Name' },
    { key: 'status', label: 'Status', render: (item) => <Badge>{item.status}</Badge> }
  ]}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
```

### SettingsModal
Consistent modal dialogs:

```tsx
<SettingsModal
  isOpen={isOpen}
  onClose={handleClose}
  title="Add Item"
  size="lg"
>
  {/* Your form content */}
</SettingsModal>
```

### PageHeader
Standard page headers:

```tsx
<PageHeader
  title="Page Title"
  description="Page description"
  action={<button>Action Button</button>}
/>
```

## 📝 Mock Data

All mock data is centralized in `src/settings/mock/index.ts`:

- `mockLeadStatuses` - Lead status configurations
- `mockLeadSources` - Lead source configurations
- `mockContactTags` - Contact tags
- `mockContactCategories` - Contact categories
- `mockFormFields` - Custom form fields
- `mockLayouts` - Page layouts
- `mockPipelines` - Sales pipelines with stages
- `mockConversionMappings` - Field mappings

## 🔒 State Management

Currently uses **React local state** (`useState`) for simplicity and demo purposes.

To integrate with Redux:
1. Create settings slice in `src/store/slices/settingsSlice.ts`
2. Add async thunks for API calls
3. Replace `useState` with `useAppSelector` and `useAppDispatch`

## ✨ Best Practices

1. **Component Isolation** - Each page is self-contained
2. **Type Safety** - Full TypeScript support
3. **Reusability** - Shared components reduce code duplication
4. **Scalability** - Easy to add new settings pages
5. **API Ready** - Structured for seamless API integration
6. **User Feedback** - Confirmation dialogs for destructive actions
7. **Validation** - Form validation on required fields

## 🛠️ Future Enhancements

- [ ] Drag-and-drop for stage reordering
- [ ] Import/Export configurations
- [ ] Audit logs for settings changes
- [ ] Role-based permissions
- [ ] Bulk operations
- [ ] Settings search
- [ ] Settings versioning/rollback
- [ ] Field validation rules
- [ ] Conditional field visibility
- [ ] Multi-language support

## 📚 Dependencies

Uses existing project dependencies:
- React Router DOM (routing)
- Lucide React (icons)
- Tailwind CSS (styling)
- TypeScript (type safety)

No additional packages required! 🎉

## 🐛 Error Handling

Each form includes:
- Required field validation
- Confirmation dialogs for deletions
- Protection against deleting system/default items
- User-friendly error messages

## 📱 Responsive Design

- **Mobile**: Stacked layout, simplified tables
- **Tablet**: Adaptive grid layouts
- **Desktop**: Full two-column layout with sidebar

## 🎓 Learning Resources

Key patterns used:
- **Composition** - Components compose together cleanly
- **Props Drilling** - Minimized via proper structure
- **Generic Components** - DataTable works with any data type
- **Controlled Components** - All form inputs are controlled
- **Separation of Concerns** - UI, logic, and data are separated

---

Built with ❤️ for scalable CRM management
