'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import LoaderScreen from '@/components/loader-screen';

const KineticHero = dynamic(() => import('@/components/hero-section'), { ssr: false });
const AboutSection = dynamic(() => import("@/components/about/about-section"), { ssr: false });
const InfiniteMarquee = dynamic(() => import("@/components/infinite-marquee"), { ssr: false });
const RecentProjects = dynamic(() => import("@/components/recent-projects"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/testimonials"), { ssr: false });
const PricingSection = dynamic(() => import("@/components/pricing-section"), { ssr: false });

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isLoading]);

  return (
    <>
      {isLoading && <LoaderScreen onLoadingComplete={() => setIsLoading(false)} />}

      <main className='w-full h-full flex flex-col items-center'>
        <KineticHero />
        <div className='max-w-5xl w-full'>
          <AboutSection />
          <InfiniteMarquee />
          <RecentProjects />
          <Testimonials />
          <PricingSection />
        </div>
      </main>
    </>
  );
}