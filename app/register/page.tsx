'use client';

import { useState } from 'react';
import ScreenHeader from '@/components/ScreenHeader';
import FormField from '@/components/FormField';
import StepperField from '@/components/StepperField';
import BottomNav from '@/components/BottomNav';
import { Crosshair, Camera, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [occupants, setOccupants] = useState(5);
  const [gpsCaptured, setGpsCaptured] = useState(false);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => router.push('/dashboard'), 1100);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-sand">
      <ScreenHeader title="Register Household" backHref="/dashboard" />

      <form onSubmit={handleSubmit} className="flex-1 space-y-4 px-5 py-5">
        <FormField label="House Number" required placeholder="e.g. 1287" defaultValue="1287" />
        <FormField label="Surname" required placeholder="e.g. Ndlovu" defaultValue="Ndlovu" />
        <FormField label="Head of Household" required placeholder="Full name" defaultValue="Sabelo Ndlovu" />
        <FormField label="Phone Number" required type="tel" placeholder="082 000 0000" defaultValue="082 456 7890" />

        <StepperField label="Number of Occupants" required value={occupants} onChange={setOccupants} />

        <FormField label="Village" required placeholder="e.g. Mandlazini Area" defaultValue="Mandlazini Area" />
        <FormField label="Ward" required placeholder="e.g. 18" defaultValue="18" />

        <button
          type="button"
          onClick={() => setGpsCaptured(true)}
          className={`flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 text-[14px] font-semibold transition-colors ${
            gpsCaptured
              ? 'border-forest bg-forest-light text-forest'
              : 'border-forest text-forest hover:bg-forest-light/50'
          }`}
        >
          {gpsCaptured ? <Check size={16} /> : <Crosshair size={16} />}
          {gpsCaptured ? 'Location Captured' : 'Capture GPS Location'}
        </button>

        <button
          type="button"
          onClick={() => setPhotoTaken(true)}
          className={`flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 text-[14px] font-semibold transition-colors ${
            photoTaken
              ? 'border-ink bg-ink/5 text-ink'
              : 'border-ink/60 text-ink hover:bg-ink/5'
          }`}
        >
          {photoTaken ? <Check size={16} /> : <Camera size={16} />}
          {photoTaken ? 'Photo Added' : 'Take Photo'}
        </button>

        <button
          type="submit"
          className="w-full rounded-lg bg-forest py-3 text-[14px] font-bold text-white shadow-card hover:bg-forest-dark"
        >
          {submitted ? 'Saving…' : 'Save Household'}
        </button>

        {submitted && (
          <p className="text-center text-[12px] font-semibold text-forest">
            Household saved &middot; redirecting to dashboard
          </p>
        )}
      </form>

      <BottomNav />
    </main>
  );
}
