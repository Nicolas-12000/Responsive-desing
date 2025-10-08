"use client"
import React from 'react';
import { Home, PlayCircle, Search, Users, Heart } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import Link from 'next/link';

export const MobileNavigation: React.FC = () => {
  const { theme, setTheme } = useTheme();
  
  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-[var(--sidebar-bg)] border-t border-gray-200 dark:border-gray-800 z-20">
      <div className="flex justify-around items-center px-2 py-3">
        <NavButton icon={<Home />} label="Home" href="/" />
        <NavButton icon={<PlayCircle />} label="Watch" href="/watch" />
        <NavButton icon={<Search />} label="Search" href="/search" />
        <NavButton icon={<Users />} label="Friends" href="/friends" />
        <button 
          onClick={toggleTheme}
          className="flex flex-col items-center justify-center gap-1 p-2 text-[var(--text-secondary)] hover:text-[var(--netflix-red)]"
        >
          <Heart className="w-6 h-6" />
          <span className="text-xs">Theme</span>
        </button>
      </div>
    </div>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  href: string;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, href }) => {
  return (
    <Link href={href} className="flex flex-col items-center justify-center gap-1 p-2 text-[var(--text-secondary)] hover:text-[var(--netflix-red)]">
      <div className="w-6 h-6">
        {icon}
      </div>
      <span className="text-xs">{label}</span>
    </Link>
  );
};

export default MobileNavigation;