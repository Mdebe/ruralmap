'use client';

import { ArrowLeft, Menu, Bell, Filter } from 'lucide-react';
import Link from 'next/link';

type Action = 'menu' | 'back' | 'none';
type Trailing = 'bell' | 'filter' | 'none';

export default function ScreenHeader({
  title,
  subtitle,
  leading = 'back',
  trailing = 'none',
  backHref = '/',
}: {
  title: string;
  subtitle?: string;
  leading?: Action;
  trailing?: Trailing;
  backHref?: string;
}) {
  return (
    <div className="bg-forest px-5 pt-2 pb-4 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {leading === 'back' && (
            <Link href={backHref} className="rounded-full p-1 hover:bg-white/10" aria-label="Go back">
              <ArrowLeft size={20} />
            </Link>
          )}
          {leading === 'menu' && (
            <button className="rounded-full p-1 hover:bg-white/10" aria-label="Open menu">
              <Menu size={20} />
            </button>
          )}
          <h1 className="font-display text-[17px] font-semibold tracking-tight">{title}</h1>
        </div>
        {trailing === 'bell' && (
          <button className="rounded-full p-1 hover:bg-white/10" aria-label="Notifications">
            <Bell size={19} />
          </button>
        )}
        {trailing === 'filter' && (
          <button className="rounded-full p-1 hover:bg-white/10" aria-label="Filter">
            <Filter size={19} />
          </button>
        )}
      </div>
      {subtitle && <p className="mt-1 text-[12px] text-white/80">{subtitle}</p>}
    </div>
  );
}
