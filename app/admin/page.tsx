import AdminSidebar from '@/components/AdminSidebar';
import StatCard from '@/components/StatCard';
import StatusBadge from '@/components/StatusBadge';
import LineChart from '@/components/LineChart';
import DonutChart from '@/components/DonutChart';
import { Home, ShieldCheck, Clock, Users } from 'lucide-react';
import { stats, housesOverTime, housesByStatus, households } from '@/lib/mockData';

export default function AdminOverviewPage() {
  const recent = households.slice(0, 6);

  return (
    <div className="flex bg-sand">
      <AdminSidebar />

      <main className="flex-1 px-8 py-7">
        <h1 className="font-display text-2xl font-bold text-ink">Overview</h1>
        <p className="mt-0.5 text-[13px] text-muted">Mandlazini Area &middot; Richards Bay Municipality</p>

        <div className="mt-6 grid grid-cols-4 gap-4">
          <StatCard icon={Home} value={stats.totalHouses.toLocaleString()} label="Total Houses" tone="forest" />
          <StatCard icon={ShieldCheck} value={stats.verifiedHouses.toLocaleString()} label="Verified Houses" tone="forest" />
          <StatCard icon={Clock} value={stats.pendingHouses} label="Pending Houses" tone="amber" />
          <StatCard icon={Users} value={stats.totalResidents.toLocaleString()} label="Total Residents" tone="ink" />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="col-span-2 rounded-2xl border border-line bg-paper p-5 shadow-card">
            <p className="text-[13px] font-bold text-ink">Houses Over Time</p>
            <div className="mt-4">
              <LineChart data={housesOverTime} />
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-paper p-5 shadow-card">
            <p className="text-[13px] font-bold text-ink">Houses by Status</p>
            <div className="mt-4">
              <DonutChart data={housesByStatus} />
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-paper p-5 shadow-card">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[13px] font-bold text-ink">Recent Registrations</p>
            <a href="/admin/households" className="text-[12px] font-semibold text-forest hover:underline">
              View All
            </a>
          </div>
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-line text-[11px] uppercase tracking-wide text-muted">
                <th className="py-2 font-semibold">House No.</th>
                <th className="py-2 font-semibold">Surname</th>
                <th className="py-2 font-semibold">Head of Household</th>
                <th className="py-2 font-semibold">Village</th>
                <th className="py-2 font-semibold">Date</th>
                <th className="py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((h) => (
                <tr key={h.id} className="border-b border-line last:border-none">
                  <td className="py-2.5 font-medium text-ink">{h.houseNumber}</td>
                  <td className="py-2.5 text-ink">{h.surname}</td>
                  <td className="py-2.5 text-ink">{h.headOfHousehold}</td>
                  <td className="py-2.5 text-muted">{h.village}</td>
                  <td className="py-2.5 text-muted">
                    {new Date(h.registeredOn).toLocaleDateString('en-ZA', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-2.5">
                    <StatusBadge status={h.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
