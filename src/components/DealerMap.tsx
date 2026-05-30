'use client';

import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';

export default function DealerMap() {
  const whatsappNumber = "628123456789";
  const whatsappMessage = "Halo VESMET Surabaya, saya ingin berkonsultasi mengenai unit Vespa baru dan promo terbaru.";
  const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="dealer" className="py-20 bg-vesmet-bg border-t-[0.5px] border-vesmet-gray/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-[600px] mx-auto mb-16 space-y-4">
          <span className="font-bebas text-lg tracking-widest text-vesmet-red uppercase">
            Lokasi Showroom
          </span>
          <h2 className="font-bebas text-5xl md:text-6xl text-vesmet-dark tracking-wide uppercase leading-none">
            Kunjungi VESMET Surabaya
          </h2>
          <p className="font-dmsans text-sm md:text-base text-vesmet-gray leading-relaxed">
            Rasakan impresi berkendara premium secara langsung. Kunjungi showroom utama kami di pusat administrasi kota Surabaya.
          </p>
        </div>

        {/* 2-Column Showroom Details & Schematic Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h3 className="font-bebas text-3xl text-vesmet-dark tracking-wide uppercase">
                Showroom Utama & Bengkel Resmi
              </h3>
              <p className="font-dmsans text-sm text-vesmet-gray leading-relaxed">
                Showroom kami dilengkapi dengan lounge nyaman, unit test ride terlengkap, dan bengkel purna jual dengan standardisasi Piaggio Group Service.
              </p>
            </div>

            {/* Contact Information List */}
            <div className="space-y-4 border-t-[0.5px] border-vesmet-gray/20 pt-6">
              {/* Address */}
              <div className="flex items-start space-x-3.5">
                <MapPin size={20} className="text-vesmet-red shrink-0 mt-0.5" />
                <div className="text-xs font-dmsans">
                  <p className="font-bold text-vesmet-dark uppercase tracking-wider mb-1">Alamat</p>
                  <p className="text-vesmet-gray leading-relaxed">
                    Jl. Gubeng Pojok No. 12, Kecamatan Gubeng,<br />
                    Kota Surabaya, Jawa Timur 60281
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-3.5">
                <Phone size={20} className="text-vesmet-red shrink-0 mt-0.5" />
                <div className="text-xs font-dmsans">
                  <p className="font-bold text-vesmet-dark uppercase tracking-wider mb-1">Telepon Showroom</p>
                  <a href="tel:+62315347890" className="text-vesmet-gray hover:text-vesmet-red transition-colors duration-300">
                    (031) 534-7890
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-3.5">
                <Mail size={20} className="text-vesmet-red shrink-0 mt-0.5" />
                <div className="text-xs font-dmsans">
                  <p className="font-bold text-vesmet-dark uppercase tracking-wider mb-1">Email Resmi</p>
                  <a href="mailto:info@vesmet.co.id" className="text-vesmet-gray hover:text-vesmet-red transition-colors duration-300">
                    info@vesmet.co.id
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-3.5">
                <Clock size={20} className="text-vesmet-red shrink-0 mt-0.5" />
                <div className="text-xs font-dmsans w-full">
                  <p className="font-bold text-vesmet-dark uppercase tracking-wider mb-1">Jam Operasional</p>
                  <div className="grid grid-cols-2 gap-x-4 text-vesmet-gray mt-1">
                    <div className="flex justify-between border-b-[0.5px] border-vesmet-gray/10 pb-1">
                      <span>Senin - Jumat:</span>
                      <span className="font-medium text-vesmet-dark">08:30 - 17:00</span>
                    </div>
                    <div className="flex justify-between border-b-[0.5px] border-vesmet-gray/10 pb-1">
                      <span>Sabtu:</span>
                      <span className="font-medium text-vesmet-dark">08:30 - 15:00</span>
                    </div>
                    <div className="flex justify-between pb-1">
                      <span>Minggu & Hari Libur:</span>
                      <span className="font-medium text-vesmet-red uppercase">Tutup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WA Integration Button */}
            <div className="pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 font-dmsans text-xs uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark px-6 py-4 rounded-full hover:bg-green-600 transition-colors duration-300 border-[0.5px] border-transparent"
              >
                <MessageSquare size={16} />
                <span>Hubungi via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Premium SVG Map Schematic */}
          <div className="lg:col-span-7 bg-white border-[0.5px] border-vesmet-gray/30 rounded-lg p-6 flex flex-col items-center justify-center relative overflow-hidden h-[360px] sm:h-[420px] shadow-sm">
            
            {/* Outline Map Design */}
            <svg
              viewBox="0 0 600 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full text-vesmet-dark/10"
            >
              {/* Grid backdrop */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Surabaya Roads Schematic */}
              {/* Jl. Pemuda */}
              <path d="M 0 150 L 600 150" stroke="currentColor" strokeWidth="24" strokeLinecap="round" />
              {/* Jl. Gubeng Pojok */}
              <path d="M 300 150 L 300 400" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
              {/* Jl. Raya Gubeng */}
              <path d="M 300 240 L 600 360" stroke="currentColor" strokeWidth="16" strokeLinecap="round" />
              
              {/* River Silhouette (Kalimas River) */}
              <path
                d="M 120 0 Q 180 180 100 280 T 140 400"
                stroke="#1A1814"
                strokeWidth="12"
                strokeOpacity="0.05"
                strokeLinecap="round"
                fill="none"
              />

              {/* Station Label */}
              <rect x="230" y="320" width="140" height="50" rx="4" fill="white" stroke="currentColor" strokeWidth="1" />
              <text x="300" y="345" fill="#8C8880" fontSize="10" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">
                STASIUN SURABAYA GUBENG
              </text>

              {/* Landmarks */}
              <rect x="30" y="50" width="120" height="40" rx="4" fill="white" stroke="currentColor" strokeWidth="1" />
              <text x="90" y="75" fill="#8C8880" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
                MONUMEN KAPAL SELAM
              </text>

              <rect x="420" y="50" width="130" height="40" rx="4" fill="white" stroke="currentColor" strokeWidth="1" />
              <text x="485" y="75" fill="#8C8880" fontSize="10" fontFamily="sans-serif" textAnchor="middle">
                PLAZA SURABAYA
              </text>

              {/* Showroom Marker (Red Dot) */}
              <g transform="translate(350, 190)">
                <circle cx="0" cy="0" r="14" fill="#D63A2F" fillOpacity="0.2" />
                <circle cx="0" cy="0" r="6" fill="#D63A2F" />
                <path d="M-6,-20 L6,-20 L0,-32 Z" fill="#D63A2F" />
              </g>
            </svg>

            {/* Floating Marker Card */}
            <div className="absolute bottom-6 right-6 bg-white border-[0.5px] border-vesmet-gray/30 rounded p-3 shadow-md text-[10px] font-dmsans z-20">
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-vesmet-red animate-pulse" />
                <p className="font-bold text-vesmet-dark uppercase tracking-wider">
                  VESMET SURABAYA
                </p>
              </div>
              <p className="text-vesmet-gray mt-1">1 Menit dari Stasiun Gubeng</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
