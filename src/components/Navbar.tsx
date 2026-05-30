'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Tentang', href: '#tentang' },
    { label: 'Koleksi', href: '#koleksi' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Dealer', href: '#dealer' },
  ];

  const handleCTAClick = () => {
    setIsOpen(false);
    // Dispatch custom event to open the booking modal globally
    window.dispatchEvent(
      new CustomEvent('open-booking-modal', {
        detail: { model: 'LX 125 i-get', type: 'Beli Unit' }
      })
    );
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-vesmet-bg/95 backdrop-blur-md border-b-[0.5px] border-vesmet-gray/20 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-baseline space-x-1 group">
              <span className="font-bebas text-3xl font-bold tracking-wider text-vesmet-dark select-none">
                VESMET
              </span>
              <span className="h-2 w-2 rounded-full bg-vesmet-red inline-block transition-transform duration-300 group-hover:scale-150" />
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-dmsans text-sm font-medium text-vesmet-dark/70 hover:text-vesmet-dark transition-colors duration-300 relative py-1 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-vesmet-red transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden md:block">
              <button
                onClick={handleCTAClick}
                className="font-dmsans text-xs uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark px-6 py-3 rounded-full hover:bg-vesmet-red transition-colors duration-300 border-[0.5px] border-transparent"
              >
                Hubungi Kami
              </button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-vesmet-dark focus:outline-none p-1 hover:text-vesmet-red transition-colors duration-300"
                aria-label={isOpen ? 'Tutup Menu' : 'Buka Menu'}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-x-0 top-20 bg-vesmet-bg z-30 border-b-[0.5px] border-vesmet-gray/30 shadow-xl md:hidden"
          >
            <div className="px-6 py-8 space-y-6 flex flex-col items-center">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-bebas text-2xl tracking-wider text-vesmet-dark hover:text-vesmet-red transition-colors duration-300 py-1"
                >
                  {link.label}
                </a>
              ))}
              <div className="w-full pt-4 border-t-[0.5px] border-vesmet-gray/20">
                <button
                  onClick={handleCTAClick}
                  className="w-full font-dmsans text-sm uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark py-4 rounded-full hover:bg-vesmet-red transition-colors duration-300"
                >
                  Hubungi Kami
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
