'use client';

import { Compass, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-vesmet-dark text-vesmet-bg border-t-[0.5px] border-vesmet-gray/30 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b-[0.5px] border-vesmet-gray/20">
        
        {/* Column 1: Logo + Tagline + Social Icons (Instagram, WhatsApp, TikTok) */}
        <div className="lg:col-span-4 space-y-6">
          <a href="#" className="flex items-baseline space-x-1">
            <span className="font-bebas text-3xl font-bold tracking-wider text-white">
              VESMET
            </span>
            <span className="h-2 w-2 rounded-full bg-vesmet-red inline-block" />
          </a>
          <p className="font-dmsans text-xs text-vesmet-bg/70 max-w-[320px] leading-relaxed">
            Dealer resmi skuter legendaris Vespa di Surabaya. Menyediakan layanan terbaik terintegrasi untuk kenyamanan berkendara Anda.
          </p>
          {/* Social Icons */}
          <div className="flex items-center space-x-4 pt-2">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full border-[0.5px] border-vesmet-bg/30 hover:border-vesmet-red hover:bg-vesmet-red hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            {/* WhatsApp */}
            <a
              href="https://wa.me/628123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full border-[0.5px] border-vesmet-bg/30 hover:border-vesmet-red hover:bg-vesmet-red hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="WhatsApp"
            >
              <MessageSquare size={16} />
            </a>
            {/* TikTok */}
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full border-[0.5px] border-vesmet-bg/30 hover:border-vesmet-red hover:bg-vesmet-red hover:text-white flex items-center justify-center transition-all duration-300"
              aria-label="TikTok"
            >
              <Compass size={16} />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links (Tentang, Koleksi, Layanan, Dealer) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-bebas text-lg tracking-widest text-white uppercase">
            Navigasi
          </h4>
          <ul className="space-y-2 text-xs font-dmsans text-vesmet-bg/70">
            <li>
              <a href="#tentang" className="hover:text-vesmet-red transition-colors duration-300">
                Tentang Kami
              </a>
            </li>
            <li>
              <a href="#koleksi" className="hover:text-vesmet-red transition-colors duration-300">
                Koleksi Vespa
              </a>
            </li>
            <li>
              <a href="#layanan" className="hover:text-vesmet-red transition-colors duration-300">
                Layanan Servis
              </a>
            </li>
            <li>
              <a href="#dealer" className="hover:text-vesmet-red transition-colors duration-300">
                Showroom Surabaya
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info (alamat Surabaya, nomor WA, email) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-bebas text-lg tracking-widest text-white uppercase">
            Kontak Kami
          </h4>
          <ul className="space-y-3 text-xs font-dmsans text-vesmet-bg/70 leading-relaxed">
            <li>
              <strong className="text-white block font-bold">Alamat Showroom:</strong>
              Jl. Raya Gubeng No. 12, Gubeng, Kec. Gubeng, Surabaya, Jawa Timur 60281
            </li>
            <li>
              <strong className="text-white block font-bold">WhatsApp Sales:</strong>
              +62 812-3456-789
            </li>
            <li>
              <strong className="text-white block font-bold">Alamat Email:</strong>
              info@vesmet-dealer.com
            </li>
          </ul>
        </div>

        {/* Column 4: Showroom Hours */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-bebas text-lg tracking-widest text-white uppercase">
            Jam Operasional
          </h4>
          <ul className="space-y-3 text-xs font-dmsans text-vesmet-bg/70">
            <li>
              <strong className="text-white block font-bold">Senin &mdash; Jumat:</strong>
              09.00 &mdash; 18.00 WIB
            </li>
            <li>
              <strong className="text-white block font-bold">Sabtu:</strong>
              09.00 &mdash; 16.00 WIB
            </li>
            <li>
              <strong className="text-white block font-bold">Minggu / Hari Libur:</strong>
              Tutup (Reservasi by Appointment Only)
            </li>
            <li className="pt-2 border-t-[0.5px] border-vesmet-gray/20">
              <a
                href="/admin"
                className="text-[10px] uppercase font-bold tracking-wider text-vesmet-red hover:text-white transition-colors duration-300"
              >
                Portal Admin Internal &rarr;
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar: copyright left, 'Dealer Resmi Vespa Indonesia' right */}
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] sm:text-xs font-dmsans text-vesmet-bg/50 space-y-4 md:space-y-0">
        <div>
          <p>&copy; {new Date().getFullYear()} VESMET Surabaya. Hak Cipta Dilindungi.</p>
        </div>
        <div className="font-bold text-white tracking-widest uppercase">
          Dealer Resmi Vespa Indonesia
        </div>
      </div>
    </footer>
  );
}
