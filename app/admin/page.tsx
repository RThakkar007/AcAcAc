import Link from 'next/link';
import type { Metadata } from 'next';
import { BarChart3, CalendarRange, Users, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Arctic AC Admin',
  description: 'Arctic AC operations dashboard',
};

const stats = [
  { label: 'Bookings', value: '248', icon: CalendarRange },
  { label: 'Customers', value: '1.2k', icon: Users },
  { label: 'Technicians', value: '64', icon: Wrench },
  { label: 'Revenue', value: '₹8.6L', icon: BarChart3 },
];

export default function AdminPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-6 py-8">
      <header className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-white">Arctic AC Admin Console</h1>
          <p className="mt-2 text-slate-300">Manage bookings, customers, services, and operations from one premium control center.</p>
        </div>
        <Link href="/" className="inline-flex w-fit items-center rounded-full border border-cyan-400/30 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-400/10">
          Back to Website
        </Link>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                  <div className="mt-2 text-2xl font-semibold text-white">{stat.value}</div>
                </div>
                <div className="rounded-full bg-cyan-400/10 p-3 text-cyan-300"><Icon size={20} /></div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold text-white">Recent bookings</h2>
          <div className="mt-4 space-y-3">
            {['AC Repair', 'Gas Refill', 'AMC'].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <div className="font-medium text-white">{item}</div>
                  <div className="text-sm text-slate-400">Today • Premium slot</div>
                </div>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">Assigned</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Operations panel</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <div>• Booking management</div>
            <div>• Customers and technicians</div>
            <div>• Service catalog and coupons</div>
            <div>• Payments and reports</div>
          </div>
        </div>
      </section>
    </main>
  );
}
