import ScreenHeader from '@/components/ScreenHeader';
import BottomNav from '@/components/BottomNav';
import StatusBadge from '@/components/StatusBadge';
import DigitalAddressStamp from '@/components/DigitalAddressStamp';
import { findHousehold, households } from '@/lib/mockData';
import { User, Phone, MapPinned, Hash, Users2, Compass, Navigation, Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return households.map((h) => ({ id: h.id }));
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line py-3 last:border-none">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-light text-forest">
        <Icon size={16} />
      </span>
      <div>
        <p className="text-[11px] text-muted">{label}</p>
        <p className="text-[14px] font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}

export default function HouseholdDetailsPage({ params }: { params: { id: string } }) {
  const household = findHousehold(params.id);
  if (!household) notFound();

  return (
    <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-sand">
      <ScreenHeader title="Household Details" backHref="/search" />

      <div className="h-40 w-full bg-[linear-gradient(135deg,#cfd9c2,#9fae8a)]" />

      <div className="flex-1 px-5 pb-5">
        <div className="-mt-6 flex items-center justify-between rounded-2xl bg-paper p-4 shadow-card">
          <div>
            <p className="text-[15px] font-bold text-ink">
              House {household.houseNumber} &ndash; {household.surname} Family
            </p>
            <p className="font-mono text-[12px] text-forest">{household.digitalAddress}</p>
          </div>
          <StatusBadge status={household.status} />
        </div>

        <div className="mt-4 rounded-2xl border border-line bg-paper p-2">
          <InfoRow icon={User} label="Head of Household" value={household.headOfHousehold} />
          <InfoRow icon={Phone} label="Phone Number" value={household.phone} />
          <InfoRow icon={MapPinned} label="Village" value={household.village} />
          <InfoRow icon={Hash} label="Ward" value={household.ward} />
          <InfoRow icon={Users2} label="Number of Occupants" value={String(household.occupants)} />
          <InfoRow
            icon={Compass}
            label="GPS Location"
            value={`${household.lat.toFixed(4)}, ${household.lng.toFixed(4)}`}
          />
        </div>

        <div className="mt-4">
          <DigitalAddressStamp
            address={household.digitalAddress}
            municipality="KMS"
            area={household.village.slice(0, 4).toUpperCase()}
            houseNumber={household.houseNumber}
            compact
          />
        </div>

        <div className="mt-4 flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-forest py-3 text-[14px] font-bold text-white hover:bg-forest-dark">
            <Navigation size={16} /> Directions
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-paper py-3 text-[14px] font-bold text-ink hover:bg-sand">
            <Share2 size={16} /> Share
          </button>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
