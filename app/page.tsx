"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Clock3, ShieldCheck, Sparkles, Wrench } from 'lucide-react';

const services = [
  { name: 'AC Repair', description: 'Rapid diagnostics and repair' },
  { name: 'Installation', description: 'Premium split and window setup' },
  { name: 'Gas Refill', description: 'Safe refrigerant top-up' },
  { name: 'AMC', description: 'Annual service protection' },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-10">
      <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/10 px-5 py-3 backdrop-blur-xl">
        <div className="text-lg font-semibold tracking-[0.3em] text-cyan-300">ARCTIC AC</div>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#book" className="hover:text-white">Book</a>
          <Link href="/admin" className="hover:text-white">Admin</Link>
        </nav>
      </header>

      <section className="mt-10 grid items-center gap-8 rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-glow backdrop-blur-2xl lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
            <Sparkles size={16} /> Premium HVAC care, reimagined
          </div>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Comfortable rooms, scheduled in minutes.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            Book expert AC repair, installation, deep cleaning, and AMC plans with real-time technician tracking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300">
              Book a service <ArrowRight size={18} />
            </a>
            <a href="#services" className="rounded-full border border-white/15 px-5 py-3 font-medium text-slate-200 transition hover:bg-white/10">
              Explore services
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
            <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-cyan-300" /> Verified technicians</div>
            <div className="flex items-center gap-2"><Clock3 size={18} className="text-cyan-300" /> Same-day bookings</div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-white/15 bg-slate-900/60 p-6">
          <div className="rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-blue-500/20 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-300">Live appointment</p>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-300">On time</span>
            </div>
            <div className="mt-6 text-3xl font-semibold text-white">Split AC Service</div>
            <div className="mt-2 text-slate-300">Today • 2:30 PM • Premium slot</div>
            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/10 p-3">
              <div className="rounded-full bg-cyan-400/20 p-3"><Wrench className="text-cyan-300" /></div>
              <div>
                <div className="font-medium text-white">Technician assigned</div>
                <div className="text-sm text-slate-300">Rahul • ETA 18 min</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="services" className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <div key={service.name} className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
            <div className="mb-3 inline-flex rounded-full bg-brand-500/15 p-2 text-cyan-300"><Wrench size={18} /></div>
            <h3 className="text-lg font-semibold text-white">{service.name}</h3>
            <p className="mt-2 text-sm text-slate-300">{service.description}</p>
          </div>
        ))}
      </section>

      <section id="book" className="mt-8 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 backdrop-blur-2xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">Booking flow</div>
            <h2 className="mt-2 text-2xl font-semibold text-white">From booking to completion in a single experience.</h2>
          </div>
          <Link href="/admin" className="rounded-full border border-cyan-400/30 px-4 py-2 text-sm text-cyan-200 transition hover:bg-cyan-400/10">
            Open Admin Console
          </Link>
        </div>
      </section>
    </main>
  );
}
