import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaCheckCircle,
  FaStar,
  FaPhoneAlt,
  FaCalendarCheck,
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
  FaInstagram,
  FaFacebookF,
  FaUserMd,
  FaStethoscope,
  FaMicroscope,
  FaShieldAlt,
  FaBookOpen,
  FaArrowRight,
  FaQuoteLeft,
  FaCreditCard,
  FaVideo,
  FaHospitalUser,
  FaClipboardList,
} from 'react-icons/fa';
import { getPageSeo } from '@/lib/seo';
import { SuccessStory } from '@/lib/models';
import JsonLd from '@/components/Seo/JsonLd';
import FAQSchema from '@/components/Seo/FAQSchema';
import FAQAccordion from '@/components/FAQAccordion/FAQAccordion';
import { FAQ_DATA } from '@/constants/constantdata';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getPageSeo('best-skin-doctor-in-ludhiana');
}

const TRUST_HIGHLIGHTS = [
  { value: '50+ Years', label: 'Combined Experience' },
  { value: '1 Lakh+', label: 'Patients Treated' },
  { value: '4.9★ Rating', label: '860+ Google Reviews' },
  { value: 'Board-Certified', label: 'MD Dermatologists' },
  { value: 'DMCH Alumni', label: 'Clinical Legacy' },
];

const PATIENT_VALUES = [
  'Well-Qualified (MD Dermatologists)',
  'Regular participation in medical conferences and seminars',
  'Humble and polite',
  'Patient-centric approach',
  'Hands-on experience on latest and advanced equipment',
  'Understand the patient history and follow a diagnosis first approach',
  'Believes in treating skin problem from root (not just symptoms)',
  'Customized and personalized dermatology treatments',
];

const WHO_WE_TREAT = [
  {
    title: 'Women and homemakers',
    desc: 'Pigmentation, skin brightening, hair fall, melasma and other everyday skin concerns',
  },
  {
    title: 'Brides and grooms-to-be',
    desc: 'Pre-wedding skin treatments such as skin glow, acne marks, hair care and laser facial hair removal or beard shaping.',
  },
  {
    title: 'Pregnant women and new mothers',
    desc: 'Stretch marks reduction, pregnancy-related pigmentation and postpartum hair fall',
  },
  {
    title: 'Working professionals',
    desc: 'Acne scar/marks, dull skin, tanning, hair fall/loss, stress-related skin and scalp problems',
  },
  {
    title: 'Teenagers',
    desc: 'Oily skin, breakouts, pimple marks, early pigmentation and more',
  },
  {
    title: 'Children (pediatric dermatology)',
    desc: 'Our child skin specialists in Ludhiana treat eczema, rashes, warts, birth marks, fungal infections and sensitive skin issues',
  },
  {
    title: 'Men',
    desc: 'Dandruff, hair-loss, hair-regrowth treatments, beard-area skin problems etc.',
  },
  {
    title: 'Senior citizens',
    desc: 'Dry, itchy skin, sagged skin, age spots, nail problems, fungal infections',
  },
  {
    title: 'People in front of the camera (influencers, models, celebrities)',
    desc: 'Skin brightening, laser hair removal and shaping, anti-ageing, pigmentation and acne marks',
  },
  {
    title: 'Sports people',
    desc: 'Sweat-related acne, tanning, heat rashes, fungal infections etc.',
  },
];

const CONDITIONS_TREATED = [
  {
    title: 'Skin Doctor for Allergic and Inflammatory Skin Concerns',
    desc: 'Eczema (chamri ki allergy, sukhi khujli wali chamri), atopic dermatitis, contact allergies (including hair dye/PPD reactions), psoriasis, lichen planus, rashes, and steroid-damaged skin, Urticaria (hives)',
  },
  {
    title: 'Skin Specialist for Pigmentation and Colour Disorders',
    desc: 'Melasma (jhaiyan, chhaiyan, chehre pe kaale dhabbe), Vitiligo (safed daag, safed dhabbe), Tanning and sun damage (dhoop se kala hona), Dark spots and uneven skin tone (chehre pe daag-dhabbe), post-acne marks (muhasiyan ke daag)',
  },
  {
    title: 'Skin Infections & Growths',
    desc: 'Fungal infections (daad, khaaj, khujli, ringworm), Bacterial infections (phode-phunsi, boils), Viral infections such as Warts (masse), herpes etc, Scabies (khaaj, raat ko khujli), keloids, skin tags, moles, seborrheic keratosis etc.',
  },
  {
    title: 'Expert Management for Acne, Scars and Hormonal Skin Problems',
    desc: 'Acne and pimples (muhase, kil, pimple), Acne scars (muhasiyan ke nishan, gadde), Stretch marks (pet ya jaangh pe lakeeren), Hormonal acne and PCOS-related skin problems',
  },
  {
    title: 'Dermatologist for Hair and Scalp Conditions',
    desc: 'Hair fall and thinning, dandruff and scalp disorders, receding hairlines, pattern baldness, hair regrowth, Alopecia areata',
  },
  {
    title: 'Skin Doctor for Anti-Ageing Conditions',
    desc: 'Open pore, fine lines, under eye circles, freckles, wrinkles, skin concerns due to pollution and other weather conditions etc.',
  },
];

const TREATMENTS = [
  { name: 'Laser Resurfacing Treatment', href: '/acne-treatment/' },
  { name: 'Chemical Peels', href: '/chemical-peel/' },
  { name: 'Microneedling', href: '/dermapen/' },
  { name: 'Punch Excision', href: null },
  { name: 'Dermal Fillers', href: '/fillers/' },
  { name: 'Subcision', href: null },
  { name: 'Dermabrasion', href: null },
  { name: 'Botox', href: '/botox/' },
  { name: 'Drainage and Extraction', href: null },
  { name: 'Skin brightening Treatment', href: '/skin-related-services/' },
  { name: 'Skin tightening', href: '/radio-frequency/' },
  { name: 'Hair regrowth', href: '/hair-related-services/' },
  { name: 'Hair transplant', href: '/hair-transplantation/' },
  { name: 'Mesotherapy', href: '/mesotherapy/' },
  { name: 'Anti-Ageing', href: '/non-surgical-facelift/' },
  { name: 'PRP/GFC/Exosomes', href: '/prp-for-hair-and-skin/' },
  { name: 'Laser Hair Reduction / Removal', href: '/laser-hair-removal/' },
  { name: 'Tattoo & Birthmark Removal (Q-Switched / Pico Laser)', href: null },
];

const EQUIPMENT_LIST = [
  'Digital Dermatoscope & Scalp Scanner',
  'Quadruple Wavelength Diode Laser (German Tech)',
  'Fractional CO2 Laser',
  'Q-Switched Toning Laser',
  'HIFU (High-Intensity Focused Ultrasound)',
  'Medical-Grade PRP/GFC Centrifuge Systems',
  'Ellman Radiofrequency (RF) Unit',
  'Automated Dermapen & Medical-Grade Dermarollers',
  'Sterile Exosome Formulations',
  'Transdermal Delivery Systems',
];

const REVIEWS = [
  {
    label: 'Review 1',
    author: 'Manesh Bhatia',
    text: "Genuinely very nice people more than doctors. Their way of diagnosing is exact and very precise. My pigmentation treatment has been handled by them very meticulously and gently. There was complete hand holding throughout the journey and I'm amazed by how good doctors can be. They are not greedy, they are very genuine and humble. Too good",
  },
  {
    label: 'Review 2',
    author: 'Mohit Kumar',
    text: 'I had hair thinning like my scalp was visible so i contacted Dr. Ashwajit. Doctor suggested me to take patience as it will take 6 months for treatment. I started treatment and it worked well .i noticed the improvement after 3 months. Now i have good hair volume. Thanks to doctor . Highly recommended 👍',
  },
  {
    label: 'Review 3',
    author: 'Aashish Binjola',
    text: 'I visited for acne scars that had been bothering me for a long time. The doctor examined my skin carefully and explained which procedures would actually help instead of promising instant results. I completed my sessions and can clearly notice improvement in the texture of my skin. Happy with both the treatment and the way everything was explained.',
  },
];

const FALLBACK_CASE_STUDIES = [
  { id: 'fallback-1', image_url: '/success-story/success-1.png', title: 'Skin & Hair Transformation Case Study 1' },
  { id: 'fallback-2', image_url: '/success-story/success-2.png', title: 'Skin & Hair Transformation Case Study 2' },
  { id: 'fallback-3', image_url: '/success-story/success-3.png', title: 'Skin & Hair Transformation Case Study 3' },
  { id: 'fallback-4', image_url: '/success-story/success-4.png', title: 'Skin & Hair Transformation Case Study 4' },
];

export default async function BestSkinDoctorLudhianaPage() {
  const seoData = await getPageSeo('best-skin-doctor-in-ludhiana');

  let caseStudies = FALLBACK_CASE_STUDIES;
  try {
    const dbStories = await SuccessStory.findAll({
      where: { is_active: true, media_type: 'image' },
      order: [['createdAt', 'DESC']],
      limit: 4,
    });
    if (dbStories && dbStories.length > 0) {
      caseStudies = dbStories.map((s) => ({
        id: s.id,
        image_url: s.image_url,
        title: (s.title && s.title.trim()) || `${s.category || 'Clinical'} Transformation`,
      }));
    }
  } catch (err) {
    console.warn('Could not load success stories for best-skin-doctor-in-ludhiana:', err.message);
  }

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: 'Puri Skin Clinic',
    url: 'https://puriskinclinic.com/best-skin-doctor-in-ludhiana/',
    description:
      'Consult MD Dermatologists Dr. Gurinderjit Singh Puri and Dr. Ashwajit Singh at Puri Skin Clinic, Pakhowal Road, Ludhiana — 50+ years combined experience and 1 lakh+ patients treated.',
    medicalSpecialty: ['Dermatology', 'Hair Transplantation', 'Cosmetic Dermatology', 'Pediatric Dermatology'],
    telephone: '+91-9876170054',
    email: 'puriskinclinic@gmail.com',
    priceRange: '₹600 - ₹2000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '77, Vishal Nagar Ext, Pakhowal Road, SBS Nagar',
      addressLocality: 'Ludhiana',
      addressRegion: 'Punjab',
      postalCode: '141013',
      addressCountry: 'IN',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '860',
    },
    physician: [
      {
        '@type': 'Physician',
        name: 'Dr. Gurinderjit Singh Puri',
        url: 'https://puriskinclinic.com/dr-gurinderjit-singh/',
        jobTitle: 'Chief Dermatologist',
      },
      {
        '@type': 'Physician',
        name: 'Dr. Ashwajit Singh',
        url: 'https://puriskinclinic.com/dr-ashwajit-singh/',
        jobTitle: 'Senior Dermatologist',
      },
    ],
  };

  return (
    <div
      className="bg-white min-h-screen text-slate-800"
      style={{ fontFamily: "var(--font-nunito-sans), 'Nunito Sans', sans-serif" }}
    >
      <JsonLd schema={seoData.schema || pageSchema} />
      <FAQSchema faqs={FAQ_DATA.bestSkinDoctor} />

      {/* ─── HERO SECTION ─── */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-16 md:py-24 px-6">
        <Image
          src="/dermatology-3.jpg"
          alt="Puri Skin Clinic — Best Skin Doctor in Ludhiana"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-[#4CA6AE]/30"></div>

        <div className="relative z-10 max-w-[1250px] mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/75 mb-6">
            <Link href="/" className="hover:text-[#EA6490] transition-colors">
              Home
            </Link>
            <FaChevronRight className="text-[10px] opacity-60" aria-hidden="true" />
            <Link href="/doctors/" className="hover:text-[#EA6490] transition-colors">
              Doctors
            </Link>
            <FaChevronRight className="text-[10px] opacity-60" aria-hidden="true" />
            <span className="text-[#EA6490]">Best Skin Doctor in Ludhiana</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#EA6490]/20 border border-[#EA6490]/40 text-[#EA6490] text-xs font-black uppercase tracking-[0.2em]">
                Puri Skin Clinic • Vishal Nagar Extn, Pakhowal Road
              </span>

              <h1
                className="text-3xl md:text-5xl lg:text-[52px] font-bold leading-[1.15] text-white"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                Best Skin Doctor in Ludhiana:{' '}
                <span className="text-[#EA6490]">MD Dermatologists You Can Trust</span>
              </h1>

              <p className="text-slate-200 text-base md:text-lg leading-[1.8]">
                Dr. Gurinderjit Singh and Dr. Ashwajit Singh are two highly experienced and renowned skin specialists in Ludhiana, India. This father-son duo brings together two generations of dermatological expertise at Puri Skin Clinic, Vishal Nagar Extn, Pakhowal Road Ludhiana. From cosmetic and aesthetic concerns to skin infections and allergies, they offer a one-stop solution for a wide range of skin and hair concerns.
              </p>

              <p className="text-slate-200 text-base md:text-lg leading-[1.8]">
                Their unmatched knowledge and dedication towards their profession undoubtedly makes them the most recommended skin experts in the city.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us/"
                  className="inline-flex items-center gap-3 bg-[#EA6490] text-white px-7 py-4 rounded-full font-bold text-sm hover:bg-white hover:text-slate-900 transition-all shadow-xl"
                >
                  <span>Searching for best skin doctor in Ludhiana or Looking for MD dermatologist near you? Consult Now</span>
                  <FaArrowRight className="flex-shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-[2rem] p-4 text-center space-y-3">
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-slate-800">
                  <Image
                    src="/doctors/dr-gurinderjit-singh/de3.avif"
                    alt="Dr. Gurinderjit Singh Puri - Chief Dermatologist in Ludhiana"
                    fill
                    priority
                    sizes="(max-width: 1024px) 45vw, 240px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Dr. Gurinderjit Singh Puri</p>
                  <p className="text-[#EA6490] text-xs font-bold">Chief Dermatologist (45+ Yrs)</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-[2rem] p-4 text-center space-y-3">
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-slate-800">
                  <Image
                    src="/doctors/dr-ashwajit/de4.avif"
                    alt="Dr. Ashwajit Singh - Senior Dermatologist in Ludhiana"
                    fill
                    priority
                    sizes="(max-width: 1024px) 45vw, 240px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Dr. Ashwajit Singh</p>
                  <p className="text-[#4CA6AE] text-xs font-bold">Senior Dermatologist (6+ Yrs)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST & STATS STRIP ─── */}
      <section className="bg-[#EA6490] text-white py-8 px-6">
        <div className="max-w-[1250px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="flex flex-col items-center justify-center px-2">
              <span className="text-xl md:text-2xl font-black tracking-tight">{item.value}</span>
              <span className="text-xs md:text-sm font-bold text-white/90 mt-1">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MEET OUR SKIN SPECIALISTS ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1250px] mx-auto px-6 space-y-12">
          <div className="max-w-4xl space-y-5">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Best Skin Doctor in Ludhiana:{' '}
              <span className="text-[#EA6490]">Meet Our Skin Specialists</span>
            </h2>
            <div className="w-16 h-1 bg-[#EA6490] rounded-full"></div>
            <p className="text-slate-700 text-lg leading-[1.8]">
              Dr. Gurinderjit Singh Puri (Chief Dermatologist, 45+ yrs experience) and his son, Dr. Ashwajit Singh (Senior Dermatologist, 6+ yrs experience) are listed on popular medical directories such as Justdial and Practo.
            </p>
            <p className="text-slate-700 text-lg leading-[1.8]">
              Together they bring a proud legacy and a combined experience of around 50 years with 1 lakh+ patients treated both locally and abroad. With them, the patients in the city get a strong combination of traditional dermatology blended with advanced technology and modern perspectives.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* What Patients Value */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 md:p-10 space-y-6">
              <h3
                className="text-2xl md:text-3xl font-bold text-slate-900"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                What Patients Value in Our Skin Dermatologists in Ludhiana
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PATIENT_VALUES.map((val) => (
                  <li key={val} className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <FaCheckCircle className="text-[#4CA6AE] mt-1 flex-shrink-0" aria-hidden="true" />
                    <span className="text-slate-700 font-semibold text-sm leading-relaxed">{val}</span>
                  </li>
                ))}
              </ul>

              <p className="text-slate-700 text-base leading-relaxed pt-2">
                Their{' '}
                <a
                  href="https://www.instagram.com/puriskinclinic/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EA6490] font-bold underline hover:text-[#d4547a]"
                >
                  Instagram
                </a>{' '}
                and{' '}
                <a
                  href="https://www.facebook.com/people/Puri-Skin-Clinic/61552061217807/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EA6490] font-bold underline hover:text-[#d4547a]"
                >
                  Facebook
                </a>{' '}
                profiles have 9.5K+ followers where these two doctors share case discussions and post insightful educational videos.
              </p>
            </div>

            {/* Full Doctor Profiles */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-[2.5rem] p-8 md:p-10 space-y-6 shadow-xl">
              <h3
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                See the full profile of the doctors here:
              </h3>

              <div className="space-y-4">
                <div className="bg-white/10 border border-white/15 rounded-2xl p-5 space-y-3">
                  <Link
                    href="/dr-gurinderjit-singh/"
                    className="block font-bold text-white hover:text-[#EA6490] transition-colors text-base underline underline-offset-4"
                  >
                    Dr. Gurinderjit Singh Puri (MBBS MD Dermatology, DMC Ludhiana)
                  </Link>
                  <p className="text-sm text-slate-300 flex items-center gap-2 flex-wrap">
                    <FaBookOpen className="text-[#EA6490]" aria-hidden="true" />
                    <span>and Author,</span>
                    <a
                      href="https://www.jsks.biz/book-naroee-chamri-by-dr-gurinderjit-singh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#EA6490] font-bold underline hover:text-white transition-colors"
                    >
                      Naroi Chamree
                    </a>
                  </p>
                </div>

                <div className="bg-white/10 border border-white/15 rounded-2xl p-5">
                  <Link
                    href="/dr-ashwajit-singh/"
                    className="block font-bold text-white hover:text-[#EA6490] transition-colors text-base underline underline-offset-4"
                  >
                    Dr. Ashwajit Singh (MBBS, DMCH Ludhiana; MD Dermatology, JSS Mysore; Ex-Senior Resident, DMC Ludhiana)
                  </Link>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/book-appointment/"
                  className="w-full inline-flex items-center justify-center gap-3 bg-[#EA6490] text-white px-6 py-4 rounded-full font-bold text-sm hover:bg-white hover:text-slate-900 transition-all shadow-lg text-center"
                >
                  <FaCalendarCheck aria-hidden="true" />
                  <span>Looking for a trusted skin specialist in Ludhiana? Book Your Consultation Today</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHO WE TREAT ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-[1250px] mx-auto px-6 space-y-10">
          <div className="max-w-4xl space-y-4">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Who We Treat:{' '}
              <span className="text-[#EA6490]">Skin Specialist in Ludhiana for the Whole Family</span>
            </h2>
            <div className="w-16 h-1 bg-[#4CA6AE] rounded-full"></div>
            <p className="text-slate-700 text-lg leading-[1.8]">
              As trusted former DMC dermatologists in Ludhiana, we offer professional skin and hair care for all age groups and concerns. Our list of happy and satisfied patients includes:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHO_WE_TREAT.map((group) => (
              <div
                key={group.title}
                className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2.5">
                  <FaHospitalUser className="text-[#EA6490] flex-shrink-0" aria-hidden="true" />
                  <span>{group.title}</span>
                </h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">{group.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/book-appointment/"
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-sm md:text-base hover:bg-[#EA6490] transition-all shadow-xl"
            >
              <span>Having a skin or hair concern? Talk to our MD skin doctors in Ludhiana and get a clear diagnosis first. Book an Appointment</span>
              <FaArrowRight className="flex-shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SKIN DISEASES AND CONDITIONS TREATED ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1250px] mx-auto px-6 space-y-10">
          <div className="max-w-4xl space-y-4">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Skin Diseases and Conditions Treated by{' '}
              <span className="text-[#EA6490]">Our Dermatologists in Ludhiana</span>
            </h2>
            <div className="w-16 h-1 bg-[#EA6490] rounded-full"></div>
            <p className="text-slate-700 text-lg leading-[1.8]">
              Our MD dermatologists have treated patients in Ludhiana and nearby areas for comprehensive skin conditions and cosmetic concerns, including:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CONDITIONS_TREATED.map((item) => (
              <div
                key={item.title}
                className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 space-y-4 hover:bg-white hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EA6490]/10 text-[#EA6490] flex items-center justify-center text-xl">
                  <FaStethoscope aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-snug">{item.title}</h3>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#4CA6AE]/10 border border-[#4CA6AE]/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-slate-900 font-bold text-lg text-center md:text-left">
              Struggling with any other skin or hair concern in Ludhiana?
            </p>
            <a
              href="tel:+919876170054"
              className="inline-flex items-center gap-3 bg-[#4CA6AE] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-slate-900 transition-all shadow-lg flex-shrink-0"
            >
              <FaPhoneAlt aria-hidden="true" />
              <span>Call +919876170054 Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── HAIR AND SKIN TREATMENTS ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-[1250px] mx-auto px-6 space-y-10">
          <div className="max-w-4xl space-y-4">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Hair and Skin Treatments by{' '}
              <span className="text-[#EA6490]">Our Licensed Skin Doctors in Ludhiana</span>
            </h2>
            <div className="w-16 h-1 bg-[#EA6490] rounded-full"></div>
            <p className="text-slate-700 text-lg leading-[1.8]">
              As expert dermatologists in Ludhiana, India, Dr. Gurinderjit Singh Puri and Dr. Ashwajit Singh offer world-class treatments and cosmetic procedures (both surgical and non-surgical). Get flawless and youthful skin back with these latest and most advanced dermatological procedures, that include:
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TREATMENTS.map((treatment) => (
              <li
                key={treatment.name}
                className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3 hover:border-[#EA6490]/40 transition-colors"
              >
                <span className="flex items-center gap-3 font-bold text-slate-800 text-sm md:text-base">
                  <FaCheckCircle className="text-[#EA6490] flex-shrink-0" aria-hidden="true" />
                  {treatment.href ? (
                    <Link href={treatment.href} className="hover:text-[#EA6490] transition-colors">
                      {treatment.name}
                    </Link>
                  ) : (
                    <span>{treatment.name}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-slate-900 text-white rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-base md:text-lg font-semibold leading-relaxed text-center md:text-left">
              Call Now to book for Dr. Gurinderjit Singh, skin doctor in Ludhiana who was the first to introduce hair transplant in North India in 1988.
            </p>
            <a
              href="tel:+919876170054"
              className="inline-flex items-center gap-3 bg-[#EA6490] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-white hover:text-slate-900 transition-all shadow-lg flex-shrink-0"
            >
              <FaPhoneAlt aria-hidden="true" />
              <span>Call +91-9876170054</span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── ADVANCED EQUIPMENT & TECHNOLOGY ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1250px] mx-auto px-6 space-y-10">
          <div className="max-w-4xl space-y-4">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Advanced Equipment and Technology Used by{' '}
              <span className="text-[#EA6490]">Our Skin Doctors in Ludhiana</span>
            </h2>
            <div className="w-16 h-1 bg-[#4CA6AE] rounded-full"></div>
            <p className="text-slate-700 text-lg leading-[1.8]">
              Looking for experienced skin care doctor in Punjab offering advanced and safe procedures? As expert skin care doctors in the city, Dr. Gurinderjit Singh Puri and Dr. Ashwajit Singh use US-FDA-approved medical-grade equipment. Both skin specialists understand right calibration options to achieve safe results for Indian skin type. The commonly used equipment includes:
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EQUIPMENT_LIST.map((eq) => (
              <li
                key={eq}
                className="flex items-center gap-4 bg-slate-50 border border-slate-100 rounded-2xl p-5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#4CA6AE]/15 text-[#4CA6AE] flex items-center justify-center flex-shrink-0">
                  <FaMicroscope aria-hidden="true" />
                </div>
                <span className="font-bold text-slate-800 text-sm md:text-base">{eq}</span>
              </li>
            ))}
          </ul>

          <div className="text-center pt-2">
            <Link
              href="/contact-us/"
              className="inline-flex items-center gap-3 bg-[#EA6490] text-white px-8 py-4 rounded-full font-bold text-sm md:text-base hover:bg-slate-900 transition-all shadow-lg"
            >
              <span>Searching for a reliable dermatologist near me with safe, modern equipment? Consult Now</span>
              <FaArrowRight className="flex-shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── BOOKING CONSULTATION ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-[1250px] mx-auto px-6 space-y-12">
          <div className="max-w-4xl space-y-4">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Booking Consultation with MD Skin Doctors in Ludhiana –{' '}
              <span className="text-[#EA6490]">Dr. Gurinderjit and Dr. Ashwajit Singh</span>
            </h2>
            <div className="w-16 h-1 bg-[#EA6490] rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EA6490]/10 text-[#EA6490] flex items-center justify-center text-xl">
                <FaVideo aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Consultation Options Available</h3>
              <p className="text-slate-600 leading-relaxed">
                Whether you’re visiting locally from Ludhiana or from other city, our dermatologists in Ludhiana offer flexible consultations through prior appointment only.
              </p>
              <ul className="space-y-2 text-slate-800 font-bold">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#EA6490] flex-shrink-0" aria-hidden="true" />
                  <span>In-clinic consultation (Rs 600/-)*</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#4CA6AE] flex-shrink-0" aria-hidden="true" />
                  <span>Tele/video consultation (Rs 2000/-)*</span>
                </li>
              </ul>
              <p className="text-xs text-slate-500 italic">
                *The consultation rates may change. Please confirm by calling the clinic in Ludhiana for exact fee amount.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#4CA6AE]/10 text-[#4CA6AE] flex items-center justify-center text-xl">
                <FaCreditCard aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Booking and Payment Options</h3>
              <p className="text-slate-600 leading-relaxed">
                Scheduling appointment with Dr. Gurinderjit Singh and Dr. Ashwajit Singh, reliable skin doctors in Ludhiana is very simple. You just book via phone call, WhatsApp, email, Instagram and even through{' '}
                <Link href="/book-appointment/" className="text-[#EA6490] font-bold underline">
                  Book Your Appointment
                </Link>{' '}
                Button option available on the website.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Payments can be made both online as well as in-clinic through UPI, Debit/credit cards, Net Banking and cash.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EA6490]/10 text-[#EA6490] flex items-center justify-center text-xl">
                <FaClipboardList aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">How to Prepare and What to Bring for your Visit to Skin Specialist</h3>
              <p className="text-slate-600 leading-relaxed">
                To make sure that your skin care doctor in Ludhiana examines your face accurately, do not wear makeup or heavy creams. It’s a big no to scrubbing the affected area before appointment.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Carry your previous prescription (if any) or any OTC creams that you have been using. Share your family history of allergy/skin conditions or any home remedies if you have tried.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#4CA6AE]/10 text-[#4CA6AE] flex items-center justify-center text-xl">
                <FaUserMd aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">What to Expect During Your First Consultation with Skin Doctor</h3>
              <p className="text-slate-600 leading-relaxed">
                Dr Gurinderjit and Dr. Ashwajit are among rare skin specialists in Ludhiana who are very friendly, humble and listen to you very patiently. They use dermatoscope to see-through under your skin and find the exact root cause. After understanding your condition, course of plan will be suggested along with clear expectations on results.
              </p>
              <p className="text-slate-600 leading-relaxed">
                In case any procedure is required, the skin care doctor will share number of sessions, cost and duration beforehand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR SKIN SPECIALISTS VS COMMERCIAL SKIN CHAINS ─── */}
      <section className="py-16 md:py-20 bg-[#519C92] text-white">
        <div className="max-w-[1150px] mx-auto px-6">
          <div className="bg-white text-slate-800 rounded-[2.5rem] p-8 md:p-14 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 text-[#4CA6AE] font-black text-xs uppercase tracking-[0.2em]">
              <FaShieldAlt aria-hidden="true" />
              <span>Doctor-Led Clinical Care</span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Our Skin Specialists vs Commercial Skin Chains in Ludhiana
            </h2>
            <p className="text-lg font-bold text-[#EA6490]">
              Confused between visiting MD dermatologist in Ludhiana vs a top commercial skin chain?
            </p>
            <p className="text-slate-700 text-base md:text-lg leading-[1.8]">
              Dr. Gurinderjit Singh Puri and Dr. Ashwajit Singh perform all the procedures and treatments themselves. No staff is involved. While at many commercial skin chains, procedures are done by technicians, often following a standard plan for every patient. Every plan is customized by our MD skin doctors and US-FDA approved equipment is used and is calibrated for Indian skin.
            </p>
            <p className="text-slate-700 text-base md:text-lg leading-[1.8]">
              Also, both Ex. DMC dermatologists in Ludhiana plan the treatment with an exit strategy in mind. Once the results we discussed are achieved, the course is tapered gradually.
            </p>
          </div>
        </div>
      </section>

      {/* ─── PATIENT REVIEWS AND TESTIMONIALS ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1250px] mx-auto px-6 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Patient Reviews and <span className="text-[#EA6490]">Testimonials</span>
            </h2>
            <div className="w-16 h-1 bg-[#EA6490] rounded-full mx-auto"></div>
            <p className="text-slate-700 text-lg">
              With a 4.9 rating from 860+ Google reviews, our patients&apos; experiences with our skin specialists in Ludhiana speak for themselves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <article
                key={review.author}
                className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 flex flex-col justify-between space-y-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-widest text-[#4CA6AE]">{review.label}</span>
                    <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, idx) => (
                        <FaStar key={idx} size={14} aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <FaQuoteLeft className="text-[#EA6490]/30 text-2xl" aria-hidden="true" />
                  <p className="text-slate-700 text-sm md:text-base leading-relaxed">{review.text}</p>
                </div>
                <p className="font-bold text-slate-900 border-t border-slate-200/70 pt-4">{review.author}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-sm font-bold">
            <a
              href="https://maps.app.goo.gl/oPNsuRZBrMtVkWjQA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3.5 rounded-full hover:bg-[#EA6490] transition-colors"
            >
              <FaMapMarkerAlt aria-hidden="true" />
              <span>Read all reviews on Google</span>
            </a>
            <a
              href="https://www.instagram.com/puriskinclinic/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#EA6490] text-white px-6 py-3.5 rounded-full hover:bg-slate-900 transition-colors"
            >
              <FaInstagram aria-hidden="true" />
              <span>Watch video reviews on Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── CASE STUDIES BEFORE AFTER PHOTOS ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-[1250px] mx-auto px-6 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              Case Studies <span className="text-[#EA6490]">Before After Photos</span>
            </h2>
            <div className="w-16 h-1 bg-[#EA6490] rounded-full mx-auto"></div>
            <p className="text-slate-700 text-lg">
              See before and After photos of patients after getting hair and skin treatment by our skin specialists in Ludhiana. Browse more patient results and{' '}
              <Link href="/success-stories/" className="text-[#EA6490] font-bold underline hover:text-[#d4547a]">
                success stories
              </Link>{' '}
              here. Results vary from person to person.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudies.map((story) => (
              <Link
                key={story.id}
                href="/success-stories/"
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[3/2] bg-slate-100 overflow-hidden">
                  <Image
                    src={story.image_url}
                    alt={story.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/success-stories/"
              className="inline-flex items-center gap-3 bg-[#EA6490] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-slate-900 transition-all shadow-lg"
            >
              <span>Browse All Success Stories</span>
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HOW TO REACH & AREAS WE SERVE ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1250px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 md:p-10 space-y-6">
            <h2
              className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
            >
              How to Reach Dr. Gurinderjit Singh Puri &amp; Dr. Ashwajit Singh in Ludhiana
            </h2>
            <p className="text-slate-700 font-semibold">
              Searching for best skin specialist near me? Here’s how to reach and get consultation with Ludhiana’s experienced skin specialists.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Both the dermatologists offer consultation at their clinic in Vishal Nagar extension, SBS Nagar on Pakhowal Road, Ludhiana Punjab 141013. You can search with their names directly on Google maps and start the directions. If you’re in the city, you’ll easily get an auto, cab or you can visit in your private vehicle also. If you are coming from outside Ludhiana, you may take a train, bus or take a highway route to Pakhowal road. Then take auto/cab.
            </p>

            <address className="not-italic space-y-3 pt-2 border-t border-slate-200/70 text-sm md:text-base">
              <p className="flex items-start gap-3">
                <FaClock className="text-[#EA6490] mt-1 flex-shrink-0" aria-hidden="true" />
                <span>
                  <strong>Consultation times:</strong> Mon-Sat 5:30 PM -8:00 PM, Sun 11:00AM – 1:00 PM
                </span>
              </p>
              <p className="flex items-start gap-3">
                <FaPhoneAlt className="text-[#4CA6AE] mt-1 flex-shrink-0" aria-hidden="true" />
                <span>
                  <strong>Phone:</strong>{' '}
                  <a href="tel:+919876170054" className="hover:text-[#EA6490] font-semibold">
                    +91-9876170054
                  </a>{' '}
                  /{' '}
                  <a href="tel:+919815673163" className="hover:text-[#EA6490] font-semibold">
                    +91-9815673163
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-3">
                <FaEnvelope className="text-[#EA6490] mt-1 flex-shrink-0" aria-hidden="true" />
                <span>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:puriskinclinic@gmail.com" className="text-[#EA6490] font-bold underline">
                    puriskinclinic@gmail.com
                  </a>
                </span>
              </p>
            </address>
          </div>

          <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 md:p-10 space-y-6 flex flex-col justify-between">
            <div className="space-y-5">
              <h2
                className="text-2xl md:text-3xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
              >
                Areas We Serve
              </h2>
              <p className="text-slate-200 leading-relaxed">
                Dr. Gurinderjit and Dr. Ashwajit, our licensed dermatologists in Ludhiana see patients across the city and country.
              </p>
              <div className="space-y-3 text-slate-300 text-sm md:text-base leading-relaxed">
                <p>
                  <strong className="text-white">In Ludhiana:</strong> Vishal Nagar, Pakhowal Road, Model Town, Jamalpur, SBS Nagar, Civil Lines, South City, Urban Estate, Jawaddi Kalan, BRS Nagar, Karnail Singh Nagar and other nearby areas
                </p>
                <p>
                  Patients from Punjab and nearby states approach us for reliable skin treatments. It also includes Chandigarh, Jammu, Haryana, Himachal, Ahmedgarh, Raikot, Jagraon, Barnala, Bathinda, Malout, Fazilka, with in-clinic and online consultations.
                </p>
                <p>
                  NRI patients from Canada, Australia, UK and New Zealand plan their treatment during their India visit and continue follow-ups through video consultation. Medicines can be also be couriered.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-4">
              <p className="text-white font-semibold">
                Searching best skin doctor in Ludhiana near me? Just book consultation with our skin doctors and feel the difference yourself.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/book-appointment/"
                  className="inline-flex items-center gap-2 bg-[#EA6490] text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-white hover:text-slate-900 transition-all"
                >
                  <FaCalendarCheck aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
                <Link
                  href="/contact-us/"
                  className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-white hover:text-slate-900 transition-all"
                >
                  <FaMapMarkerAlt aria-hidden="true" />
                  <span>Clinic Directions</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FREQUENTLY ASKED QUESTIONS ─── */}
      <FAQAccordion faqs={FAQ_DATA.bestSkinDoctor} title="Frequently Asked Questions" />
    </div>
  );
}
