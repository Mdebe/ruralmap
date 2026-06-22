'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Home,
  Map,
  Users,
  FileBarChart2,
  RefreshCw,
  UsersRound,
  Settings,
  LogOut,
  MapPin,
} from 'lucide-react';

const items = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/households', label: 'Households', icon: Home },
  { href: '/admin/map', label: 'Map', icon: Map },
  { href: '/admin/residents', label: 'Residents', icon: Users },
  { href: '/admin/reports', label: 'Reports', icon: FileBarChart2 },
  { href: '/admin/sync', label: 'Sync Status', icon: RefreshCw },
  { href: '/admin/users', label: 'Users', icon: UsersRound },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-60 flex-col bg-ink text-white/80">
      <div className="flex items-center gap-2 px-5 py-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest text-white">
          <MapPin size={16} />
        </span>
        <span className="font-display text-[16px] font-bold text-white">RuralMap</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${
                active ? 'bg-forest text-white' : 'hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <button className="mx-3 mb-5 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium hover:bg-white/5 hover:text-white">
        <LogOut size={16} />
        Logout
      </button>
    </aside>
  );
}
