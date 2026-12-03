# Settings Module Architecture

## 📊 Component Hierarchy

```
App.tsx
  └── MainLayout
       └── SettingsLayout (when /settings/* route)
            ├── SettingsSidebar (left column)
            │    └── Navigation Menu (6 items)
            │
            └── Content Area (right column)
                 └── Outlet → Renders active page:
                      ├── LeadsModulePage
                      ├── ContactsModulePage
                      ├── FormFieldsPage
                      ├── LayoutsPage
                      ├── PipelinesPage
                      └── ConversionMappingPage
```

## 🔄 Data Flow

```
[Mock Data] ──────► [Page Component] ──────► [UI Components]
     │                     │                        │
     │                     ▼                        ▼
     │              [Local State]           [DataTable]
     │                     │                [SettingsModal]
     │                     ▼                [PageHeader]
     │              [CRUD Handlers]
     │                     │
     └─────────────────────┘
            (Replace with API calls)
```

## 🗺️ Route Structure

```
/settings
   │
   ├─→ /leads          → LeadsModulePage
   ├─→ /contacts       → ContactsModulePage
   ├─→ /fields         → FormFieldsPage
   ├─→ /layouts        → LayoutsPage
   ├─→ /pipelines      → PipelinesPage
   └─→ /conversion     → ConversionMappingPage
```

## 🧩 Component Composition

### Example: LeadsModulePage

```
LeadsModulePage
  ├── PageHeader (with "Add Status" button)
  ├── DataTable (lead statuses)
  │    ├── Table rows with edit/delete buttons
  │    └── Custom columns with color pickers
  ├── DataTable (lead sources)
  └── SettingsModal (for add/edit forms)
       └── Form inputs
       └── Submit/Cancel buttons
```

## 📦 Module Exports

```typescript
settings/
  ├── index.ts ─────────► Main module export
  │
  ├── components/
  │   ├── DataTable ───► Generic table with CRUD
  │   ├── SettingsModal ─► Reusable modal dialog
  │   ├── PageHeader ──► Page title/description
  │   └── SettingsSidebar ─► Navigation menu
  │
  ├── pages/
  │   └── [6 pages] ───► Each exports page component
  │
  ├── types/
  │   └── index.ts ────► All TypeScript interfaces
  │
  ├── mock/
  │   └── index.ts ────► Mock data arrays
  │
  └── layouts/
      └── SettingsLayout ─► Two-column layout
```

## 🎯 Feature Breakdown by Page

### 1. Leads Module
```
Features:
  ├── Lead Statuses Table
  │    ├── Name, Color, Default flag
  │    ├── Add/Edit/Delete
  │    └── Color picker
  └── Lead Sources Table
       ├── Name, Description, Active status
       └── Add/Edit/Delete
```

### 2. Contacts Module
```
Features:
  ├── Contact Tags Table
  │    ├── Name, Color
  │    └── Add/Edit/Delete
  └── Contact Categories Table
       ├── Name, Description
       └── Add/Edit/Delete
```

### 3. Form Fields
```
Features:
  ├── Fields Table
  │    ├── Label, API Name, Type, Module
  │    ├── Required toggle
  │    ├── Custom vs System badge
  │    └── Module filter dropdown
  └── Field Form
       ├── Field type selector
       ├── Module selector
       ├── Dropdown options (conditional)
       └── Required checkbox
```

### 4. Layouts
```
Features:
  ├── Layout Selector
  ├── Section Preview
  │    ├── Section name
  │    ├── Field grid
  │    └── Field details (type, required)
  └── Info panel
```

### 5. Pipelines
```
Features:
  ├── Pipeline Cards Grid
  │    ├── Pipeline selector
  │    ├── Edit/Delete buttons
  │    └── Default badge
  ├── Stages List
  │    ├── Color indicator
  │    ├── Probability %
  │    ├── Order number
  │    └── Edit/Delete buttons
  └── Modals
       ├── Pipeline form
       └── Stage form
```

### 6. Conversion Mapping
```
Features:
  ├── Mapping Table
  │    ├── Lead field dropdown
  │    ├── Arrow indicator
  │    ├── Contact field dropdown
  │    └── Remove button
  ├── Preview Section
  │    └── Visual mapping display
  └── Save Changes button
```

## 🔌 API Integration Points

```typescript
// Current (Mock Data)
const [items, setItems] = useState(mockData);

// Future (API Integration)
const [items, setItems] = useState([]);
useEffect(() => {
  fetchItems();
}, []);

const fetchItems = async () => {
  const data = await api.get('/endpoint');
  setItems(data);
};

const handleCreate = async (item) => {
  const newItem = await api.post('/endpoint', item);
  setItems([...items, newItem]);
};

const handleUpdate = async (id, item) => {
  const updated = await api.put(`/endpoint/${id}`, item);
  setItems(items.map(i => i.id === id ? updated : i));
};

const handleDelete = async (id) => {
  await api.delete(`/endpoint/${id}`);
  setItems(items.filter(i => i.id !== id));
};
```

## 📝 State Management Flow

```
User Action
    │
    ▼
Event Handler (onClick, onChange)
    │
    ▼
State Update (useState setter)
    │
    ▼
Component Re-render
    │
    ▼
UI Updates
```

## 🎨 Styling System

```
Tailwind Classes Used:
  ├── glass-card ──────► Background with blur effect
  ├── btn-primary ─────► Brand colored button
  ├── btn-secondary ───► Secondary action button
  ├── input-field ─────► Form input styling
  ├── border-white/10 ─► Subtle borders
  ├── bg-primary-500/20 ─► Semi-transparent backgrounds
  └── hover:* ─────────► Hover state transitions
```

## 🔒 Type Safety

```typescript
// Type Definition
interface LeadStatus {
  id: string;
  name: string;
  color: string;
  order: number;
  isDefault: boolean;
}

// Mock Data
const mockLeadStatuses: LeadStatus[] = [...];

// Component State
const [statuses, setStatuses] = useState<LeadStatus[]>(mockLeadStatuses);

// Function Parameters
const handleEdit = (status: LeadStatus) => { ... };
```

## 🚀 Performance Considerations

```
Optimizations:
  ├── Lazy Loading ────► Routes code-split ready
  ├── Memoization ─────► Can add React.memo to components
  ├── Debouncing ──────► Can add to search/filter inputs
  └── Virtualization ──► Can add for large lists
```

## 📱 Responsive Breakpoints

```
Mobile (< 768px)
  └── Sidebar collapses or stacks
  
Tablet (768px - 1024px)
  └── Two-column layout adapts
  
Desktop (> 1024px)
  └── Full two-column layout
  └── Sidebar: 256px
  └── Content: flex-1
```

---

This architecture supports:
- ✅ Easy maintenance
- ✅ Code reusability
- ✅ Type safety
- ✅ Scalability
- ✅ API integration
- ✅ Testing
