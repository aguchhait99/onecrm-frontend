import React from 'react';
import { Outlet } from 'react-router-dom';
import { SettingsSidebar } from '../components';

/**
 * Settings Layout Component
 * 
 * This layout provides a two-column layout for the settings section:
 * - Left sidebar with settings navigation menu
 * - Right content area where individual settings pages are rendered
 */
export const SettingsLayout: React.FC = () => {
  return (
    <div className="flex h-full gap-6">
      {/* Left Sidebar - Settings Navigation */}
      <SettingsSidebar />
      
      {/* Right Content Area - Settings Pages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        <Outlet />
      </div>
    </div>
  );
};
