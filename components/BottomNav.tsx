'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Map, Search, FileBarChart2, UserRound } from 'lucide-react';

const items = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/map', label: 'Map', icon: Map },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/reports', label: 'Reports', icon: FileBarChart2 },
  { href: '/profile', label: 'Profile', icon: UserRound },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky bottom-0 flex items-center justify-between border-t border-line bg-paper px-4 py-2">
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className="flex flex-1 flex-col items-center gap-0.5 py-1 text-[10px]"
          >
            <Icon
              size={19}
              strokeWidth={active ? 2.4 : 1.8}
              className={active ? 'text-forest' : 'text-muted'}
            />
            <span className={active ? 'font-semibold text-forest' : 'text-muted'}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
