# Settings Module - Quick Start Guide

## ✅ What Was Built

A complete **Settings Module** for your CRM with 6 functional pages:

1. **Leads Module** - Manage lead statuses and sources
2. **Contacts Module** - Manage contact tags and categories  
3. **Form Fields** - Create custom fields for leads, contacts, and deals
4. **Layouts** - Configure how fields are organized on pages
5. **Pipelines** - Manage sales pipelines and stages
6. **Conversion Mapping** - Map lead fields to contact fields

## 🎯 How to Access

1. **Start your dev server** (if not running):
   ```bash
   npm run dev
   ```

2. **Navigate to Settings**:
   - Log into your CRM
   - Click **Settings** in the main sidebar
   - You'll see a secondary sidebar with 6 options

3. **Try Each Module**:
   - `/settings/leads` - Lead configuration
   - `/settings/contacts` - Contact configuration
   - `/settings/fields` - Custom fields
   - `/settings/layouts` - Page layouts
   - `/settings/pipelines` - Pipeline management
   - `/settings/conversion` - Field mapping

## 🔧 What Works Right Now

### ✅ Fully Functional
- **Navigation** - Secondary sidebar with active state
- **CRUD Operations** - Add, Edit, Delete for all modules
- **Form Validation** - Required fields, confirmations
- **Local State** - All changes persist in memory
- **Responsive Design** - Works on mobile, tablet, desktop
- **Type Safety** - Full TypeScript support
- **Clean UI** - Glass morphism, dark theme

### 📝 Using Mock Data
All data is currently stored in local state using mock data from `src/settings/mock/index.ts`

## 🚀 Next Steps: Connect to Your API

### Option 1: Replace Mock Data with API Calls

In each page file (`src/settings/pages/*.tsx`), replace the mock data:

**Before:**
```tsx
import { mockLeadStatuses } from '../mock';
const [statuses, setStatuses] = useState(mockLeadStatuses);
```

**After:**
```tsx
import { leadsApi } from '../../api'; // Your API service

const [statuses, setStatuses] = useState([]);

useEffect(() => {
  const fetchStatuses = async () => {
    const data = await leadsApi.getStatuses();
    setStatuses(data);
  };
  fetchStatuses();
}, []);
```

### Option 2: Create API Services

Create new API service files similar to your existing ones:

```typescript
// src/api/settings.api.ts
import axiosInstance from './axiosInstance';

export const settingsApi = {
  // Lead Statuses
  getLeadStatuses: async () => {
    const response = await axiosInstance.get('/tenant/settings/lead-statuses');
    return response.data;
  },
  
  createLeadStatus: async (data) => {
    const response = await axiosInstance.post('/tenant/settings/lead-statuses', data);
    return response.data;
  },
  
  // ... more endpoints
};
```

### Option 3: Use Redux (Optional)

Create a settings slice in your Redux store:

```typescript
// src/store/slices/settingsSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { settingsApi } from '../../api/settings.api';

export const fetchLeadStatuses = createAsyncThunk(
  'settings/fetchLeadStatuses',
  async () => {
    return await settingsApi.getLeadStatuses();
  }
);

// ... etc
```

## 📁 Files Created

```
src/settings/
├── components/
│   ├── DataTable.tsx           ✅ Generic data table
│   ├── PageHeader.tsx          ✅ Page headers
│   ├── SettingsModal.tsx       ✅ Modal dialogs
│   ├── SettingsSidebar.tsx     ✅ Navigation sidebar
│   └── index.ts
├── layouts/
│   └── SettingsLayout.tsx      ✅ Two-column layout
├── mock/
│   └── index.ts                ✅ Mock data
├── pages/
│   ├── ContactsModulePage.tsx  ✅ Contacts settings
│   ├── ConversionMappingPage.tsx ✅ Field mapping
│   ├── FormFieldsPage.tsx      ✅ Custom fields
│   ├── LayoutsPage.tsx         ✅ Layout manager
│   ├── LeadsModulePage.tsx     ✅ Lead settings
│   ├── PipelinesPage.tsx       ✅ Pipeline manager
│   └── index.ts
├── types/
│   └── index.ts                ✅ TypeScript types
└── index.ts                    ✅ Module exports
```

Also updated:
- `src/App.tsx` - Added nested routes
- `SETTINGS_MODULE_README.md` - Full documentation

## 🎨 Customization

### Change Colors
All colors use your existing Tailwind config. To customize:

```tsx
// In any component, change the color classes:
className="bg-primary-500"  // Your brand color
className="bg-green-500"    // Success
className="bg-red-500"      // Danger
```

### Add New Setting Page

1. Create page in `src/settings/pages/NewPage.tsx`
2. Add route in `src/App.tsx`:
   ```tsx
   <Route path="newpage" element={<NewPage />} />
   ```
3. Add menu item in `src/settings/components/SettingsSidebar.tsx`

### Modify Table Columns

In any page, update the `columns` array:

```tsx
const columns = [
  { key: 'name', label: 'Name' },
  { 
    key: 'custom', 
    label: 'Custom Column',
    render: (item) => <span>{item.value}</span>
  },
];
```

## 💡 Tips

1. **Test with Mock Data First** - Everything works with mock data, test thoroughly before adding API
2. **Reuse Components** - The DataTable, Modal, and PageHeader are reusable
3. **Keep Types Updated** - Update `src/settings/types/index.ts` when adding fields
4. **Error Handling** - Add try-catch blocks when you integrate APIs
5. **Loading States** - Add loading spinners when fetching from API

## 🐛 Troubleshooting

**Settings not showing?**
- Clear browser cache
- Check if you're logged in
- Verify routes in browser console

**Sidebar not visible?**
- Check screen size (might need to scroll on mobile)
- Verify SettingsLayout is rendering

**Changes not persisting?**
- Currently using local state (expected)
- Will persist once connected to API

## 📚 Learning Resources

Want to understand the code better?

1. **Check `SETTINGS_MODULE_README.md`** - Detailed architecture docs
2. **Explore Components** - Start with `DataTable.tsx` to see generic component pattern
3. **Read Mock Data** - See `src/settings/mock/index.ts` for data structure
4. **Review Types** - Check `src/settings/types/index.ts` for TypeScript interfaces

## ✨ Features Highlights

- ✅ **6 Complete Pages** with CRUD operations
- ✅ **Beautiful UI** matching your CRM design
- ✅ **Type-Safe** with full TypeScript
- ✅ **Modular** and easy to extend
- ✅ **Responsive** works on all devices
- ✅ **API-Ready** structured for easy integration
- ✅ **Reusable Components** reduce code duplication
- ✅ **Form Validation** built-in
- ✅ **User-Friendly** with confirmations and feedback

## 🎉 You're All Set!

Your Settings module is ready to use. Click on Settings in your sidebar and start exploring!

For detailed architecture and API integration guide, see **SETTINGS_MODULE_README.md**.

---

Need help? Check the code comments - they explain where to add API calls! 🚀
