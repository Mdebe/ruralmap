import { Check, Clock, X } from 'lucide-react';
import { HouseholdStatus } from '@/lib/mockData';

const config: Record<HouseholdStatus, { bg: string; fg: string; icon: typeof Check }> = {
  Verified: { bg: 'bg-forest-light', fg: 'text-forest', icon: Check },
  Pending: { bg: 'bg-amber-light', fg: 'text-amber', icon: Clock },
  Inactive: { bg: 'bg-clay-light', fg: 'text-clay', icon: X },
};

export default function StatusBadge({ status }: { status: HouseholdStatus }) {
  const { bg, fg, icon: Icon } = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${bg} ${fg}`}
    >
      <Icon size={12} strokeWidth={3} />
      {status}
    </span>
  );
}
