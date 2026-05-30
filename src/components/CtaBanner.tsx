'use client';

import { motion } from 'framer-motion';

export default function CtaBanner() {
  const handleBookingClick = () => {
    window.dispatchEvent(
      new CustomEvent('open-booking-modal', {
        detail: { model: 'Vespa Primavera', type: 'Test Ride' }
      })
    );
  };

  return (
    <section className="py-12 bg-vesmet-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Full-width Dark (#1A1814) Panel with Side Margins and Rounded Corners (24px) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-vesmet-dark text-[#F5F2EE] rounded-[24px] py-16 px-6 md:px-12 mx-4 sm:mx-8 border-[0.5px] border-vesmet-gray/25 shadow-xl text-center space-y-6"
        >
          {/* Centered Large Bebas Neue Text */}
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wide uppercase leading-none max-w-[800px] mx-auto">
            Siap Berkendara Bersama Vesmet?
          </h2>
          
          {/* Subtitle DM Sans Muted */}
          <p className="font-dmsans text-xs sm:text-sm text-[#8C8880] max-w-[500px] mx-auto leading-relaxed">
            Rasakan kebebasan berkendara dengan kenyamanan tiada tara. Jadwalkan sesi uji kemudi eksklusif Anda di Surabaya hari ini atau hubungi konsultan sales kami.
          </p>

          {/* Two Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {/* Booking Test Ride (Red Filled) */}
            <button
              onClick={handleBookingClick}
              className="w-full sm:w-auto font-dmsans text-xs uppercase tracking-wider font-bold text-white bg-vesmet-red px-8 py-4 rounded-full hover:bg-red-700 transition-colors duration-300 border-[0.5px] border-transparent"
            >
              Booking Test Ride
            </button>
            
            {/* Hubungi WhatsApp (White Outlined) */}
            <a
              href="https://wa.me/628123456789?text=Halo%20VESMET%20Surabaya,%20saya%20tertarik%20untuk%20bertanya%20mengenai%20koleksi%20Vespa..."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto font-dmsans text-xs uppercase tracking-wider font-bold text-white bg-transparent border-[0.5px] border-white/60 hover:border-white hover:bg-white/5 px-8 py-4 rounded-full transition-all duration-300 text-center"
            >
              Hubungi WhatsApp
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
