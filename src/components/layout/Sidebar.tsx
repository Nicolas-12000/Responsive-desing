"use client"
import React, { useState } from 'react';
import { Radio, Heart, Calendar, Users, Settings, LogOut, X } from 'lucide-react';

interface SidebarProps {
  initialActiveMenu?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  initialActiveMenu = 'browse',
  isOpen = true,
  onClose
}) => {
  const [activeMenu, setActiveMenu] = useState(initialActiveMenu);

  return (
    <div 
      className={`${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} 
                  fixed md:relative inset-y-0 left-0 z-50 md:z-0
                  w-72 md:w-60 bg-[var(--sidebar-bg)] shadow-lg hidden md:flex flex-col
                  transition-transform duration-300 ease-in-out`}
    >
      <div className="p-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">Netflix.</h1>
        {onClose && (
          <button 
            className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            onClick={onClose}
          >
            <X className="w-5 h-5 text-[var(--text-primary)]" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 overflow-y-auto">
        <MenuSection 
          title="Menu" 
          items={[
            { id: 'browse', icon: <Radio className="w-5 h-5" />, label: 'Browse' },
            { id: 'watchlist', icon: <Heart className="w-5 h-5" />, label: 'Watchlist' },
            { id: 'coming', icon: <Calendar className="w-5 h-5" />, label: 'Coming soon' }
          ]}
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
        />
        
        <MenuSection 
          title="Social" 
          items={[
            { id: 'friends', icon: <Users className="w-5 h-5" />, label: 'Friends' },
            { id: 'parties', icon: <Radio className="w-5 h-5" />, label: 'Parties' }
          ]}
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
        />
        
        <MenuSection 
          title="General" 
          items={[
            { id: 'settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
            { id: 'logout', icon: <LogOut className="w-5 h-5" />, label: 'Log out' }
          ]}
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
        />
      </nav>
    </div>
  );
};

interface MenuItem {
  id: string;
  icon: React.ReactNode;
  label: string;
}

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  activeMenu: string;
  setActiveMenu: (menu: string) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ title, items, activeMenu, setActiveMenu }) => {
  return (
    <div className="mb-6">
      <p className="text-xs text-[var(--text-secondary)] mb-3 px-3">{title}</p>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveMenu(item.id)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors ${
            activeMenu === item.id 
              ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' 
              : 'text-[var(--text-primary)] hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          {item.icon}
          <span className="font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default Sidebar;