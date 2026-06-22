'use client';

export default function FormField({
  label,
  required,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-semibold text-ink">
        {label}
        {required && <span className="text-clay"> *</span>}
      </span>
      <input
        {...props}
        className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none"
      />
    </label>
  );
}
