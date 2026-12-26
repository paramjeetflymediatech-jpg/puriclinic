import React from 'react';
import Link from 'next/link';
import { FaChevronRight, FaClock, FaPhoneAlt, FaRupeeSign } from 'react-icons/fa';
import AppointmentForm from '@/components/AppointmentForm/AppointmentForm';
import Image from 'next/image';
import { CONTACT_INFO } from '@/constants/constantdata';
import { getPageSeo } from '@/lib/seo';

const contact_detail = CONTACT_INFO.contact_info;
export async function generateMetadata() {
  return getPageSeo('book-appointment');
}

export default function BookAppointment() {
  return (
    <>
      {/* Compact Header Banner */}
      <div className="relative pt-4 pb-4 md:pt-8 md:pb-8 overflow-hidden">
        <div className="container px-6 mx-auto relative z-10">
          <div className="relative h-[140px] md:h-[220px] rounded-[2rem] overflow-hidden flex flex-col items-start justify-center text-white px-6 md:px-16">
            <Image
              src="/bgimg.jpg"
              alt="Book Appointment at Puri Skin Clinic"
              fill
              className="object-cover -z-10 brightness-[0.4]"
              priority
            />
            <h1 className="font-heading text-3xl md:text-5xl font-bold mb-2 md:mb-4">Book Appointment</h1>

            <div className="flex items-center gap-2 text-xs md:text-sm font-medium opacity-80">
              <Link href="/" className="hover:text-[#EA6490] transition-colors">Home</Link>
              <FaChevronRight size={10} aria-hidden="true" />
              <span>Book Appointment</span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Form FIRST (accessible immediately on mobile) + Clinic Hours & Fees */}
      <section className="py-6 md:py-10 bg-slate-50/50">
        <div className="container px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.08)] bg-white">
            {/* Form Section */}
            <div className="lg:col-span-7 bg-[#EA6490] p-6 sm:p-10 md:p-14">
              <div className="mb-6 md:mb-8 text-white">
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-2">Book An Appointment</h2>
                <p className="opacity-90 text-sm sm:text-base">
                  Prior appointments only. Submit your details and our clinic team will call back during consultation hours.
                </p>
              </div>
              <AppointmentForm theme="pink" />
            </div>

            {/* Clinic Hours, Consultation Fees & Photo */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900 text-white">
              <div className="p-6 sm:p-10 space-y-6">
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EA6490]/20 text-[#EA6490] text-[10px] font-black uppercase tracking-widest">
                    Visit &amp; Fee Details
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-white">Consultation Hours &amp; Fees</h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                    <p className="font-bold text-[#EA6490] flex items-center gap-2 uppercase tracking-wider text-xs">
                      <FaClock aria-hidden="true" /> Clinic Opening Hours
                    </p>
                    <p className="text-slate-200 font-semibold">Mon – Sat: 5:30 PM – 8:00 PM</p>
                    <p className="text-slate-200 font-semibold">Sunday: 11:00 AM – 1:00 PM</p>
                    <p className="text-slate-400 text-xs pt-1">
                      Call-backs for online booking requests are handled during clinic hours (Mon–Sat 5:30–8:00 PM, Sun 11:00 AM–1:00 PM).
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                    <p className="font-bold text-[#4CA6AE] flex items-center gap-2 uppercase tracking-wider text-xs">
                      <FaRupeeSign aria-hidden="true" /> Consultation Fee
                    </p>
                    <p className="text-slate-200 font-semibold">In-Clinic Consultation: ₹600/-</p>
                    <p className="text-slate-200 font-semibold">Tele / Video Consultation: ₹2,000/-</p>
                    <p className="text-slate-400 text-xs pt-1">
                      *Rates may vary for follow-ups. Confirm at the clinic desk before visiting.
                    </p>
                  </div>

                  <a
                    href="tel:+919876170054"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-white text-slate-900 hover:bg-[#EA6490] hover:text-white py-3.5 px-6 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all"
                  >
                    <FaPhoneAlt aria-hidden="true" /> Call +91-9876170054
                  </a>
                </div>
              </div>

              <div className="relative min-h-[220px] hidden lg:block">
                <Image
                  src="/book-ap.jpg"
                  alt="Puri Skin Clinic Consultation"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#EA6490]/10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-10">
            <span className="text-[#EA6490] font-black uppercase tracking-[0.3em] text-[14px] block mb-3">Get In Touch</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900">Contact Us For Further Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contact_detail.map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-50 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all group">
                <div className="w-16 h-16 rounded-full bg-[#EA6490]/5 flex items-center justify-center text-[#EA6490] mb-6 group-hover:bg-[#EA6490] group-hover:text-white transition-all duration-300">
                  {React.cloneElement(item.icon, { size: 32 })}
                </div>
                <h3 className="text-[16px] font-black uppercase tracking-[0.2em] text-[#EA6490] mb-2">{item.label}</h3>
                {Array.isArray(item.value) ? item.value.map((val, idx) => (
                  <p key={idx} className="font-bold text-gray-900">{val}</p>
                )) : (
                  <p className="font-bold text-gray-900">
                    {item.label === "Location" ? (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#EA6490]">{item.value}</a>
                    ) : item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

