import ScreenHeader from '@/components/ScreenHeader';
import BottomNav from '@/components/BottomNav';
import { FileBarChart2, Download } from 'lucide-react';
import { stats } from '@/lib/mockData';

const reports = [
  { name: 'Household Census Summary', period: 'June 2026' },
  { name: 'Ward 18 Verification Report', period: 'June 2026' },
  { name: 'Pending Households Audit', period: 'May 2026' },
  { name: 'Resident Headcount by Village', period: 'May 2026' },
];

export default function ReportsPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-sand">
      <ScreenHeader title="Reports" backHref="/dashboard" />

      <div className="grid grid-cols-2 gap-3 px-5 py-4 text-center">
        <div className="rounded-xl border border-line bg-paper py-3">
          <p className="font-display text-lg font-bold text-ink">{stats.totalHouses.toLocaleString()}</p>
          <p className="text-[11px] text-muted">Total Houses</p>
        </div>
        <div className="rounded-xl border border-line bg-paper py-3">
          <p className="font-display text-lg font-bold text-ink">{stats.totalResidents.toLocaleString()}</p>
          <p className="text-[11px] text-muted">Total Residents</p>
        </div>
      </div>

      <div className="flex-1 px-5">
        <p className="mb-2 text-[12px] font-semibold text-muted">Available Reports</p>
        <div className="divide-y divide-line rounded-2xl border border-line bg-paper">
          {reports.map((r) => (
            <div key={r.name} className="flex items-center gap-3 px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-light text-forest">
                <FileBarChart2 size={16} />
              </span>
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-ink">{r.name}</p>
                <p className="text-[11px] text-muted">{r.period}</p>
              </div>
              <Download size={16} className="text-muted" />
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
