'use client';

import { Minus, Plus } from 'lucide-react';

export default function StepperField({
  label,
  required,
  value,
  onChange,
  min = 1,
  max = 20,
}: {
  label: string;
  required?: boolean;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-[12px] font-semibold text-ink">
        {label}
        {required && <span className="text-clay"> *</span>}
      </span>
      <div className="flex items-center justify-between rounded-lg border border-line bg-paper px-3.5 py-2">
        <span className="text-[14px] font-semibold text-ink">{value}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Decrease ${label}`}
            onClick={() => onChange(Math.max(min, value - 1))}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-ink hover:bg-sand"
          >
            <Minus size={14} />
          </button>
          <button
            type="button"
            aria-label={`Increase ${label}`}
            onClick={() => onChange(Math.min(max, value + 1))}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-forest text-white hover:bg-forest-dark"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
