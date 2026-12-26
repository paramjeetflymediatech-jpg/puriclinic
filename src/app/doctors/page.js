import React from 'react';
import { getPageSeo } from '@/lib/seo';
import { Doctor } from '@/lib/models';
import JsonLd from '@/components/Seo/JsonLd';
import DoctorsClient from './DoctorsClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  return getPageSeo('doctors');
}

export default async function DoctorsPage() {
  const seoData = await getPageSeo('doctors');
  let doctors = [];
  try {
    const raw = await Doctor.findAll({
      where: { is_active: true },
      order: [['order', 'ASC'], ['name', 'ASC']],
    });
    doctors = raw.map((d) => d.get({ plain: true }));
  } catch (err) {
    console.warn('Doctors SSR fetch warning:', err.message);
  }

  return (
    <>
      <JsonLd schema={seoData.schema} />
      <DoctorsClient initialDoctors={JSON.parse(JSON.stringify(doctors))} />
    </>
  );
}
