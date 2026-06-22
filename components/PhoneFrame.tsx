import { Wifi, Signal, BatteryFull } from 'lucide-react';

export default function PhoneFrame({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="rounded-[2.5rem] border-[6px] border-ink bg-ink p-2 shadow-phone">
        <div className="relative overflow-hidden rounded-[2rem] bg-sand">
          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[11px] font-semibold text-ink">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <Signal size={13} strokeWidth={2.5} />
              <Wifi size={13} strokeWidth={2.5} />
              <BatteryFull size={15} strokeWidth={2.5} />
            </div>
          </div>
          <div className="h-[700px] overflow-y-auto scrollbar-none pb-2">{children}</div>
        </div>
      </div>
      {title && (
        <p className="mt-3 text-center font-display text-xs uppercase tracking-[0.2em] text-muted">
          {title}
        </p>
      )}
    </div>
  );
}
