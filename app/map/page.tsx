'use client';

import { useState } from 'react';
import ScreenHeader from '@/components/ScreenHeader';
import BottomNav from '@/components/BottomNav';
import MapView from '@/components/MapView';
import HouseholdListItem from '@/components/HouseholdListItem';
import { households } from '@/lib/mockData';
import { List, Map as MapIcon, SlidersHorizontal } from 'lucide-react';

export default function MapPage() {
  const [view, setView] = useState<'map' | 'list'>('map');
  const subset = households.slice(0, 14);

  return (
    <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-sand">
      <ScreenHeader title="Map View" leading="menu" trailing="filter" backHref="/dashboard" />

      <div className="relative flex-1">
        {view === 'map' ? (
          <MapView households={subset} height="h-[560px]" />
        ) : (
          <div className="h-[560px] overflow-y-auto bg-paper">
            {subset.map((h) => (
              <HouseholdListItem key={h.id} household={h} showStatus />
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-line bg-paper px-5 py-2.5">
        <button
          onClick={() => setView('list')}
          className={`flex items-center gap-1.5 text-[13px] font-semibold ${
            view === 'list' ? 'text-forest' : 'text-muted'
          }`}
        >
          <List size={16} /> List View
        </button>
        <button
          onClick={() => setView('map')}
          className={`flex items-center gap-1.5 text-[13px] font-semibold ${
            view === 'map' ? 'text-forest' : 'text-muted'
          }`}
        >
          <MapIcon size={16} /> Map View
        </button>
        <button className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <BottomNav />
    </main>
  );
}
