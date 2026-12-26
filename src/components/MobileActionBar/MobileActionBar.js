'use client';

import React from 'react';
import Link from 'next/link';
import { FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa';

export default function MobileActionBar() {
  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-[990] bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-[0_-8px_25px_rgba(0,0,0,0.08)]"
      role="region"
      aria-label="Quick clinic actions"
    >
      <div className="flex items-center gap-3 max-w-md mx-auto">
        <a
          href="tel:+919876170054"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 text-white py-3 px-4 rounded-full font-bold text-xs uppercase tracking-wider active:scale-95 transition-transform"
        >
          <FaPhoneAlt size={12} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <Link
          href="/book-appointment/"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#EA6490] text-white py-3 px-4 rounded-full font-bold text-xs uppercase tracking-wider active:scale-95 transition-transform shadow-md"
        >
          <FaCalendarCheck size={12} aria-hidden="true" />
          <span>Book Visit</span>
        </Link>
      </div>
    </div>
  );
}
