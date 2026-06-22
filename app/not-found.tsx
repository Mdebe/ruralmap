import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-sand px-6 text-center">
      <p className="font-display text-2xl font-bold text-ink">Household not found</p>
      <p className="text-[14px] text-muted">
        We couldn&rsquo;t find a record at that address. Try searching by surname or house number.
      </p>
      <Link href="/search" className="mt-2 rounded-lg bg-forest px-5 py-2.5 text-[14px] font-bold text-white">
        Go to Search
      </Link>
    </main>
  );
}
