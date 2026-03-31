'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0c29] via-[#1a1050] to-[#0f0c29]" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-0 right-1/4 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="group flex items-center gap-3">
            {/* Bus icon */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-200">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 6H16M3 10h18M5 6a2 2 0 00-2 2v8a2 2 0 002 2h1m12 0h1a2 2 0 002-2V8a2 2 0 00-2-2M7 18v1m10-1v1M7 18H17" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors duration-200 tracking-tight">
                BusGo
              </h1>
              <p className="text-xs text-indigo-300/80 -mt-0.5">Premium Bus Reservations</p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link href="/bookings">
              <button className="text-sm text-indigo-300 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/10">
                My Bookings
              </button>
            </Link>
            {pathname !== '/' && (
              <Link href="/">
                <button className="text-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all duration-200">
                  + New Booking
                </button>
              </Link>
            )}
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-6">
          <p className="text-indigo-200/70 text-sm flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-400" />
            Comfortable Journeys · Real-time Booking · Instant Confirmation
          </p>
        </div>
      </div>

      {/* Bottom gradient border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
    </header>
  );
}
