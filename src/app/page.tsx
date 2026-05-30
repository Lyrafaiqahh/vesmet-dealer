'use client';

import Hero from '@/components/Hero';
import AboutDarkStrip from '@/components/AboutDarkStrip';
import Collection from '@/components/Collection';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import DealerMap from '@/components/DealerMap';
import CtaBanner from '@/components/CtaBanner';
import BookingModal from '@/components/BookingModal';

export default function Home() {
  return (
    <div className="w-full bg-vesmet-bg text-vesmet-dark">
      
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Tentang Section (About Dark Strip) */}
      <AboutDarkStrip />

      {/* 3. Product Catalog Section */}
      <Collection />

      {/* 4. Official Dealership Services */}
      <Services />

      {/* 5. Customer Testimonials */}
      <Testimonials />

      {/* 6. Location Map & Details */}
      <DealerMap />

      {/* 7. Call To Action Banner */}
      <CtaBanner />

      {/* 8. Global Booking Inquiry Modal Popup */}
      <BookingModal />

    </div>
  );
}
