import { Blog, SuccessStory } from '@/lib/models';

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://puriskinclinic.com').replace(/\/+$/, '');

  // 1. Static Pages (with trailing slashes matching trailingSlash: true)
  const staticPages = [
    '/',
    '/about-us/',
    '/services/',
    '/doctors/',
    '/blogs/',
    '/success-stories/',
    '/gallery/',
    '/contact-us/',
    '/book-appointment/',
    '/privacy-policy/',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '/' ? 1 : 0.8,
  }));

  // 2. Fetch all Blogs (exclude broken slugs containing '?')
  let blogEntries = [];
  try {
    const blogs = await Blog.findAll({ where: { is_published: true } });
    blogEntries = blogs
      .filter((blog) => blog.slug && !String(blog.slug).includes('?'))
      .map((blog) => ({
        url: `${baseUrl}/${String(blog.slug).replace(/^\/+|\/+$/g, '')}/`,
        lastModified: blog.updatedAt || new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      }));
  } catch (e) {
    console.error('Sitemap Blog Fetch Error:', e);
  }

  // 3. Fetch all Dynamic Doctors
  let doctorEntries = [];
  try {
    const { Doctor } = await import('@/lib/models');
    const doctors = await Doctor.findAll({ where: { is_active: true } });
    doctorEntries = doctors.map((doc) => ({
      url: `${baseUrl}/doctors/${doc.slug}/`,
      lastModified: doc.updatedAt || new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));
  } catch (e) {
    console.error('Sitemap Doctor Fetch Error:', e);
  }

  // 4. Include /videos/ only if published video stories exist
  let videoEntries = [];
  try {
    const videoCount = await SuccessStory.count({
      where: { is_active: true, media_type: 'video' },
    });
    if (videoCount > 0) {
      videoEntries = [
        {
          url: `${baseUrl}/videos/`,
          lastModified: new Date(),
          changeFrequency: 'monthly',
          priority: 0.6,
        },
      ];
    }
  } catch {
    videoEntries = [];
  }

  // 5. Clinical Service & Doctor Profile Pages (with trailing slashes)
  const servicePages = [
    '/acne-treatment/',
    '/botox/',
    '/chemical-peel/',
    '/dermapen/',
    '/dermaroller/',
    '/exosome/',
    '/facial-rejuvenation/',
    '/fillers/',
    '/growth-factor-concentrate/',
    '/hair-related-services/',
    '/hair-transplantation/',
    '/laser-hair-removal/',
    '/melasma-treatment/',
    '/mesotherapy/',
    '/non-surgical-facelift/',
    '/prp-for-hair-and-skin/',
    '/radio-frequency/',
    '/skin-related-services/',
    '/vitiligo-treatment/',
    '/wart-removal-in-ludhiana/',
    '/dr-gurinderjit-singh/',
    '/dr-ashwajit-singh/',
    '/best-skin-doctor-in-ludhiana/',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticPages, ...videoEntries, ...doctorEntries, ...servicePages, ...blogEntries];
}
