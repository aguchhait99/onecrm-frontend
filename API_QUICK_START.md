# Quick Start Guide: Using the New API Layer

## 🚀 Quick Reference

### Environment Setup
```bash
# 1. Copy environment file
cp .env.example .env

# 2. Update API base URL if needed
VITE_API_BASE_URL=http://localhost:3000/api/v1

# 3. Start your backend server
# Backend must be running on http://localhost:3000

# 4. Start frontend
npm run dev
```

---

## 📝 How to Use APIs in Components

### Option 1: Using Redux Thunks (Recommended)

**Best for:** Pages that need state management and caching

```typescript
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { fetchLeads, createLead } from '../store/slices/leadsSlice';
import type { CreateLeadRequest } from '../api';

function MyComponent() {
  const dispatch = useAppDispatch();
  const { items: leads, loading, error } = useAppSelector(state => state.leads);

  // Fetch data
  useEffect(() => {
    dispatch(fetchLeads());
  }, [dispatch]);

  // Create item
  const handleCreate = async (data: CreateLeadRequest) => {
    const result = await dispatch(createLead(data));
    if (createLead.fulfilled.match(result)) {
      console.log('Success!', result.payload);
    } else {
      console.error('Error:', result.payload);
    }
  };

  // Render
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{leads.map(lead => /* ... */)}</div>;
}
```

### Option 2: Direct API Calls

**Best for:** One-off operations, non-page components

```typescript
import { leadsApi } from '../api';
import type { CreateLeadRequest } from '../api';

async function directApiExample() {
  try {
    // GET
    const leads = await leadsApi.getAll({ page: 1, limit: 20 });
    
    // POST
    const newLead: CreateLeadRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    };
    const created = await leadsApi.create(newLead);
    
    // PUT
    await leadsApi.update('lead-id', { status: 'QUALIFIED' });
    
    // DELETE
    await leadsApi.delete('lead-id');
    
  } catch (error: any) {
    console.error('API Error:', error.message);
  }
}
```

---

## 📋 Available Redux Thunks

### Auth Thunks
```typescript
import { 
  loginUser,      // POST /tenant/auth/login
  signupUser,     // POST /tenant/auth/signup
  fetchProfile,   // GET /tenant/auth/profile
  updateUserProfile, // PUT /tenant/auth/profile
  logout          // Clear local state
} from '../store/slices/authSlice';

// Usage
await dispatch(loginUser({ email, password }));
await dispatch(signupUser({ organizationName, firstName, lastName, email, password }));
```

### Leads Thunks
```typescript
import {
  fetchLeads,      // GET /tenant/leads
  createLead,      // POST /tenant/leads
  updateLeadById,  // PUT /tenant/leads/:id
  deleteLeadById,  // DELETE /tenant/leads/:id
  fetchLeadById,   // GET /tenant/leads/:id
} from '../store/slices/leadsSlice';

// Usage
await dispatch(fetchLeads({ page: 1, status: 'NEW' }));
await dispatch(createLead({ firstName, lastName, email }));
await dispatch(updateLeadById({ id: 'lead-id', data: { status: 'QUALIFIED' } }));
```

### Deals Thunks
```typescript
import {
  fetchDeals,      // GET /tenant/deals
  createDeal,      // POST /tenant/deals
  updateDealById,  // PUT /tenant/deals/:id
  deleteDealById,  // DELETE /tenant/deals/:id
  fetchDealById,   // GET /tenant/deals/:id
} from '../store/slices/dealsSlice';
```

### Tasks/Activities Thunks
```typescript
import {
  fetchTasks,         // GET /tenant/activities
  fetchUpcomingTasks, // GET /tenant/activities/upcoming
  createTask,         // POST /tenant/activities
  updateTaskById,     // PUT /tenant/activities/:id
  completeTask,       // POST /tenant/activities/:id/complete
  deleteTaskById,     // DELETE /tenant/activities/:id
} from '../store/slices/tasksSlice';
```

---

## 🔍 Available API Services

### Direct API Imports
```typescript
import {
  authApi,          // Authentication
  leadsApi,         // Lead management
  dealsApi,         // Deal management
  pipelinesApi,     // Pipelines & Kanban
  activitiesApi,    // Activities/Tasks
  automationsApi,   // Automation rules
  notificationsApi, // Notifications
} from '../api';
```

### authApi Methods
```typescript
authApi.signup(data: SignupRequest): Promise<SignupResponse>
authApi.login(data: LoginRequest): Promise<LoginResponse>
authApi.getProfile(): Promise<ApiUser>
authApi.updateProfile(data: UpdateProfileRequest): Promise<ApiUser>
```

### leadsApi Methods
```typescript
leadsApi.create(data: CreateLeadRequest): Promise<ApiLead>
leadsApi.getAll(params?: LeadsListParams): Promise<LeadsListResponse>
leadsApi.getById(id: string): Promise<ApiLead>
leadsApi.update(id: string, data: UpdateLeadRequest): Promise<ApiLead>
leadsApi.delete(id: string): Promise<void>
```

### dealsApi Methods
```typescript
dealsApi.create(data: CreateDealRequest): Promise<ApiDeal>
dealsApi.getAll(params?: DealsListParams): Promise<DealsListResponse>
dealsApi.getById(id: string): Promise<ApiDeal>
dealsApi.update(id: string, data: UpdateDealRequest): Promise<ApiDeal>
dealsApi.delete(id: string): Promise<void>
dealsApi.addProduct(dealId: string, data: AddProductToDealRequest): Promise<void>
```

### pipelinesApi Methods
```typescript
pipelinesApi.create(data: CreatePipelineRequest): Promise<PipelineApi>
pipelinesApi.getAll(): Promise<PipelineApi[]>
pipelinesApi.getKanbanBoard(pipelineId: string): Promise<KanbanBoardResponse>
pipelinesApi.createStage(pipelineId: string, data: CreateStageRequest): Promise<PipelineStageApi>
pipelinesApi.getStages(pipelineId: string): Promise<PipelineStageApi[]>
pipelinesApi.reorderStages(data: ReorderStagesRequest): Promise<void>
```

### activitiesApi Methods
```typescript
activitiesApi.create(data: CreateActivityRequest): Promise<ApiActivity>
activitiesApi.getAll(params?: ActivitiesListParams): Promise<ActivitiesListResponse>
activitiesApi.getUpcoming(): Promise<ApiActivity[]>
activitiesApi.getById(id: string): Promise<ApiActivity>
activitiesApi.update(id: string, data: UpdateActivityRequest): Promise<ApiActivity>
activitiesApi.complete(id: string, data?: CompleteActivityRequest): Promise<ApiActivity>
activitiesApi.delete(id: string): Promise<void>
```

### notificationsApi Methods
```typescript
notificationsApi.getAll(params?: { page, limit, isRead }): Promise<NotificationsListResponse>
notificationsApi.getUnreadCount(): Promise<number>
notificationsApi.markAsRead(id: string): Promise<void>
notificationsApi.markAllAsRead(): Promise<void>
```

---

## 🎯 Common Patterns

### Pattern 1: Fetch List with Filters
```typescript
const MyPage = () => {
  const dispatch = useAppDispatch();
  const [filters, setFilters] = useState({ status: 'NEW' });

  useEffect(() => {
    dispatch(fetchLeads(filters));
  }, [dispatch, filters]);

  return (
    <select onChange={(e) => setFilters({ status: e.target.value })}>
      <option  value="NEW">New</option>
      <option  value="QUALIFIED">Qualified</option>
    </select>
  );
};
```

### Pattern 2: Create with Form
```typescript
const CreateForm = () => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector(state => state.leads);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data: CreateLeadRequest = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    };
    
    const result = await dispatch(createLead(data));
    if (createLead.fulfilled.match(result)) {
      // Success! Modal close, show toast, etc.
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create'}
      </button>
    </form>
  );
};
```

### Pattern 3: Optimistic Updates
```typescript
const handleUpdate = async (id: string, newData: UpdateLeadRequest) => {
  // Optimistically update UI
  dispatch(updateLeadPipelineStage({ leadId: id, stage: 'Qualified' }));
  
  try {
    // Persist to backend
    await dispatch(updateLeadById({ id, data: newData }));
  } catch (error) {
    // Revert on error
    dispatch(updateLeadPipelineStage({ leadId: id, stage: 'Previous Stage' }));
    alert('Failed to update');
  }
};
```

### Pattern 4: Loading/Error/Empty States
```typescript
const DataList = () => {
  const { items, loading, error } = useAppSelector(state => state.leads);

  if (loading) return <SkeletonTable />;
  
  if (error) return (
    <div className="alert alert-error">
      Error: {error}
    </div>
  );
  
  if (items.length === 0) return (
    <div className="empty-state">
      No items found
    </div>
  );

  return <Table data={items} />;
};
```

---

## 🔧 TypeScript Types Reference

### Request Types
```typescript
import type {
  // Auth
  SignupRequest,
  LoginRequest,
  UpdateProfileRequest,
  
  // Leads
  CreateLeadRequest,
  UpdateLeadRequest,
  LeadsListParams,
  
  // Deals
  CreateDealRequest,
  UpdateDealRequest,
  DealsListParams,
  
  // Activities
  CreateActivityRequest,
  UpdateActivityRequest,
  ActivitiesListParams,
  ActivityType,        // 'CALL' | 'EMAIL' | 'MEETING' | 'TASK' | 'DEADLINE'
  ActivityPriority,    // 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
  ActivityStatus,      // 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'
  
  // Pipelines
  CreatePipelineRequest,
  CreateStageRequest,
  ReorderStagesRequest,
} from '../api';
```

### Response Types
```typescript
import type {
  // Auth
  SignupResponse,
  LoginResponse,
  ApiUser,
  
  // Leads
  ApiLead,
  LeadsListResponse,
  LeadStatus,          // 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'UNQUALIFIED' | 'LOST'
  
  // Deals
  ApiDeal,
  DealsListResponse,
  DealStatus,          // 'OPEN' | 'WON' | 'LOST'
  
  // Activities
  ApiActivity,
  ActivitiesListResponse,
  
  // Pipelines
  PipelineApi,
  PipelineStageApi,
  KanbanBoardResponse,
  
  // Notifications
  ApiNotification,
  NotificationsListResponse,
} from '../api';
```

---

## 🚨 Error Handling

### Global Error Handler (Already Configured)
```typescript
// In axiosInstance.ts - already set up
// Automatically handles:
// - 401 → Logout and redirect to /login
// - Other errors → Returns { message, status, data }
```

### Handling Errors in Components
```typescript
try {
  await dispatch(createLead(data));
} catch (error: any) {
  // Error already in Redux state
  // Show toast/alert
  toast.error(error.message || 'Failed to create lead');
}

// OR access from Redux
const { error } = useAppSelector(state => state.leads);
{error && <Alert variant="error">{error}</Alert>}
```

---

## 🎨 UI States Checklist

For every data-fetching component:

```typescript
const MyComponent = () => {
  const { items, loading, error, total, page } = useAppSelector(state => state.x);

  // ✅ Loading state
  if (loading) return <Skeleton />;
  
  // ✅ Error state
  if (error) return <ErrorAlert message={error} />;
  
  // ✅ Empty state
  if (!loading && items.length === 0) {
    return <EmptyState onAction={() => {/* create */}} />;
  }
  
  // ✅ Success state with data
  return (
    <>
      <DataTable items={items} />
      <Pagination current={page} total={total} />
    </>
  );
};
```

---

## 🐛 Debugging Tips

### Check API Calls
```typescript
// Network tab in browser DevTools
// Look for:
// - Request URL: http://localhost:3000/api/v1/tenant/leads
// - Request Headers: Authorization: Bearer <token>
// - Response: JSON data or error
```

### Check Redux State
```typescript
// Install Redux DevTools extension
// Monitor actions: fetchLeads/pending → fetchLeads/fulfilled
// Inspect state: state.leads.items, state.leads.error
```

### Check Token
```typescript
// In browser console
localStorage.getItem('token')
localStorage.getItem('user')
```

### Test API Directly
```bash
# Test login
curl -X POST http://localhost:3000/api/v1/tenant/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# Test with token
curl -X GET http://localhost:3000/api/v1/tenant/leads \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## ✅ Migration Checklist

When converting a page:

- [ ] Import Redux thunks instead of `api.*` functions
- [ ] Replace `useState` for data with `useAppSelector`
- [ ] Call `dispatch(fetchX())` in `useEffect`
- [ ] Update create/update/delete handlers to use thunks
- [ ] Add loading state handling (`{loading && <Skeleton />}`)
- [ ] Add error state handling (`{error && <Alert />}`)
- [ ] Add empty state handling (`{items.length === 0 && <Empty />}`)
- [ ] Update form types to match API request types
- [ ] Test create, read, update, delete operations
- [ ] Verify token persistence across page refreshes

---

## 📞 Need Help?

1. **Check API types:** `/src/api/types.ts`
2. **Check Redux slices:** `/src/store/slices/`
3. **Check example implementation:** `/src/pages/Login.tsx`, `/src/pages/Leads.tsx`
4. **Check Postman collection:** `d:\workflow\postman\collection.json`
5. **Read full guide:** `API_INTEGRATION_COMPLETE.md`

---

**Happy Coding! 🚀**
