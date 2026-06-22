import { QrCode } from 'lucide-react';

export default function DigitalAddressStamp({
  address,
  municipality = 'Municipality',
  area = 'Area',
  houseNumber = 'House No.',
  compact = false,
}: {
  address: string;
  municipality?: string;
  area?: string;
  houseNumber?: string;
  compact?: boolean;
}) {
  const parts = address.split('-');
  const labels = [municipality, area, houseNumber];

  return (
    <div className="stamp-edge border-2 border-dashed border-forest/40 bg-paper p-4">
      <div className="flex items-center gap-4">
        {!compact && (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-ink text-white">
            <QrCode size={28} />
          </div>
        )}
        <div className="min-w-0">
          <p className="font-mono text-lg font-bold tracking-wider text-ink">{address}</p>
          <div className="mt-1 flex gap-3 text-[10px] text-muted">
            {parts.map((p, i) => (
              <span key={i} className="flex flex-col">
                <span className="font-mono font-semibold text-forest">{p}</span>
                <span>{labels[i]}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
