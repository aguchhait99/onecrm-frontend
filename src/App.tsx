import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { ProtectedRoute } from './components/ProtectedRoute';
import { MainLayout } from './layouts/MainLayout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Leads } from './pages/Leads';
import { Deals } from './pages/Deals';
import { Contacts } from './pages/Contacts';
import { Tasks } from './pages/Tasks';
import { Calendar } from './pages/Calendar';
import { Analytics } from './pages/Analytics';
import { Reports } from './pages/Reports';
// Settings Module
import { SettingsLayout } from './settings/layouts/SettingsLayout';
import {
  LeadsModulePage,
  ContactsModulePage,
  FormFieldsPage,
  LayoutsPage,
  PipelinesPage,
  ConversionMappingPage,
} from './settings/pages';
// User Management Module
import {
  ManageUsersPage,
  ManageTeamsPage,
  ProfilePermissionsPage,
  ManageShiftsPage,
} from './settings/user-management/pages';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="leads" element={<Leads />} />
            <Route path="deals" element={<Deals />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="reports" element={<Reports />} />
            
            {/* Settings Routes with Nested Layout */}
            <Route path="settings">
              <Route element={<SettingsLayout />}>
                <Route index element={<Navigate to="/settings/leads" replace />} />
                <Route path="leads" element={<LeadsModulePage />} />
                <Route path="contacts" element={<ContactsModulePage />} />
                <Route path="fields" element={<FormFieldsPage />} />
                <Route path="layouts" element={<LayoutsPage />} />
                <Route path="pipelines" element={<PipelinesPage />} />
                <Route path="conversion" element={<ConversionMappingPage />} />
                
                {/* User Management Routes */}
                <Route path="users">
                  <Route path="manage" element={<ManageUsersPage />} />
                  <Route path="teams" element={<ManageTeamsPage />} />
                  <Route path="permissions" element={<ProfilePermissionsPage />} />
                  <Route path="shifts" element={<ManageShiftsPage />} />
                </Route>
              </Route>
            </Route>
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
