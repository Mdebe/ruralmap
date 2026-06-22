import Link from 'next/link';
import { ChevronRight, LucideIcon } from 'lucide-react';

export default function QuickAction({
  icon: Icon,
  label,
  href,
}: {
  icon: LucideIcon;
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 transition-colors hover:border-forest/40 hover:bg-forest-light/40"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-light text-forest">
          <Icon size={16} strokeWidth={2.2} />
        </span>
        <span className="text-[14px] font-medium text-ink">{label}</span>
      </span>
      <ChevronRight size={16} className="text-muted" />
    </Link>
  );
}
