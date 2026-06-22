import ScreenHeader from '@/components/ScreenHeader';
import BottomNav from '@/components/BottomNav';
import { LogOut, ShieldCheck, RefreshCw, Settings, ChevronRight } from 'lucide-react';

const menu = [
  { icon: ShieldCheck, label: 'Verification Permissions' },
  { icon: RefreshCw, label: 'Sync Status' },
  { icon: Settings, label: 'App Settings' },
];

export default function ProfilePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-sand">
      <ScreenHeader title="Profile" backHref="/dashboard" />

      <div className="flex flex-col items-center gap-2 px-5 py-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-xl font-bold text-white">
          TN
        </div>
        <p className="text-[15px] font-bold text-ink">Thandiwe Nkosi</p>
        <p className="text-[12px] text-muted">Field Agent &middot; Mandlazini Area</p>
      </div>

      <div className="flex-1 px-5">
        <div className="divide-y divide-line rounded-2xl border border-line bg-paper">
          {menu.map(({ icon: Icon, label }) => (
            <button key={label} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-light text-forest">
                <Icon size={16} />
              </span>
              <span className="flex-1 text-[13px] font-semibold text-ink">{label}</span>
              <ChevronRight size={16} className="text-muted" />
            </button>
          ))}
        </div>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-clay/40 py-3 text-[14px] font-semibold text-clay hover:bg-clay-light">
          <LogOut size={16} /> Logout
        </button>
      </div>

      <BottomNav />
    </main>
  );
}
