'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  quote: string;
}

interface DBTestimonial {
  id: string;
  reviewerName: string;
  reviewerCity: string;
  rating: number;
  quote: string;
  isApproved: boolean;
  createdAt: string;
}

const fallbackTestimonials: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    name: 'Budi Santoso',
    city: 'Surabaya',
    quote: 'Proses pembelian GTS 300 sangat mudah dan cepat. Pelayanan dari sales representative VESMET sangat profesional dan informatif dari awal hingga unit dikirim ke rumah.',
  },
  {
    id: 'testimonial-2',
    name: 'Sari Dewi',
    city: 'Sidoarjo',
    quote: 'Servis rutin berkala di sini selalu memuaskan. Mekaniknya sangat teliti, pengerjaan transparan, dan keaslian suku cadang Piaggio orisinalnya sangat terjamin bergaransi.',
  },
  {
    id: 'testimonial-3',
    name: 'Rizal Hakim',
    city: 'Gresik',
    quote: 'Kemudahan booking test ride secara online sangat membantu. Begitu dicoba langsung mantap, beli unit Vespa Sprint S di VESMET Surabaya sama sekali tidak menyesal.',
  },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(fallbackTestimonials);

  useEffect(() => {
    async function fetchLiveTestimonials() {
      try {
        const response = await fetch('/api/testimonials');
        const data = await response.json();
        if (data.success && data.testimonials && data.testimonials.length > 0) {
          const mapped = data.testimonials.map((t: DBTestimonial) => ({
            id: t.id,
            name: t.reviewerName,
            city: t.reviewerCity,
            quote: t.quote,
          }));
          setTestimonials(mapped);
        }
      } catch (err) {
        console.error('Failed to load testimonials from database, using fallback:', err);
      }
    }
    fetchLiveTestimonials();
  }, []);

  return (
    <section id="testimoni" className="py-20 bg-vesmet-bg border-t-[0.5px] border-vesmet-gray/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-[600px] mx-auto space-y-2">
          <span className="font-bebas text-sm tracking-widest text-vesmet-red uppercase block">
            TESTIMONI
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-vesmet-dark tracking-wide uppercase leading-none">
            Yang Mereka Katakan
          </h2>
        </div>

        {/* 3-Column Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white border-[0.5px] border-vesmet-gray/30 rounded-[18px] p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all duration-300 hover:shadow-md select-none"
            >
              <div className="space-y-4">
                {/* Red Star Rating ★★★★★ */}
                <div className="flex items-center space-x-0.5 text-vesmet-red text-sm tracking-widest">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>

                {/* Italic review quote in DM Sans gray */}
                <p className="font-dmsans text-xs sm:text-sm italic text-vesmet-gray leading-relaxed text-justify">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              {/* Reviewer name + city below */}
              <div className="border-t-[0.5px] border-vesmet-gray/10 pt-4">
                <p className="font-dmsans font-bold text-xs sm:text-sm text-vesmet-dark">
                  {test.name}
                </p>
                <p className="font-dmsans text-[10px] text-vesmet-gray uppercase tracking-wider mt-0.5">
                  Pelanggan &bull; {test.city}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
