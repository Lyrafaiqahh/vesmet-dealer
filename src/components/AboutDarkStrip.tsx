'use client';

import { motion } from 'framer-motion';

export default function AboutDarkStrip() {
  return (
    <section id="tentang" className="py-12 bg-vesmet-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Full-width Dark (#1A1814) Panel with Side Margins (32px / mx-8) and Rounded Corners (24px) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-vesmet-dark text-[#F5F2EE] rounded-[24px] p-8 md:p-12 lg:p-16 mx-4 sm:mx-8 border-[0.5px] border-vesmet-gray/25 shadow-xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start relative z-10">
            
            {/* Left Column: Headings & Stats */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <span className="font-dmsans text-[10px] sm:text-xs font-bold tracking-widest text-[#8C8880] uppercase block">
                  TENTANG VESMET
                </span>
                <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide uppercase leading-[0.95] select-none">
                  Dealer Resmi Vespa <br />
                  <span className="font-playfair italic text-vesmet-red lowercase tracking-normal font-normal pr-2">
                    terpercaya
                  </span> <br />
                  di Surabaya
                </h2>
              </div>

              {/* 3 Stat blocks in a row in Bebas Neue white */}
              <div className="grid grid-cols-3 gap-4 border-t-[0.5px] border-[#8C8880]/30 pt-6">
                <div>
                  <p className="font-bebas text-2xl sm:text-3xl text-white tracking-wide leading-none">
                    15+
                  </p>
                  <p className="font-dmsans text-[9px] uppercase tracking-wider text-[#8C8880] font-bold mt-2">
                    Tahun Berdiri
                  </p>
                </div>
                <div>
                  <p className="font-bebas text-2xl sm:text-3xl text-white tracking-wide leading-none">
                    2.4K
                  </p>
                  <p className="font-dmsans text-[9px] uppercase tracking-wider text-[#8C8880] font-bold mt-2">
                    Pelanggan
                  </p>
                </div>
                <div>
                  <p className="font-bebas text-2xl sm:text-3xl text-white tracking-wide leading-none">
                    4.9★
                  </p>
                  <p className="font-dmsans text-[9px] uppercase tracking-wider text-[#8C8880] font-bold mt-2">
                    Rating
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Muted Body Narratives */}
            <div className="lg:col-span-6 space-y-6 lg:pt-8 text-xs sm:text-sm text-[#8C8880] leading-relaxed text-justify">
              <p>
                Sebagai pionir gaya berkendara skuter premium di Surabaya, **VESMET** secara konsisten memadukan keandalan teknis dengan estetika rancang bangun Italia. Kami menghadirkan ruang showroom eksklusif terintegrasi di mana kenyamanan pelanggan dan dedikasi mekanis purna jual berpadu sempurna.
              </p>
              <p>
                Setiap detail pelayanan kami dirancang khusus demi menjamin keandalan Vespa Anda dalam jangka panjang, mulai dari opsi pembiayaan terpadu, konsultasi model personal, uji kemudi komprehensif, hingga kesiapan suku cadang asli Piaggio.
              </p>
              <div className="pt-2">
                <a
                  href="#dealer"
                  className="font-dmsans text-xs font-bold text-vesmet-red hover:text-white border-b-[0.5px] border-vesmet-red hover:border-white transition-all duration-300 pb-1 inline-flex items-center space-x-1"
                >
                  <span>Kunjungi showroom kami</span>
                  <span>→</span>
                </a>
              </div>
            </div>

          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
