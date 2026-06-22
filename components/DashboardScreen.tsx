import { Home as HomeIcon, ShieldCheck, Clock, Users, UserPlus, MapIcon, Search, RefreshCw } from 'lucide-react';
import { stats, area, municipality } from '@/lib/mockData';
import StatCard from './StatCard';
import QuickAction from './QuickAction';
import { MapPin } from 'lucide-react';

export default function DashboardScreen() {
  return (
    <div className="flex h-full flex-col bg-sand">
      <div className="bg-forest px-5 pt-2 pb-5 text-white">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-[17px] font-semibold">Dashboard</h1>
          <span className="h-2 w-2 rounded-full bg-amber" />
        </div>
        <p className="mt-3 text-[15px] font-semibold">{area}</p>
        <p className="text-[12px] text-white/80">{municipality}</p>
      </div>

      <div className="-mt-3 px-5">
        <div className="flex items-center gap-2 rounded-xl bg-paper px-3 py-2 shadow-card">
          <MapPin size={15} className="text-forest" />
          <span className="text-[12px] font-semibold text-ink">Richards Bay &ndash; Mandlazini Area</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 pt-4">
        <StatCard icon={HomeIcon} value={stats.totalHouses.toLocaleString()} label="Total Houses" tone="forest" />
        <StatCard icon={ShieldCheck} value={stats.verifiedHouses.toLocaleString()} label="Verified Houses" tone="forest" />
        <StatCard icon={Clock} value={stats.pendingHouses} label="Pending Houses" tone="amber" />
        <StatCard icon={Users} value={stats.totalResidents.toLocaleString()} label="Total Residents" tone="ink" />
      </div>

      <div className="px-5 pt-5">
        <p className="mb-2 text-[13px] font-bold text-ink">Quick Actions</p>
        <div className="flex flex-col gap-2">
          <QuickAction icon={UserPlus} label="Register Household" href="/register" />
          <QuickAction icon={MapIcon} label="View Map" href="/map" />
          <QuickAction icon={Search} label="Search Household" href="/search" />
          <QuickAction icon={RefreshCw} label="Sync Data" href="/dashboard" />
        </div>
      </div>
      <div className="h-4" />
    </div>
  );
}
