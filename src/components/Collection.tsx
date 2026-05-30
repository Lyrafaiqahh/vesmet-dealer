'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { VESPA_MODELS } from '@/data/vespas';

interface LiveProduct {
  id: string;
  name: string;
  category: string;
  price: number | string;
  colorName: string;
  colorHex: string;
  image?: string;
  year: string;
  engine?: string;
  capacity?: string;
  transmission?: string;
  tagline?: string;
  description?: string;
  specs?: Record<string, string | number>;
}

// Detailed vector SVG visualizer for Vespa scooters that colors itself dynamically
function VespaVisual({ hex, size = 260 }: { hex: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full text-vesmet-dark transition-all duration-500"
      style={{ maxWidth: size }}
    >
      {/* Back Wheel */}
      <circle cx="160" cy="380" r="45" stroke="currentColor" strokeWidth="6" fill="#F5F2EE" />
      <circle cx="160" cy="380" r="20" stroke="currentColor" strokeWidth="4" />
      
      {/* Front Wheel */}
      <circle cx="360" cy="380" r="45" stroke="currentColor" strokeWidth="6" fill="#F5F2EE" />
      <circle cx="360" cy="380" r="20" stroke="currentColor" strokeWidth="4" />

      {/* Scooter Frame Floorboard and Legshield */}
      <path
        d="M 160 380 L 220 380 C 240 380 260 365 260 345 L 260 320 C 260 300 270 280 290 280 L 320 280"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M 320 280 C 350 280 355 240 355 180 L 350 160 C 350 150 340 145 330 145"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Main Colored Body Cowl */}
      <path
        d="M 160 380 C 130 380 100 350 100 300 C 100 240 140 220 190 220 C 230 220 250 260 250 300 C 250 340 220 380 160 380 Z"
        fill={hex}
        stroke="currentColor"
        strokeWidth="5"
      />
      
      {/* Accent Body line */}
      <path
        d="M 105 290 C 120 250 160 235 190 235"
        stroke={hex === '#1E1E1E' ? '#D63A2F' : 'currentColor'}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity={hex === '#1E1E1E' ? 0.9 : 0.2}
      />

      {/* Front Mudguard Fender */}
      <path
        d="M 330 340 C 330 320 380 320 385 345 C 390 370 380 380 375 385"
        stroke="currentColor"
        strokeWidth="5"
        fill={hex}
      />

      {/* Handlebar & Headlight stem */}
      <path
        d="M 345 200 L 330 130"
        stroke="currentColor"
        strokeWidth="6"
      />
      <circle cx="327" cy="115" r="16" stroke="currentColor" strokeWidth="5" fill="#F5F2EE" />
      {/* Glowing Headlight Inner */}
      <circle cx="327" cy="115" r="8" fill={hex === '#D63A2F' ? '#F4C430' : '#D63A2F'} fillOpacity="0.8" />
      
      {/* Handlebar Grip */}
      <path
        d="M 320 115 L 295 125"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Classic Leather Seat */}
      <path
        d="M 160 220 C 185 220 200 220 220 225 C 240 230 265 240 265 260 C 265 270 245 275 220 275 C 190 275 160 265 145 250 C 135 240 140 220 160 220 Z"
        stroke="currentColor"
        strokeWidth="5"
        fill="#1A1814"
      />

      {/* Suspension fork front */}
      <path
        d="M 332 125 L 360 380"
        stroke="currentColor"
        strokeWidth="4"
      />

      {/* Rear Rack / Grab Rail */}
      <path
        d="M 130 225 L 110 205 C 105 200 100 200 95 205 L 85 215 C 80 220 85 230 95 230 L 138 230"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState<'SEMUA' | 'TOURING' | 'URBAN' | 'SPORT'>('SEMUA');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [products, setProducts] = useState<LiveProduct[]>(VESPA_MODELS);

  const filters: ('SEMUA' | 'TOURING' | 'URBAN' | 'SPORT')[] = ['SEMUA', 'TOURING', 'URBAN', 'SPORT'];

  // Fetch products from database API on load
  useEffect(() => {
    async function fetchLiveProducts() {
      try {
        const response = await fetch('/api/products');
        const data = await response.json();
        if (data.success && data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      } catch (err) {
        console.error('Failed to load products from database, using fallback:', err);
      }
    }
    fetchLiveProducts();
  }, []);

  const filteredModels = products.filter((model) => {
    if (activeFilter === 'SEMUA') return true;
    return model.category.toUpperCase() === activeFilter.toUpperCase();
  });

  const handleBookClick = (modelName: string) => {
    window.dispatchEvent(
      new CustomEvent('open-booking-modal', {
        detail: { model: modelName, type: 'Beli Unit' }
      })
    );
  };

  const toggleSpecs = (id: string) => {
    setExpandedCard(prev => (prev === id ? null : id));
  };

  // Helper to format currency values dynamically
  const formatIDR = (price: number | string) => {
    if (typeof price === 'string') return price;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price).replace(/,/g, '.');
  };

  return (
    <section id="koleksi" className="py-20 bg-vesmet-bg border-t-[0.5px] border-vesmet-gray/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Left Content and Right-Aligned Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <span className="font-bebas text-sm tracking-widest text-vesmet-red uppercase block">
              KOLEKSI KAMI
            </span>
            <h2 className="font-bebas text-5xl md:text-6xl text-vesmet-dark tracking-wide uppercase leading-none">
              Pilihan Terbaik Untuk Anda
            </h2>
          </div>
          <div className="shrink-0">
            <a
              href="#dealer"
              className="font-dmsans text-sm font-bold text-vesmet-dark hover:text-vesmet-red transition-colors duration-300 flex items-center space-x-1 group"
            >
              <span>Lihat semua</span>
              <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        {/* Plain Text Filters (No Button Styling) */}
        <div className="flex items-center space-x-8 border-b-[0.5px] border-vesmet-gray/20 pb-2 mb-10 overflow-x-auto scrollbar-none">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setExpandedCard(null);
              }}
              className={`font-dmsans text-xs sm:text-sm font-bold tracking-widest uppercase transition-all duration-300 relative py-3 whitespace-nowrap cursor-pointer ${
                activeFilter === filter
                  ? 'text-vesmet-dark'
                  : 'text-vesmet-gray hover:text-vesmet-dark'
              }`}
            >
              {filter}
              {activeFilter === filter && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-vesmet-red"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Asymmetric 3-Column Product Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredModels.map((model, idx) => {
              // Asymmetric sizing definitions
              // GTS (idx === 0) is large, spans 2 columns, and has a taller image container.
              const isLargeCard = idx === 0 && activeFilter === 'SEMUA';
              
              return (
                <motion.div
                  layout
                  key={model.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  whileHover={{ y: -4 }}
                  className={`bg-white border-[0.5px] border-vesmet-gray/30 rounded-[20px] flex flex-col justify-between transition-all duration-300 hover:shadow-lg relative overflow-hidden ${
                    isLargeCard ? 'lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  
                  {/* Full-Bleed Product Image Container */}
                  <div
                    className={`relative w-full overflow-hidden border-b-[0.5px] border-vesmet-gray/20 bg-[#ECE8E4] flex items-center justify-center transition-all duration-500 ${
                      isLargeCard ? 'h-[320px] sm:h-[380px]' : 'h-[240px]'
                    }`}
                  >
                    {/* Vespa SVG Illustration */}
                    <VespaVisual
                      hex={model.colorHex}
                      size={isLargeCard ? 360 : 250}
                    />

                    {/* Quick Specs Overlay for GTS / large card */}
                    {isLargeCard && (
                      <span className="absolute bottom-4 left-4 bg-vesmet-dark/85 backdrop-blur-sm text-white font-bebas text-xs tracking-wider px-3 py-1 rounded">
                        {model.capacity || '278cc'} HPE Engine
                      </span>
                    )}

                    {/* Color Dot Tag */}
                    <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm border-[0.5px] border-vesmet-gray/20 font-dmsans text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center space-x-1.5 shadow-sm">
                      <span
                        className="h-2 w-2 rounded-full border-[0.5px] border-vesmet-dark/10 inline-block"
                        style={{ backgroundColor: model.colorHex }}
                      />
                      <span>{model.colorName}</span>
                    </span>
                  </div>

                  {/* Product Details Section (Padded) */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow space-y-4">
                    <div className="space-y-2">
                      {/* Year + Category in muted small-caps */}
                      <p className="font-dmsans text-[10px] sm:text-xs font-bold tracking-widest text-vesmet-gray uppercase leading-none">
                        {model.year} &bull; {model.category}
                      </p>

                      {/* Product Name in DM Sans 600 weight */}
                      <h3 className="font-dmsans font-semibold text-lg sm:text-xl text-vesmet-dark tracking-tight leading-tight">
                        {model.name}
                      </h3>
                      
                      {model.tagline && (
                        <p className="font-playfair italic text-xs text-vesmet-gray mt-1 leading-relaxed">
                          &ldquo;{model.tagline}&rdquo;
                        </p>
                      )}
                    </div>

                    {/* Price and Buttons */}
                    <div className="space-y-4 pt-2">
                      {/* Price in Bebas Neue red 24px */}
                      <div className="flex items-baseline justify-between border-t-[0.5px] border-vesmet-gray/10 pt-4">
                        <span className="font-dmsans text-[9px] uppercase tracking-wider text-vesmet-gray font-bold">
                          Harga OTR Surabaya
                        </span>
                        <p className="font-bebas text-2xl tracking-wide text-vesmet-red">
                          {formatIDR(model.price)}
                        </p>
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex items-center space-x-3 pt-1">
                        <button
                          onClick={() => handleBookClick(model.name)}
                          className="flex-1 font-dmsans text-xs uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark py-3.5 rounded-full hover:bg-vesmet-red transition-colors duration-300 border-[0.5px] border-transparent text-center cursor-pointer"
                        >
                          Pesan Unit
                        </button>
                        <button
                          onClick={() => toggleSpecs(model.id)}
                          className="flex items-center justify-center space-x-1 border-[0.5px] border-vesmet-dark/30 hover:border-vesmet-dark hover:bg-vesmet-dark/5 text-vesmet-dark px-4 py-3.5 rounded-full transition-all duration-300 cursor-pointer"
                          aria-label="Detail Spesifikasi"
                        >
                          <span className="font-dmsans text-xs uppercase font-bold tracking-wider">
                            {expandedCard === model.id ? 'Tutup' : 'Detail'}
                          </span>
                          {expandedCard === model.id ? (
                            <ChevronUp size={14} className="ml-1" />
                          ) : (
                            <ChevronDown size={14} className="ml-1" />
                          )}
                        </button>
                      </div>

                      {/* Collapsible Spec Details Accordion */}
                      <AnimatePresence>
                        {expandedCard === model.id && model.specs && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden bg-vesmet-bg/50 border-[0.5px] border-vesmet-gray/20 rounded p-4 space-y-3"
                          >
                            <h4 className="font-bebas text-lg tracking-wider text-vesmet-dark border-b-[0.5px] border-vesmet-gray/20 pb-1 flex items-center">
                              <FileText size={14} className="mr-1.5 text-vesmet-red" />
                              Spesifikasi Teknis
                            </h4>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-dmsans">
                              {Object.entries(model.specs).map(([key, value]) => (
                                <div
                                  key={key}
                                  className="flex flex-col border-b-[0.5px] border-vesmet-gray/10 pb-1"
                                >
                                  <span className="text-vesmet-gray uppercase font-bold text-[9px] tracking-wider">
                                    {key}
                                  </span>
                                  <span className="text-vesmet-dark font-medium mt-0.5">
                                    {String(value)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
