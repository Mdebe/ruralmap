import DashboardScreen from '@/components/DashboardScreen';
import BottomNav from '@/components/BottomNav';

export default function DashboardPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[480px] flex-col bg-sand">
      <div className="flex-1">
        <DashboardScreen />
      </div>
      <BottomNav />
    </main>
  );
}
