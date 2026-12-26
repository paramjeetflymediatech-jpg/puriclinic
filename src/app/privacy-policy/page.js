import React from 'react';
import Link from 'next/link';
import { FaChevronRight, FaShieldAlt } from 'react-icons/fa';
import { getPageSeo } from '@/lib/seo';
import JsonLd from '@/components/Seo/JsonLd';

export async function generateMetadata() {
  return getPageSeo('privacy-policy');
}

export default async function PrivacyPolicyPage() {
  const seoData = await getPageSeo('privacy-policy');

  return (
    <div className="bg-white min-h-screen text-slate-800" style={{ fontFamily: "var(--font-nunito-sans), 'Nunito Sans', sans-serif" }}>
      <JsonLd schema={seoData.schema} />

      <section className="bg-slate-900 text-white py-14 px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70">
            <Link href="/" className="hover:text-[#EA6490] transition-colors">Home</Link>
            <FaChevronRight size={10} aria-hidden="true" />
            <span className="text-[#EA6490]">Privacy Policy</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}>
            Privacy Policy
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            How Puri Skin Clinic collects, uses, and protects your personal and enquiry information.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-14 space-y-10 leading-[1.8] text-slate-700">
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-start gap-4">
          <FaShieldAlt className="text-[#4CA6AE] text-2xl mt-1 flex-shrink-0" aria-hidden="true" />
          <p className="text-sm md:text-base font-medium">
            Puri Skin Clinic (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), located at 77, Vishal Nagar Ext, Pakhowal Road, Ludhiana, Punjab 141013, respects your privacy and handles personal enquiry details responsibly.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}>
            1. Information We Collect
          </h2>
          <p>
            When you submit an appointment request or contact enquiry through our website forms, we collect only the details you voluntarily provide:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Your name and contact details (phone number and optional email address).</li>
            <li>The skin or hair concern or message you choose to share for scheduling a consultation.</li>
            <li>Technical spam-prevention verification signals (such as Cloudflare Turnstile tokens) to protect forms from automated abuse.</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}>
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>To contact you back regarding appointment scheduling, consultation fees, and clinic availability.</li>
            <li>To prepare for your in-clinic or tele-consultation with Dr. Gurinderjit Singh Puri or Dr. Ashwajit Singh.</li>
            <li>We do not sell, rent, or trade your personal contact or health concern information to third parties.</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}>
            3. Data Storage, Security &amp; Retention
          </h2>
          <p>
            Enquiry details submitted on this website are transmitted over HTTPS and stored in our clinic&apos;s access-controlled database solely for patient coordination. Access is restricted to authorized clinic staff.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}>
            4. Analytics &amp; Cookies
          </h2>
          <p>
            We may use standard website analytics (such as Google Analytics / Tag Manager) to understand site traffic and improve user experience. You can control cookies through your browser settings at any time.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}>
            5. Your Rights &amp; Contact
          </h2>
          <p>
            You may request access to, correction of, or deletion of your submitted enquiry records by contacting us directly:
          </p>
          <p className="font-semibold text-slate-900">
            Email: <a href="mailto:puriskinclinic@gmail.com" className="text-[#EA6490] underline">puriskinclinic@gmail.com</a> | Phone:{' '}
            <a href="tel:+919876170054" className="text-[#EA6490] underline">+91-9876170054</a>
          </p>
        </div>
      </section>
    </div>
  );
}
