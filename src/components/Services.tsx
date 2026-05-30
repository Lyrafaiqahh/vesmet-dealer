'use client';

import { motion } from 'framer-motion';
import { Compass, Wrench, ShieldCheck, HeartHandshake } from 'lucide-react';

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  modelPrefill: string;
  typePrefill: 'Beli Unit' | 'Test Ride' | 'Servis';
}

export default function Services() {
  const services: ServiceCard[] = [
    {
      id: 'sales',
      title: 'Penjualan Unit',
      description: 'Opsi varian Vespa terlengkap dengan penawaran menarik dan garansi resmi langsung Piaggio Indonesia.',
      icon: <Compass size={22} className="stroke-[1.5]" />,
      modelPrefill: 'Vespa GTS 300 HPE',
      typePrefill: 'Beli Unit',
    },
    {
      id: 'maintenance',
      title: 'Servis Resmi',
      description: 'Perawatan mesin terpadu ditangani oleh teknisi ahli tersertifikasi khusus standar Piaggio Italia.',
      icon: <Wrench size={22} className="stroke-[1.5]" />,
      modelPrefill: 'Layanan Servis Resmi',
      typePrefill: 'Servis',
    },
    {
      id: 'parts',
      title: 'Spare Part Ori',
      description: 'Suku cadang asli Piaggio Vespa terjamin orisinalitasnya lengkap dengan ketersediaan tinggi.',
      icon: <ShieldCheck size={22} className="stroke-[1.5]" />,
      modelPrefill: 'Original Spare Parts',
      typePrefill: 'Beli Unit',
    },
    {
      id: 'test-ride',
      title: 'Test Ride',
      description: 'Jadwalkan kemudi gratis mengelilingi Surabaya untuk merasakan langsung sensasi performa Vespa.',
      icon: <HeartHandshake size={22} className="stroke-[1.5]" />,
      modelPrefill: 'Vespa Sprint S',
      typePrefill: 'Test Ride',
    },
  ];

  const handleCardClick = (model: string, type: 'Beli Unit' | 'Test Ride' | 'Servis') => {
    window.dispatchEvent(
      new CustomEvent('open-booking-modal', {
        detail: { model, type }
      })
    );
  };

  return (
    <section id="layanan" className="py-20 bg-vesmet-bg border-t-[0.5px] border-vesmet-gray/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-[600px] mx-auto space-y-2">
          <span className="font-bebas text-sm tracking-widest text-vesmet-red uppercase block">
            LAYANAN TERPADU
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl text-vesmet-dark tracking-wide uppercase leading-none">
            Kemudahan Eksklusif Untuk Anda
          </h2>
        </div>

        {/* 4-Column Minimal Icon Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((svc, index) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              onClick={() => handleCardClick(svc.modelPrefill, svc.typePrefill)}
              className="bg-white border-[0.5px] border-vesmet-gray/30 rounded-[20px] p-6 flex flex-col items-start justify-between min-h-[220px] transition-all duration-300 hover:shadow-md cursor-pointer group"
            >
              {/* Minimal Outlined Icon */}
              <div className="p-3.5 border-[0.5px] border-vesmet-gray/30 rounded-xl text-vesmet-dark bg-vesmet-bg/30 group-hover:border-vesmet-red group-hover:text-vesmet-red transition-colors duration-300">
                {svc.icon}
              </div>

              {/* Text content details */}
              <div className="space-y-2 pt-4">
                <h3 className="font-dmsans font-bold text-sm sm:text-base text-vesmet-dark tracking-tight leading-snug group-hover:text-vesmet-red transition-colors duration-300">
                  {svc.title}
                </h3>
                <p className="font-dmsans text-xs text-vesmet-gray leading-relaxed">
                  {svc.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
