'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Swal from '@/lib/swal';
import TurnstileWidget from '@/components/TurnstileWidget/TurnstileWidget';

const BlogSidebar = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const hasTurnstile = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (hasTurnstile && !turnstileToken) {
      Swal.fire({
        icon: 'error',
        title: 'Verification Required',
        text: 'Please complete the security verification.',
        confirmButtonColor: '#EA6490'
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, turnstileToken }),
      });
      const data = await res.json();
      if (res.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Thank you!',
          text: 'Your message has been sent successfully.',
          confirmButtonColor: '#EA6490'
        });
        setFormData({ name: '', phone: '', email: '', message: '' });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Send',
          text: data.error || 'Something went wrong. Please try again.',
          confirmButtonColor: '#EA6490'
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Failed to Send',
        text: 'Network error. Please try again.',
        confirmButtonColor: '#EA6490'
      });
    } finally {
      setIsSubmitting(false);
      if (hasTurnstile) {
        setTurnstileToken('');
        setTurnstileResetKey((k) => k + 1);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-28 z-20">
      <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden p-5 sm:p-6 lg:p-7 shadow-xl shadow-slate-200/50 border border-slate-100 transition-all">
        <div className="mb-5">
          <span className="text-[#EA6490] text-[10px] font-black uppercase tracking-widest mb-1.5 block">
            Get In Touch
          </span>
          <h3 className="text-slate-900 text-xl sm:text-2xl font-heading font-black leading-snug">
            Consult our <span className="text-[#EA6490]">Experts</span>
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-1.5 font-medium leading-relaxed">
            Have questions? Our clinical specialists are here to guide you toward your skin goals.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label htmlFor="sidebar-name" className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-3">
              Full Name
            </label>
            <input
              id="sidebar-name"
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-slate-50 rounded-xl px-4 py-2.5 sm:px-4 sm:py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EA6490]/20 transition-all font-medium border border-slate-100 text-xs sm:text-sm"
              required
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sidebar-phone" className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-3">
              Phone Number
            </label>
            <input
              id="sidebar-phone"
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-slate-50 rounded-xl px-4 py-2.5 sm:px-4 sm:py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EA6490]/20 transition-all font-medium border border-slate-100 text-xs sm:text-sm"
              required
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sidebar-email" className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-3">
              Email Address
            </label>
            <input
              id="sidebar-email"
              type="email"
              name="email"
              placeholder="E-mail"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-slate-50 rounded-xl px-4 py-2.5 sm:px-4 sm:py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EA6490]/20 transition-all font-medium border border-slate-100 text-xs sm:text-sm"
              required
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sidebar-message" className="text-slate-400 text-[10px] font-bold uppercase tracking-wider ml-3">
              Your Message
            </label>
            <textarea
              id="sidebar-message"
              name="message"
              placeholder="Your Message..."
              value={formData.message}
              onChange={handleChange}
              rows="3"
              className="w-full bg-slate-50 rounded-xl px-4 py-2.5 sm:px-4 sm:py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EA6490]/20 transition-all font-medium resize-none border border-slate-100 text-xs sm:text-sm"
              required
            ></textarea>
          </div>
          <TurnstileWidget
            onVerify={setTurnstileToken}
            onExpire={() => setTurnstileToken('')}
            onError={() => setTurnstileToken('')}
            resetKey={turnstileResetKey}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-slate-900 text-white font-black uppercase tracking-wider text-[11px] rounded-xl py-3 hover:bg-[#EA6490] transition-all duration-300 shadow-lg shadow-slate-900/10 active:scale-[0.99] mt-2 cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? 'Sending...' : 'Send Message Now'}
          </button>
          <p className="text-[11px] text-center text-slate-500 pt-1">
            By submitting, you agree to our{' '}
            <Link href="/privacy-policy/" className="text-[#EA6490] underline font-semibold">
              Privacy Policy
            </Link>.
          </p>
        </form>
      </div>
    </aside>
  );
};

export default BlogSidebar;
