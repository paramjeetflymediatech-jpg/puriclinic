import { SuccessStory } from '@/lib/models';
import Link from 'next/link';
import { FaChevronRight } from 'react-icons/fa';
import Image from 'next/image';
import TypewriterText from '@/components/TypewriterText/TypewriterText';
import { getPageSeo } from '@/lib/seo';
import JsonLd from '@/components/Seo/JsonLd';
import SuccessStoriesClient from '../success-stories/SuccessStoriesClient';

export async function generateMetadata() {
  const baseSeo = await getPageSeo('videos');
  let videoCount = 0;
  try {
    videoCount = await SuccessStory.count({
      where: { is_active: true, media_type: 'video' },
    });
  } catch {
    videoCount = 0;
  }
  return {
    ...baseSeo,
    robots: videoCount === 0 ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export const dynamic = 'force-dynamic';

export default async function VideosPage() {
  const seoData = await getPageSeo('videos');
  let stories = [];
  try {
    const storiesRaw = await SuccessStory.findAll({
      where: {
        is_active: true,
        media_type: 'video',
      },
      order: [['createdAt', 'DESC']],
    });
    stories = JSON.parse(JSON.stringify(storiesRaw));
  } catch (err) {
    console.warn('Videos fetch warning:', err.message);
  }

  return (
    <div className="bg-white min-h-screen">
      <JsonLd schema={seoData.schema} />
      <div className="relative pt-10 pb-10 overflow-hidden">
        <div className="container px-6 mx-auto relative z-10">
          <div className="relative  rounded-[2rem] overflow-hidden flex flex-col items-start justify-center text-white px-10 md:px-16">
            <Image
              src="/bgimg.jpg"
              alt="Videos Hero"
            width={2000}
          height={2000}
              className="object-cover -z-10 brightness-[0.4]"
              priority
            />

            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Video Transformations</h1>
            <div className="flex items-center gap-2 text-sm font-medium opacity-80">
              <Link href="/" className="hover:text-[#EA6490] transition-colors">Home</Link>
              <FaChevronRight size={10} />
              <span>Videos</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="text-center mb-16 max-w-5xl mx-auto">
          <h2 className="font-heading text-xl md:text-xl lg:text-2xl font-bold text-slate-900 mb-10 leading-tight">
            Watch the Journey at <TypewriterText words={["Puri", "Puri Skin Clinic"]} />
          </h2>
        </div>

        {stories.length > 0 ? (
          <SuccessStoriesClient stories={stories} />
        ) : (
          <div className="max-w-2xl mx-auto bg-slate-50 border border-slate-100 rounded-[2.5rem] p-12 text-center space-y-6">
            <p className="text-slate-600 text-lg font-medium">
              Our clinical video library is currently being curated. Explore patient case transformations and educational reels below.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/success-stories/"
                className="bg-[#EA6490] text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-slate-900 transition-all"
              >
                View Success Stories
              </Link>
              <Link
                href="/book-appointment/"
                className="bg-white border border-slate-200 text-slate-800 px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:border-[#EA6490] transition-all"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
