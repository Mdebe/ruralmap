import { LucideIcon } from 'lucide-react';

type Tone = 'forest' | 'amber' | 'clay' | 'ink';

const toneMap: Record<Tone, { bg: string; fg: string }> = {
  forest: { bg: 'bg-forest-light', fg: 'text-forest' },
  amber: { bg: 'bg-amber-light', fg: 'text-amber' },
  clay: { bg: 'bg-clay-light', fg: 'text-clay' },
  ink: { bg: 'bg-sand', fg: 'text-ink' },
};

export default function StatCard({
  icon: Icon,
  value,
  label,
  tone = 'forest',
}: {
  icon: LucideIcon;
  value: string | number;
  label: string;
  tone?: Tone;
}) {
  const t = toneMap[tone];
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-line bg-paper p-4 shadow-card">
      <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${t.bg} ${t.fg}`}>
        <Icon size={18} strokeWidth={2.2} />
      </div>
      <div>
        <p className="font-display text-xl font-bold leading-none text-ink">{value}</p>
        <p className="mt-1 text-[12px] text-muted">{label}</p>
      </div>
    </div>
  );
}
