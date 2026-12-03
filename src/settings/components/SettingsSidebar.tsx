import React from 'react';
import { NavLink } from 'react-router-dom';
import { Settings, Users, FileText, GitBranch, ArrowRightLeft, UserCog, Shield, Clock } from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    title: 'Module Settings',
    items: [
    //   { id: '1', label: 'Leads Module', path: '/settings/leads', icon: <Users className="w-5 h-5" /> },
    //   { id: '2', label: 'Contacts Module', path: '/settings/contacts', icon: <Users className="w-5 h-5" /> },
      { id: '3', label: 'Form Fields', path: '/settings/fields', icon: <FileText className="w-5 h-5" /> },
    //   { id: '4', label: 'Layouts', path: '/settings/layouts', icon: <Layout className="w-5 h-5" /> },
      { id: '5', label: 'Manage Pipelines', path: '/settings/pipelines', icon: <GitBranch className="w-5 h-5" /> },
      { id: '6', label: 'Conversion Mapping', path: '/settings/conversion', icon: <ArrowRightLeft className="w-5 h-5" /> },
    ],
  },
  {
    title: 'User Management',
    items: [
      { id: '7', label: 'Manage Users', path: '/settings/users/manage', icon: <UserCog className="w-5 h-5" /> },
      { id: '8', label: 'Manage Teams', path: '/settings/users/teams', icon: <Users className="w-5 h-5" /> },
      { id: '9', label: 'Profile Permissions', path: '/settings/users/permissions', icon: <Shield className="w-5 h-5" /> },
      { id: '10', label: 'Manage Shifts', path: '/settings/users/shifts', icon: <Clock className="w-5 h-5" /> },
    ],
  },
];

export const SettingsSidebar: React.FC = () => {
  return (
    <div className="w-64 glass-card h-full overflow-y-auto scrollbar-thin">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Settings className="w-6 h-6 text-primary-500" />
          <h2 className="text-xl font-bold">Settings</h2>
        </div>
        <p className="text-sm text-gray-400 mt-1">Configure your CRM</p>
      </div>
      
      <nav className="p-4 space-y-6">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 mb-2">
              {section.title}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-500/10 text-primary-400 border-l-2 border-primary-500'
                        : 'text-gray-400 hover:text-gray-100 hover:bg-white/5'
                    }`
                  }
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
};
