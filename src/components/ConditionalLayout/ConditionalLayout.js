'use client';
import { usePathname } from 'next/navigation';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../WhatsAppButton';
import MobileActionBar from '../MobileActionBar/MobileActionBar';

export function HeaderConditional() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return <Header />;
}

export function FooterConditional() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  return (
    <div className="pb-16 lg:pb-0">
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
    </div>
  );
}
