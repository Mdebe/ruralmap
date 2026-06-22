import Link from 'next/link';
import {
  MapPin,
  UserPlus,
  Map as MapIcon,
  Search,
  Navigation,
  FileBarChart2,
  ArrowRight,
  LayoutDashboard,
} from 'lucide-react';
import PhoneFrame from '@/components/PhoneFrame';
import DashboardScreen from '@/components/DashboardScreen';

const features = [
  { icon: UserPlus, label: 'Register Households', href: '/register' },
  { icon: MapIcon, label: 'Map Homes on Google Maps', href: '/map' },
  { icon: Search, label: 'Generate Digital Addresses', href: '/search' },
  { icon: Navigation, label: 'Easy Deliveries & Directions', href: '/map' },
  { icon: FileBarChart2, label: 'Accurate Census & Reports', href: '/reports' },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-sand">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-white">
              <MapPin size={20} />
            </span>
            <span className="font-display text-2xl font-bold text-ink">RuralMap</span>
          </div>
          <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.18em] text-forest">
            Every Home. Mapped.
          </p>

          <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            A smart household registry and mapping solution for rural communities.
          </h1>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-forest/30 bg-forest-light px-4 py-2 text-[13px] font-semibold text-forest">
            <MapPin size={14} /> Richards Bay &ndash; Mandlazini Area
          </div>

          <ul className="mt-7 space-y-3">
            {features.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="group flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3 transition-colors hover:border-forest/40"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-light text-forest">
                    <Icon size={17} />
                  </span>
                  <span className="flex-1 text-[14px] font-semibold text-ink">{label}</span>
                  <ArrowRight size={15} className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-forest" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg bg-forest px-5 py-3 text-[14px] font-bold text-white shadow-card hover:bg-forest-dark"
            >
              Open the App
            </Link>
            <Link
              href="/admin"
              className="flex items-center gap-2 rounded-lg border border-line bg-paper px-5 py-3 text-[14px] font-bold text-ink hover:bg-sand"
            >
              <LayoutDashboard size={16} /> Admin Overview
            </Link>
          </div>
        </div>

        <PhoneFrame title="Dashboard">
          <DashboardScreen />
        </PhoneFrame>
      </div>
    </main>
  );
}
