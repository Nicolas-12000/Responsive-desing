"use client"
import React from 'react';
import { Party } from '@/data/netflix-data';

interface PartyCardProps {
  party: Party;
}

export const PartyCard: React.FC<PartyCardProps> = ({ party }) => {
  return (
    <div className="bg-[var(--card-bg)] rounded-2xl p-4 md:p-6 hover:shadow-lg transition-all hover:scale-[1.02]">
      <div className="relative mb-4">
        {/* Imagen grande de la película/serie */}
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden mx-auto mb-4">
          <img
            src={party.movieImage}
            className="w-full h-full object-cover"
            alt={party.name}
          />
        </div>
        {/* Avatares pequeños de los miembros */}
        <div className="flex justify-center items-center gap-1">
          {party.members.map((member, i) => (
            <img
              key={i}
              src={member}
              className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-[var(--card-bg)] shadow"
              alt=""
            />
          ))}
        </div>
      </div>
      <h3 className="font-semibold text-[var(--text-primary)] mb-1 text-center">{party.name}</h3>
      <p className="text-xs md:text-sm text-[var(--text-secondary)] text-center">{party.subtitle}</p>
    </div>
  );
};

interface PartiesSectionProps {
  parties: Party[];
}

export const PartiesSection: React.FC<PartiesSectionProps> = ({ parties }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">Parties</h2>
        <div className="flex-1 h-px bg-gray-300 dark:bg-gray-700"></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
        {parties.map((party, idx) => (
          <PartyCard key={idx} party={party} />
        ))}
      </div>
    </div>
  );
};

export default PartiesSection;