"use client"
import React from 'react';
import { Plus, Users } from 'lucide-react';

interface FriendsSidebarProps {
  avatars: string[];
}

export const FriendsSidebar: React.FC<FriendsSidebarProps> = ({ avatars }) => {
  return (
    <div className="hidden md:flex w-20 bg-[var(--sidebar-bg)] shadow-lg flex-col items-center py-6 gap-4 transition-colors">
      <button className="w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg">
        <Plus className="w-6 h-6" />
      </button>
      {avatars.map((avatar, idx) => (
        <button key={idx} className="relative">
          <img
            src={avatar}
            alt=""
            className="w-12 h-12 rounded-full hover:ring-2 ring-red-500 transition-all"
          />
        </button>
      ))}
    </div>
  );
};

export default FriendsSidebar;