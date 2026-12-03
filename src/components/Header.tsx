import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useRedux';
import { toggleSidebar } from '../store/slices/uiSlice';
import { logout } from '../store/slices/authSlice';
import { Menu, Search, Bell, LogOut, Settings, User } from 'lucide-react';
import { Menu as HeadlessMenu } from '@headlessui/react';

export const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/10">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16">
        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="hidden md:flex items-center flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search everything... (⌘K)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 glass-card text-sm focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Button */}
          <button className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors">
            <Search className="w-5 h-5" />
          </button>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-white/5 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
          </button>

          {/* User Menu */}
          <HeadlessMenu as="div" className="relative">
            <HeadlessMenu.Button className="flex items-center gap-2 p-2 hover:bg-white/5 rounded-lg transition-colors">
              <img
                src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'}
                alt={user?.name}
                className="w-8 h-8 rounded-full ring-2 ring-primary-500/30"
              />
              <span className="hidden lg:block text-sm font-medium">{user?.name}</span>
            </HeadlessMenu.Button>

            <HeadlessMenu.Items className="absolute right-0 mt-2 w-56 glass-card p-2 focus:outline-none">
              <HeadlessMenu.Item>
                {({ active }) => (
                  <button
                    onClick={() => navigate('/settings')}
                    className={`${
                      active ? 'bg-white/5' : ''
                    } flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </button>
                )}
              </HeadlessMenu.Item>
              <HeadlessMenu.Item>
                {({ active }) => (
                  <button
                    onClick={() => navigate('/settings')}
                    className={`${
                      active ? 'bg-white/5' : ''
                    } flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors`}
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                )}
              </HeadlessMenu.Item>
              <div className="my-1 h-px bg-white/10" />
              <HeadlessMenu.Item>
                {({ active }) => (
                  <button
                    onClick={handleLogout}
                    className={`${
                      active ? 'bg-red-500/10' : ''
                    } flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-red-400 transition-colors`}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                )}
              </HeadlessMenu.Item>
            </HeadlessMenu.Items>
          </HeadlessMenu>
        </div>
      </div>
    </header>
  );
};
