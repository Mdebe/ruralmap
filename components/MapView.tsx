'use client';

import { useMemo, useState } from 'react';
import { Home, Plus, Minus, LocateFixed } from 'lucide-react';
import { Household } from '@/lib/mockData';
import Link from 'next/link';

function project(households: Household[]) {
  const lats = households.map((h) => h.lat);
  const lngs = households.map((h) => h.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  return households.map((h) => ({
    ...h,
    x: ((h.lng - minLng) / (maxLng - minLng || 1)) * 86 + 7,
    y: 100 - (((h.lat - minLat) / (maxLat - minLat || 1)) * 86 + 7),
  }));
}

export default function MapView({
  households,
  highlightId,
  height = 'h-full',
}: {
  households: Household[];
  highlightId?: string;
  height?: string;
}) {
  const pins = useMemo(() => project(households), [households]);
  const [active, setActive] = useState<string | undefined>(highlightId ?? pins[0]?.id);
  const activeHousehold = pins.find((p) => p.id === active);

  return (
    <div className={`relative ${height} w-full overflow-hidden bg-[#3c4a3a]`}>
      {/* stylised satellite texture */}
      <div
        className="absolute inset-0 opacity-90"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #46583f 0 14px, #3c4a3a 14px 28px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 18px)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />

      {/* pins */}
      {pins.map((p) => (
        <button
          key={p.id}
          onClick={() => setActive(p.id)}
          className="group absolute -translate-x-1/2 -translate-y-full"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          aria-label={`House ${p.houseNumber}`}
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-lg transition-transform ${
              p.id === active ? 'scale-125 bg-clay' : 'bg-forest'
            }`}
          >
            <Home size={13} className="text-white" />
          </span>
          <span className="mx-auto block h-2 w-0.5 bg-white/70" />
        </button>
      ))}

      {/* "you are here" dot */}
      <span className="absolute left-[46%] top-[52%] flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white">
        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
      </span>

      {/* zoom controls */}
      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col overflow-hidden rounded-lg border border-white/20 bg-white shadow-card">
        <button className="flex h-9 w-9 items-center justify-center border-b border-line text-ink hover:bg-sand">
          <Plus size={16} />
        </button>
        <button className="flex h-9 w-9 items-center justify-center text-ink hover:bg-sand">
          <Minus size={16} />
        </button>
      </div>
      <button className="absolute bottom-20 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white text-forest shadow-card">
        <LocateFixed size={16} />
      </button>

      <p className="absolute bottom-2 left-3 text-[10px] font-semibold text-white/70">
        Google
      </p>

      {/* info card for active pin */}
      {activeHousehold && (
        <div className="absolute left-3 right-3 top-3 rounded-xl bg-paper p-3 shadow-card">
          <p className="text-[13px] font-bold text-ink">
            House {activeHousehold.houseNumber} &ndash; {activeHousehold.surname} Family
          </p>
          <p className="font-mono text-[11px] text-forest">{activeHousehold.digitalAddress}</p>
          <p className="mt-1 text-[11px] text-muted">
            {activeHousehold.village} &middot; {activeHousehold.occupants} Occupants &middot;{' '}
            {activeHousehold.phone}
          </p>
          <Link
            href={`/household/${activeHousehold.id}`}
            className="mt-2 inline-block rounded-lg bg-forest px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-forest-dark"
          >
            Directions
          </Link>
        </div>
      )}
    </div>
  );
}
