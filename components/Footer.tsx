'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative mt-20 pt-16 pb-8 px-6 overflow-hidden">
      {/* Top gradient border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-indigo-900/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 6H16M3 10h18M5 6a2 2 0 00-2 2v8a2 2 0 002 2h1m12 0h1a2 2 0 002-2V8a2 2 0 00-2-2M7 18v1m10-1v1M7 18H17" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">BusGo</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your premium online bus booking platform for seamless, comfortable travel experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[{ href: '/', label: 'Book Tickets' }, { href: '/bookings', label: 'My Bookings' }].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-indigo-300 transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-indigo-500 group-hover:w-2 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-5">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:support@busgo.com" className="text-sm text-slate-400 hover:text-indigo-300 transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-indigo-500 group-hover:w-2 transition-all" />
                  Email Support
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="text-sm text-slate-400 hover:text-indigo-300 transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-indigo-500 group-hover:w-2 transition-all" />
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-5">Legal</h3>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms & Conditions'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-slate-400 hover:text-indigo-300 transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-indigo-500 group-hover:w-2 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">© 2025 BusGo. All rights reserved.</p>
          <div className="flex gap-4">
            {['Facebook', 'Twitter', 'Instagram'].map(s => (
              <a key={s} href="#" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
