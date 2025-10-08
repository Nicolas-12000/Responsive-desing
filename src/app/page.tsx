"use client"
import React from 'react';

// Layouts
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { FriendsSidebar } from '@/components/layout/FriendsSidebar';
import { MobileNavigation } from '@/components/layout/MobileNavigation';

// Netflix components
import { Hero } from '@/components/netflix/Hero';
import { PartiesSection } from '@/components/netflix/PartiesSection';
import { ContinueWatching } from '@/components/netflix/ContinueWatching';

// Data
import { parties, continueWatching, friendsAvatars, featuredContent } from '@/data/netflix-data';

export default function NetflixTemplate() {
  return (
    <div className="flex h-screen bg-[var(--bg-secondary)] overflow-hidden">
      {/* Sidebar */}
      <Sidebar initialActiveMenu="browse" />

      <div className="flex-1 overflow-y-auto bg-[var(--bg-primary)] pb-16 md:pb-0">
        {/* Header */}
        <Header 
          username="Nicolás G." 
          level="12" 
          userImage="https://images.hdqwalls.com/wallpapers/grant-gustin-the-flash-pe.jpg" 
        />

        <div className="p-4 sm:p-6 md:p-8">
          {/* Hero Section - The Witcher */}
          <Hero 
            title={featuredContent.title}
            backgroundImage={featuredContent.background}
            matchPercentage={featuredContent.matchPercentage}
            seasons={featuredContent.seasons}
          />

          {/* Parties Section */}
          <PartiesSection parties={parties} />

          {/* Continue Watching */}
          <ContinueWatching items={continueWatching} />
        </div>
      </div>

      {/* Right Sidebar - Friends */}
      <FriendsSidebar avatars={friendsAvatars} />
      
      {/* Mobile Navigation */}
      <MobileNavigation />
    </div>
  );
}