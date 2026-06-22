import Link from 'next/link';
import { Home, MapPin } from 'lucide-react';
import { Household } from '@/lib/mockData';
import StatusBadge from './StatusBadge';

export default function HouseholdListItem({
  household,
  distanceKm,
  showStatus = false,
}: {
  household: Household;
  distanceKm?: number;
  showStatus?: boolean;
}) {
  return (
    <Link
      href={`/household/${household.id}`}
      className="flex items-center gap-3 border-b border-line px-5 py-3 last:border-none hover:bg-forest-light/30"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-light text-forest">
        <Home size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-semibold text-ink">
          House {household.houseNumber} &ndash; {household.surname} Family
        </span>
        <span className="block font-mono text-[11px] text-forest">{household.digitalAddress}</span>
        <span className="flex items-center gap-1 text-[11px] text-muted">
          <MapPin size={11} /> {household.village}
          {distanceKm !== undefined && <span>&middot; {distanceKm.toFixed(1)} km</span>}
        </span>
      </span>
      {showStatus && <StatusBadge status={household.status} />}
    </Link>
  );
}
