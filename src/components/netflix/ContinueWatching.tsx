"use client"
import React from 'react';
import { WatchItem } from '@/data/netflix-data';

interface WatchCardProps {
  item: WatchItem;
}

export const WatchCard: React.FC<WatchCardProps> = ({ item }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative rounded-xl overflow-hidden mb-3 aspect-video">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 md:top-3 left-2 md:left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {item.episode}
        </div>
        
        {/* Play button overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-red-600 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </div>
        </div>
      </div>
      <h3 className="font-semibold text-[var(--text-primary)]">{item.title}</h3>
    </div>
  );
};

interface ContinueWatchingProps {
  items: WatchItem[];
}

export const ContinueWatching: React.FC<ContinueWatchingProps> = ({ items }) => {
  return (
    <div>
      <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-4 md:mb-6">Continue watching</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
        {items.map((item, idx) => (
          <WatchCard key={idx} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ContinueWatching;