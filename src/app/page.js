import React from 'react';
import Hero from '@/components/Hero/Hero';
import Services from '@/components/Services/Services';
import AboutSection from '@/components/About/AboutSection';
import ReasonsSection from '@/components/Reasons/ReasonsSection';
import FAQAccordion from '@/components/FAQAccordion/FAQAccordion';
import { FAQ_DATA } from '@/constants/constantdata';
import SuccessStoriesCarousel from '@/components/SuccessStoriesCarousel/SuccessStoriesCarousel';
import StatsStrip from '@/components/Stats/StatsStrip';
import DoctorBios from '@/components/Doctors/DoctorBios';
import TestimonialSlider from '@/components/TestimonialSlider/TestimonialSlider';
import { Testimonial, SuccessStory } from '@/lib/models';
import { getPageSeo } from '@/lib/seo';
import AppointmentCTA from '@/components/AppointmentCTA/AppointmentCTA';
import JsonLd from '@/components/Seo/JsonLd';
import FAQSchema from '@/components/Seo/FAQSchema';

export async function generateMetadata() {
  return getPageSeo('home');
}

export default async function Home() {
  const [seoData, testimonials, successStories] = await Promise.all([
    getPageSeo('home'),
    Testimonial.findAll({
      where: { is_active: true },
      order: [['createdAt', 'DESC']],
      limit: 20,
    }),
    SuccessStory.findAll({
      where: { is_active: true, media_type: 'image' },
      order: [['createdAt', 'DESC']],
      limit: 9,
    }),
  ]);

  return (
    <>
      <JsonLd schema={seoData.schema} />
      <FAQSchema faqs={FAQ_DATA.general} />
      <Hero />
      <Services/>
      <AboutSection/>
      <ReasonsSection />
      <DoctorBios />
      <SuccessStoriesCarousel title="Patient Transformations" initialStories={JSON.parse(JSON.stringify(successStories))} />
      <AppointmentCTA />
      <StatsStrip />
      <FAQAccordion faqs={FAQ_DATA.general} />
      <TestimonialSlider testimonials={JSON.parse(JSON.stringify(testimonials))} />
    </>
  );
}
