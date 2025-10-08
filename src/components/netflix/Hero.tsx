"use client"
import React from 'react';
import { Play, Plus } from 'lucide-react';

interface HeroProps {
  title: string;
  backgroundImage: string;
  matchPercentage?: number;
  seasons?: number;
}

export const Hero: React.FC<HeroProps> = ({ 
  title, 
  backgroundImage,
  matchPercentage = 95,
  seasons = 2
}) => {
  return (
    <div className="relative rounded-xl md:rounded-3xl overflow-hidden mb-6 md:mb-8 h-48 sm:h-72 md:h-96 bg-gradient-to-r from-gray-700 to-gray-500">
      <img
        src={backgroundImage}
        alt={title}
        className="w-full h-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/30">
        <div className="p-4 sm:p-8 md:p-12 h-full flex flex-col justify-end">
          <div className="mb-2 md:mb-4 flex flex-wrap items-center gap-2 md:gap-3">
            <span className="text-white text-xs md:text-sm">10XP / episode</span>
            <div className="hidden sm:flex items-center gap-1">
              {[1, 2, 3].map((i) => (
                <img
                  key={i}
                  src={`https://images.unsplash.com/photo-${1535713875002 + i * 1000}-d1d0cf377fde?w=30&h=30&fit=crop`}
                  className="w-4 h-4 md:w-6 md:h-6 rounded-full border-2 border-white"
                  alt=""
                />
              ))}
              <span className="text-white text-xs md:text-sm ml-2">+5 friends are watching</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-2 md:mb-4">{title}</h1>
          <div className="flex items-center gap-4 mb-4 md:mb-6">
            <span className="text-green-400 text-xs md:text-sm font-semibold">{matchPercentage}% Match</span>
            <span className="text-white text-xs md:text-sm">{seasons} seasons</span>
          </div>
          <div className="flex gap-2 md:gap-3">
            <button className="px-4 md:px-8 py-2 md:py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold flex items-center gap-1 md:gap-2 transition-colors">
              <Play className="w-4 h-4 md:w-5 md:h-5" strokeWidth={3} />
              <span className="text-sm md:text-base">Watch</span>
            </button>
            <button className="p-2 md:p-3 bg-gray-700/80 hover:bg-gray-600 text-white rounded-lg transition-colors">
              <Plus className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;