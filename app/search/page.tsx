'use client';

import { useMemo, useState } from 'react';
import ScreenHeader from '@/components/ScreenHeader';
import BottomNav from '@/components/BottomNav';
import HouseholdListItem from '@/components/HouseholdListItem';
import { searchHouseholds } from '@/lib/mockData';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';

const recent = ['Ndlovu', '1287', 'KMS-MDLZ-1287'];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchHouseholds(query), [query]);

  return (
    <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-sand">
      <ScreenHeader title="Search" backHref="/dashboard" />

      <div className="px-5 py-4">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3.5 py-2.5">
          <SearchIcon size={16} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by surname, house number or address…"
            className="flex-1 bg-transparent text-[14px] text-ink placeholder:text-muted/70 focus:outline-none"
          />
          <SlidersHorizontal size={16} className="text-muted" />
        </div>
      </div>

      {query.trim() === '' ? (
        <div className="px-5">
          <p className="mb-2 text-[12px] font-semibold text-muted">Recent Searches</p>
          <div className="flex flex-wrap gap-2">
            {recent.map((r) => (
              <button
                key={r}
                onClick={() => setQuery(r)}
                className="rounded-full border border-line bg-paper px-3 py-1.5 text-[12px] font-medium text-ink hover:border-forest hover:text-forest"
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1">
          <p className="px-5 pb-2 text-[12px] font-semibold text-muted">
            {results.length} {results.length === 1 ? 'Result' : 'Results'}
          </p>
          <div className="rounded-t-2xl border-t border-line bg-paper">
            {results.length > 0 ? (
              results.map((h) => <HouseholdListItem key={h.id} household={h} />)
            ) : (
              <p className="px-5 py-6 text-center text-[13px] text-muted">
                No households match &ldquo;{query}&rdquo;. Try a surname, house number, or
                digital address.
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex-1" />
      <BottomNav />
    </main>
  );
}
