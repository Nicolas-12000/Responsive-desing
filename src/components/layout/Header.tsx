"use client"
import React, { useState } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';

interface HeaderProps {
  username: string;
  level: string;
  userImage: string;
  onMobileMenuToggle?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  username, 
  level, 
  userImage,
  onMobileMenuToggle 
}) => {
  const [showSearchOnMobile, setShowSearchOnMobile] = useState(false);

  return (
    <div className="bg-[var(--header-bg)] px-4 md:px-8 py-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="flex items-center gap-2 md:gap-4">
        {/* Hamburger menu on mobile */}
        <button 
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg md:hidden"
          onClick={onMobileMenuToggle}
        >
          <Menu className="w-5 h-5 text-[var(--text-primary)]" />
        </button>
        
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg hidden md:block">
          <ChevronLeft className="w-5 h-5 text-[var(--text-primary)]" />
        </button>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg hidden md:block">
          <ChevronRight className="w-5 h-5 text-[var(--text-primary)]" />
        </button>
        
        {/* Toggle search on mobile */}
        {showSearchOnMobile ? (
          <div className="fixed inset-0 bg-[var(--background)] z-20 flex items-center p-4 md:hidden">
            <button 
              onClick={() => setShowSearchOnMobile(false)}
              className="absolute top-4 right-4"
            >
              <X className="w-6 h-6 text-[var(--text-primary)]" />
            </button>
            <div className="w-full">
              <SearchBar fullWidth />
            </div>
          </div>
        ) : (
          <button 
            className="p-2 md:hidden"
            onClick={() => setShowSearchOnMobile(true)}
          >
            <Search className="w-5 h-5 text-[var(--text-primary)]" />
          </button>
        )}
        
        {/* Regular search bar on desktop */}
        <div className="hidden md:block">
          <SearchBar />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <NotificationButton />
        <ThemeToggle />
        <UserProfile 
          username={username} 
          level={level} 
          userImage={userImage} 
          hideName={true}
          className="md:hidden"
        />
        <UserProfile 
          username={username} 
          level={level} 
          userImage={userImage}
          className="hidden md:flex" 
        />
      </div>
    </div>
  );
};

interface SearchBarProps {
  fullWidth?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ fullWidth = false }) => {
  return (
    <div className={`relative ml-0 md:ml-4 ${fullWidth ? 'w-full' : ''}`}>
      <Search className="w-5 h-5 text-[var(--text-secondary)] absolute left-4 top-1/2 transform -translate-y-1/2" />
      <input
        type="text"
        placeholder="Search..."
        className={`pl-12 pr-12 py-2.5 ${fullWidth ? 'w-full' : 'w-[200px] md:w-[300px] lg:w-80'} 
                  bg-[var(--search-bg)] rounded-full text-sm text-[var(--text-primary)] 
                  placeholder-[var(--text-secondary)] focus:outline-none focus:ring-2 
                  focus:ring-red-500 dark:focus:ring-red-600 transition-colors`}
      />
    </div>
  );
};

const NotificationButton: React.FC = () => {
  return (
    <button className="relative p-2">
      <Bell className="w-6 h-6 text-[var(--text-primary)]" />
      <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
    </button>
  );
};

interface UserProfileProps {
  username: string;
  level: string;
  userImage: string;
  hideName?: boolean;
  className?: string;
}

const UserProfile: React.FC<UserProfileProps> = ({ 
  username, 
  level, 
  userImage, 
  hideName = false,
  className = ""
}) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={userImage}
        alt={username}
        className="w-10 h-10 rounded-full object-cover border-2 border-red-500"
      />
      {!hideName && (
        <div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">{username}</p>
          <p className="text-xs text-[var(--text-secondary)]">Level {level}</p>
        </div>
      )}
    </div>
  );
};

// Need to import these components
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default Header;