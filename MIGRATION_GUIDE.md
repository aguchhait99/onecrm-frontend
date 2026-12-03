# Step-by-Step Migration Guide for Remaining Pages

This guide provides copy-paste code snippets to quickly convert remaining pages to use real APIs.

---

## 🎯 Page 1: Dashboard (`src/pages/Dashboard.tsx`)

### Current Imports to Replace:
```typescript
// REMOVE
import { api } from '../services/api';

// ADD
import { fetchLeads } from '../store/slices/leadsSlice';
import { fetchDeals } from '../store/slices/dealsSlice';
import { fetchUpcomingTasks } from '../store/slices/tasksSlice';
```

### Replace useEffect:
```typescript
// REMOVE
useEffect(() => {
  const fetchData = async () => {
    const [leadsData, dealsData, tasksData] = await Promise.all([
      api.getLeads(),
      api.getDeals(),
      api.getTasks(),
    ]);
    // ... setState calls
  };
  fetchData();
}, []);

// ADD
useEffect(() => {
  dispatch(fetchLeads({ limit: 10 }));
  dispatch(fetchDeals({ limit: 10, status: 'OPEN' }));
  dispatch(fetchUpcomingTasks());
}, [dispatch]);
```

### Get Data from Redux:
```typescript
// ADD after useAppDispatch
const leads = useAppSelector(state => state.leads.items);
const deals = useAppSelector(state => state.deals.items);
const tasks = useAppSelector(state => state.tasks.items);
const loading = useAppSelector(state => 
  state.leads.loading || state.deals.loading || state.tasks.loading
);
```

### Calculate KPIs:
```typescript
// Update KPI calculations to use Redux data
const totalLeads = leads.length;
const totalDeals = deals.length;
const activeTasks = tasks.filter(t => t.status === 'todo').length;
const totalRevenue = deals
  .filter(d => d.stage === 'closed-won')
  .reduce((sum, d) => sum + d.value, 0);
```

---

## 🎯 Page 2: Deals (`src/pages/Deals.tsx`)

### Add Imports:
```typescript
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { 
  fetchDeals, 
  createDeal, 
  updateDealById, 
  deleteDealById 
} from '../store/slices/dealsSlice';
import type { CreateDealRequest, UpdateDealRequest } from '../api';
```

### Replace State and Data Fetching:
```typescript
// REMOVE
const [deals, setDeals] = useState<Deal[]>([]);
const [loading, setLoading] = useState(false);

useEffect(() => {
  const fetchData = async () => {
    const data = await api.getDeals();
    setDeals(data);
  };
  fetchData();
}, []);

// ADD
const dispatch = useAppDispatch();
const { items: deals, loading, error } = useAppSelector(state => state.deals);

useEffect(() => {
  dispatch(fetchDeals());
}, [dispatch]);
```

### Update Create Handler:
```typescript
// REMOVE
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const newDeal = await api.createDeal(formData);
  setDeals([newDeal, ...deals]);
};

// ADD
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Note: You'll need pipelineId and stageId - fetch pipelines first or use defaults
  const dealData: CreateDealRequest = {
    name: formData.title,
    pipelineId: 'default-pipeline-id', // TODO: Get from pipelines
    stageId: 'default-stage-id',       // TODO: Get from pipelines
    value: formData.value,
    expectedCloseDate: formData.closeDate,
    contactName: formData.contact,
    contactEmail: formData.email,
    company: formData.company,
  };
  
  const result = await dispatch(createDeal(dealData));
  if (createDeal.fulfilled.match(result)) {
    closeModal();
  }
};
```

### Update Edit Handler:
```typescript
// REMOVE
const handleEdit = (deal: Deal) => {
  setEditingDeal(deal);
  setFormData({
    title: deal.title,
    value: deal.value,
    // ... other fields
  });
};

const handleUpdate = async () => {
  const updated = await api.updateDeal(editingDeal.id, formData);
  setDeals(deals.map(d => d.id === editingDeal.id ? updated : d));
};

// ADD
const handleEdit = (deal: Deal) => {
  setEditingDeal(deal);
  setFormData({
    title: deal.title,
    value: deal.value,
    closeDate: deal.closeDate,
    contact: deal.contact,
    company: deal.company,
  });
  setIsModalOpen(true);
};

// In handleSubmit, update the if (editingDeal) block:
if (editingDeal) {
  const updateData: UpdateDealRequest = {
    name: formData.title,
    value: formData.value,
    expectedCloseDate: formData.closeDate,
    // Only include fields that changed
  };
  
  await dispatch(updateDealById({ id: editingDeal.id, data: updateData }));
  closeModal();
}
```

### Update Delete Handler:
```typescript
// REMOVE
const handleDelete = async (id: string) => {
  await api.deleteDeal(id);
  setDeals(deals.filter(d => d.id !== id));
};

// ADD
const handleDelete = async (id: string) => {
  if (confirm('Are you sure you want to delete this deal?')) {
    await dispatch(deleteDealById(id));
  }
};
```

---

## 🎯 Page 3: Tasks (`src/pages/Tasks.tsx`)

### Add Imports:
```typescript
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { 
  fetchTasks, 
  createTask, 
  updateTaskById, 
  completeTask,
  deleteTaskById 
} from '../store/slices/tasksSlice';
import type { 
  CreateActivityRequest, 
  UpdateActivityRequest,
  ActivityType,
  ActivityPriority 
} from '../api';
```

### Replace State and Fetching:
```typescript
// REMOVE
const [tasks, setTasks] = useState<Task[]>([]);

useEffect(() => {
  const data = await api.getTasks();
  setTasks(data);
}, []);

// ADD
const dispatch = useAppDispatch();
const { items: tasks, loading, error } = useAppSelector(state => state.tasks);

useEffect(() => {
  dispatch(fetchTasks({ status: 'SCHEDULED' }));
}, [dispatch]);
```

### Update Create Handler:
```typescript
// REMOVE
const handleCreate = async (formData) => {
  const newTask = await api.createTask(formData);
  setTasks([newTask, ...tasks]);
};

// ADD
const handleCreate = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const taskData: CreateActivityRequest = {
    type: 'TASK' as ActivityType,
    subject: formData.title,
    description: formData.description,
    dueAt: formData.dueDate,
    priority: formData.priority.toUpperCase() as ActivityPriority,
    // Optional: link to lead or deal
    leadId: formData.relatedTo?.type === 'lead' ? formData.relatedTo.id : undefined,
    dealId: formData.relatedTo?.type === 'deal' ? formData.relatedTo.id : undefined,
  };
  
  const result = await dispatch(createTask(taskData));
  if (createTask.fulfilled.match(result)) {
    closeModal();
  }
};
```

### Add Complete Handler:
```typescript
// ADD new handler for completing tasks
const handleComplete = async (taskId: string) => {
  await dispatch(completeTask({ 
    id: taskId, 
    outcome: 'Task completed successfully' 
  }));
};

// Use in UI
<button onClick={() => handleComplete(task.id)}>
  Mark Complete
</button>
```

---

## 🎯 Page 4: Calendar (`src/pages/Calendar.tsx`)

### Add Imports:
```typescript
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchTasks } from '../store/slices/tasksSlice';
```

### Replace Event Fetching:
```typescript
// REMOVE
const [events, setEvents] = useState<CalendarEvent[]>([]);

useEffect(() => {
  const data = await api.getCalendarEvents();
  setEvents(data);
}, []);

// ADD
const dispatch = useAppDispatch();
const tasks = useAppSelector(state => state.tasks.items);

useEffect(() => {
  dispatch(fetchTasks());
}, [dispatch]);

// Convert tasks to calendar events
const events: CalendarEvent[] = tasks.map(task => ({
  id: task.id,
  title: task.title,
  start: new Date(task.dueDate),
  end: new Date(task.dueDate),
  type: 'task' as const,
  attendees: [task.assignedTo],
  description: task.description,
}));
```

---

## 🎯 Page 5: Settings (`src/pages/Settings.tsx`)

### Add Imports:
```typescript
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchProfile, updateUserProfile } from '../store/slices/authSlice';
import type { UpdateProfileRequest } from '../api';
```

### Load Profile:
```typescript
// ADD
const dispatch = useAppDispatch();
const { user, loading } = useAppSelector(state => state.auth);

useEffect(() => {
  if (!user) {
    dispatch(fetchProfile());
  } else {
    // Populate form with user data
    setFormData({
      firstName: user.name.split(' ')[0],
      lastName: user.name.split(' ').slice(1).join(' '),
      email: user.email,
      // ... other fields
    });
  }
}, [dispatch, user]);
```

### Update Profile Handler:
```typescript
// REMOVE
const handleSave = async () => {
  await api.updateProfile(formData);
};

// ADD
const handleSave = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const updateData: UpdateProfileRequest = {
    firstName: formData.firstName,
    lastName: formData.lastName,
    phone: formData.phone,
    preferences: {
      notifications: {
        email: formData.emailNotifications,
        inApp: formData.inAppNotifications,
      },
      theme: formData.theme,
    },
  };
  
  const result = await dispatch(updateUserProfile(updateData));
  if (updateUserProfile.fulfilled.match(result)) {
    // Show success message
    toast.success('Profile updated successfully');
  }
};
```

---

## 🎯 Page 6: Contacts (`src/pages/Contacts.tsx`)

**⚠️ Note:** The Postman collection doesn't have a contacts endpoint. Options:

### Option A: Use Leads as Contacts
```typescript
import { fetchLeads } from '../store/slices/leadsSlice';

const Contacts = () => {
  const dispatch = useAppDispatch();
  const leads = useAppSelector(state => state.leads.items);
  
  useEffect(() => {
    dispatch(fetchLeads());
  }, [dispatch]);
  
  // Map leads to contact format
  const contacts = leads.map(lead => ({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    // ...
  }));
  
  return <ContactsList contacts={contacts} />;
};
```

### Option B: Create Contacts Aggregation
```typescript
// Create src/store/slices/contactsSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { leadsApi, dealsApi } from '../../api';

// Aggregate contacts from leads and deals
export const fetchAllContacts = createAsyncThunk(
  'contacts/fetchAll',
  async () => {
    const [leadsRes, dealsRes] = await Promise.all([
      leadsApi.getAll(),
      dealsApi.getAll(),
    ]);
    
    // Combine and deduplicate
    const contacts = new Map();
    
    leadsRes.leads.forEach(lead => {
      contacts.set(lead.email, {
        id: lead.id,
        name: `${lead.firstName} ${lead.lastName}`,
        email: lead.email,
        phone: lead.phone,
        company: lead.company,
        source: 'lead',
      });
    });
    
    dealsRes.deals.forEach(deal => {
      if (deal.contactEmail && !contacts.has(deal.contactEmail)) {
        contacts.set(deal.contactEmail, {
          id: deal.id,
          name: deal.contactName,
          email: deal.contactEmail,
          company: deal.company,
          source: 'deal',
        });
      }
    });
    
    return Array.from(contacts.values());
  }
);

// ... rest of slice
```

---

## 🎯 Page 7: Analytics (`src/pages/Analytics.tsx`)

### Aggregate Data from Multiple Slices:
```typescript
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchLeads } from '../store/slices/leadsSlice';
import { fetchDeals } from '../store/slices/dealsSlice';
import { fetchTasks } from '../store/slices/tasksSlice';
import { useMemo } from 'react';

const Analytics = () => {
  const dispatch = useAppDispatch();
  const leads = useAppSelector(state => state.leads.items);
  const deals = useAppSelector(state => state.deals.items);
  const tasks = useAppSelector(state => state.tasks.items);
  
  useEffect(() => {
    dispatch(fetchLeads());
    dispatch(fetchDeals());
    dispatch(fetchTasks());
  }, [dispatch]);
  
  // Calculate analytics
  const analytics = useMemo(() => {
    // Lead funnel
    const leadsByStatus = leads.reduce((acc, lead) => {
      acc[lead.status] = (acc[lead.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    // Revenue metrics
    const totalRevenue = deals
      .filter(d => d.stage === 'closed-won')
      .reduce((sum, d) => sum + d.value, 0);
    
    const pipelineValue = deals
      .filter(d => d.stage !== 'closed-lost')
      .reduce((sum, d) => sum + d.value, 0);
    
    // Activity metrics
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const taskCompletionRate = (completedTasks / tasks.length) * 100;
    
    // Time-based trends (group by month)
    const leadsByMonth = leads.reduce((acc, lead) => {
      const month = new Date(lead.createdAt).toLocaleString('default', { month: 'short' });
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return {
      leadsByStatus,
      totalRevenue,
      pipelineValue,
      taskCompletionRate,
      leadsByMonth,
    };
  }, [leads, deals, tasks]);
  
  return (
    <div>
      <ChartComponent data={analytics.leadsByStatus} />
      <RevenueWidget value={analytics.totalRevenue} />
      {/* ... more analytics components */}
    </div>
  );
};
```

---

## 🎯 Page 8: Reports (`src/pages/Reports.tsx`)

Similar to Analytics, aggregate data and generate reports:

```typescript
const Reports = () => {
  const leads = useAppSelector(state => state.leads.items);
  const deals = useAppSelector(state => state.deals.items);
  const tasks = useAppSelector(state => state.tasks.items);
  
  // Generate reports
  const salesReport = useMemo(() => {
    const won = deals.filter(d => d.stage === 'closed-won');
    const lost = deals.filter(d => d.stage === 'closed-lost');
    
    return {
      totalDeals: deals.length,
      wonDeals: won.length,
      lostDeals: lost.length,
      winRate: (won.length / (won.length + lost.length)) * 100,
      totalRevenue: won.reduce((sum, d) => sum + d.value, 0),
      averageDealSize: won.reduce((sum, d) => sum + d.value, 0) / won.length,
    };
  }, [deals]);
  
  const activityReport = useMemo(() => {
    const completed = tasks.filter(t => t.status === 'done').length;
    const pending = tasks.filter(t => t.status === 'todo').length;
    
    return {
      totalActivities: tasks.length,
      completed,
      pending,
      completionRate: (completed / tasks.length) * 100,
    };
  }, [tasks]);
  
  return (
    <div>
      <SalesReportCard data={salesReport} />
      <ActivityReportCard data={activityReport} />
      {/* Export buttons, date filters, etc. */}
    </div>
  );
};
```

---

## 🚀 Testing Checklist

After migrating each page:

```typescript
// 1. Check loading state
console.log('Loading:', loading);

// 2. Check data
console.log('Items:', items);

// 3. Check errors
console.log('Error:', error);

// 4. Test CRUD operations
// - Create new item
// - Edit existing item
// - Delete item
// - Refresh page (data should persist)

// 5. Check Network tab
// - Requests have Bearer token
// - Response is 200 OK
// - Data matches expected format

// 6. Check Redux DevTools
// - Actions dispatched correctly
// - State updated correctly
// - No console errors
```

---

## 🎉 You're Done!

Once all pages are migrated:

1. Delete old mock API: `rm src/services/api.ts`
2. Search for any remaining imports: `import { api } from '../services/api'`
3. Run the app and test all features
4. Celebrate! 🎊

---

## 💡 Pro Tips

1. **Start with simpler pages** (Settings, Profile) before complex ones (Dashboard, Analytics)
2. **Test as you go** - Don't migrate all pages at once
3. **Use TypeScript** - Let the compiler catch type errors
4. **Check the example** - Login and Leads pages are already migrated
5. **Read the types** - `/src/api/types.ts` has all request/response types
6. **Use Redux DevTools** - Monitor actions and state changes
7. **Check the console** - Errors will show up there first
8. **Test with backend** - Make sure your backend is running and accessible

---

**Need help? Check:**
- `API_INTEGRATION_COMPLETE.md` - Full implementation guide
- `API_QUICK_START.md` - Quick reference
- `/src/pages/Login.tsx` - Example auth page
- `/src/pages/Leads.tsx` - Example CRUD page
- `/src/api/types.ts` - All TypeScript types
