'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function VespaSVG() {
  return (
    <svg viewBox="0 0 680 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="wheelGrad" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#5a5a5a"/>
          <stop offset="100%" stopColor="#1a1a1a"/>
        </radialGradient>
        <radialGradient id="hubGrad" cx="40%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#d0d0d0"/>
          <stop offset="100%" stopColor="#888"/>
        </radialGradient>
        <radialGradient id="bodyGrad" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#e8342a"/>
          <stop offset="60%" stopColor="#c62d22"/>
          <stop offset="100%" stopColor="#9e2118"/>
        </radialGradient>
        <radialGradient id="fenderGrad" cx="35%" cy="25%" r="60%">
          <stop offset="0%" stopColor="#e8342a"/>
          <stop offset="100%" stopColor="#b02519"/>
        </radialGradient>
        <radialGradient id="headlightGrad" cx="40%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#fffde0"/>
          <stop offset="100%" stopColor="#f5d060"/>
        </radialGradient>
        <radialGradient id="shadowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1a1814" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#1a1814" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="340" cy="438" rx="200" ry="14" fill="url(#shadowGrad)"/>

      {/* REAR WHEEL */}
      <g transform="translate(188, 360)">
        <circle r="72" fill="#1e1e1e"/>
        <circle r="72" fill="none" stroke="#333" strokeWidth="4"/>
        <circle r="72" fill="none" stroke="#444" strokeWidth="1.5" strokeDasharray="8,6" opacity="0.5"/>
        <circle r="54" fill="url(#wheelGrad)"/>
        <circle r="54" fill="none" stroke="#666" strokeWidth="1.5"/>
        <g stroke="#aaa" strokeWidth="2.5" strokeLinecap="round">
          <line x1="0" y1="-52" x2="0" y2="-16"/><line x1="0" y1="16" x2="0" y2="52"/>
          <line x1="-52" y1="0" x2="-16" y2="0"/><line x1="16" y1="0" x2="52" y2="0"/>
          <line x1="-37" y1="-37" x2="-11" y2="-11"/><line x1="11" y1="11" x2="37" y2="37"/>
          <line x1="37" y1="-37" x2="11" y2="-11"/><line x1="-11" y1="11" x2="-37" y2="37"/>
        </g>
        <circle r="16" fill="url(#hubGrad)"/>
        <circle r="16" fill="none" stroke="#aaa" strokeWidth="1.5"/>
        <circle r="6" fill="#ccc"/>
        <circle r="72" fill="none" stroke="#2a2a2a" strokeWidth="6" strokeDasharray="4,8" opacity="0.6"/>
      </g>

      {/* FRONT WHEEL */}
      <g transform="translate(480, 360)">
        <circle r="62" fill="#1e1e1e"/>
        <circle r="62" fill="none" stroke="#333" strokeWidth="4"/>
        <circle r="62" fill="none" stroke="#444" strokeWidth="1.5" strokeDasharray="8,6" opacity="0.5"/>
        <circle r="46" fill="url(#wheelGrad)"/>
        <circle r="46" fill="none" stroke="#666" strokeWidth="1.5"/>
        <g stroke="#aaa" strokeWidth="2" strokeLinecap="round">
          <line x1="0" y1="-44" x2="0" y2="-13"/><line x1="0" y1="13" x2="0" y2="44"/>
          <line x1="-44" y1="0" x2="-13" y2="0"/><line x1="13" y1="0" x2="44" y2="0"/>
          <line x1="-31" y1="-31" x2="-9" y2="-9"/><line x1="9" y1="9" x2="31" y2="31"/>
          <line x1="31" y1="-31" x2="9" y2="-9"/><line x1="-9" y1="9" x2="-31" y2="37"/>
        </g>
        <circle r="14" fill="url(#hubGrad)"/>
        <circle r="14" fill="none" stroke="#aaa" strokeWidth="1.5"/>
        <circle r="5" fill="#ccc"/>
        <circle r="62" fill="none" stroke="#2a2a2a" strokeWidth="5" strokeDasharray="4,8" opacity="0.6"/>
      </g>

      {/* FLOORBOARD */}
      <rect x="228" y="355" width="210" height="22" rx="6" fill="#2a2724"/>
      <rect x="232" y="358" width="202" height="10" rx="3" fill="#3a3632"/>
      <line x1="240" y1="362" x2="430" y2="362" stroke="#555" strokeWidth="1" strokeDasharray="6,4"/>

      {/* MAIN FRAME */}
      <path d="M 255 350 C 270 320 290 295 330 280 L 400 270 C 430 265 450 250 462 230 L 470 200" stroke="#2a2724" strokeWidth="12" fill="none" strokeLinecap="round"/>
      <path d="M 255 350 C 270 320 290 295 330 280 L 400 270 C 430 265 450 250 462 230 L 470 200" stroke="#3a3632" strokeWidth="6" fill="none" strokeLinecap="round"/>

      {/* REAR BODY COWL */}
      <path d="M 130 290 C 128 255 140 225 162 210 C 178 198 200 192 220 190 C 248 188 272 200 285 220 C 300 242 302 268 295 295 C 290 315 278 335 262 348 L 200 352 L 158 348 C 142 336 132 315 130 290 Z" fill="url(#bodyGrad)"/>
      <path d="M 145 270 C 143 245 154 220 172 208 C 186 198 205 194 222 193" stroke="rgba(255,255,255,0.25)" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M 275 230 C 285 250 288 272 282 295" stroke="rgba(0,0,0,0.25)" strokeWidth="4" fill="none" strokeLinecap="round"/>
      {/* Badge */}
      <rect x="168" y="260" width="80" height="28" rx="4" fill="rgba(0,0,0,0.3)"/>
      <rect x="170" y="262" width="76" height="24" rx="3" fill="rgba(255,255,255,0.12)"/>
      <text x="208" y="279" textAnchor="middle" fontFamily="sans-serif" fontSize="9" fontWeight="700" letterSpacing="2" fill="white" opacity="0.9">VESMET</text>

      {/* LEGSHIELD */}
      <path d="M 290 280 C 310 272 340 268 370 268 C 400 268 420 272 435 280 C 448 288 455 300 455 315 L 452 352 L 430 355 L 300 355 L 285 348 L 282 320 C 282 300 285 288 290 280 Z" fill="#c42c22"/>
      <path d="M 295 282 L 450 282" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" fill="none"/>
      <path d="M 296 290 C 320 281 360 278 400 279 C 420 279 438 283 450 290" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* FRONT FORK */}
      <line x1="462" y1="228" x2="475" y2="305" stroke="#3a3632" strokeWidth="10" strokeLinecap="round"/>
      <line x1="472" y1="228" x2="485" y2="305" stroke="#3a3632" strokeWidth="8" strokeLinecap="round"/>
      <line x1="462" y1="228" x2="475" y2="305" stroke="#555" strokeWidth="4" strokeLinecap="round"/>
      <path d="M 467 300 C 470 318 474 338 478 358" stroke="#3a3632" strokeWidth="14" fill="none" strokeLinecap="round"/>
      <path d="M 467 300 C 470 318 474 338 478 358" stroke="#4a4a4a" strokeWidth="7" fill="none" strokeLinecap="round"/>
      <line x1="463" y1="260" x2="478" y2="260" stroke="#555" strokeWidth="5" strokeLinecap="round"/>

      {/* FRONT FENDER */}
      <path d="M 440 310 C 442 295 448 280 456 272 C 464 263 474 260 482 262 C 494 265 500 278 502 295 C 505 315 500 335 490 348 L 476 355 L 462 350 C 450 340 442 325 440 310 Z" fill="url(#fenderGrad)"/>
      <path d="M 448 300 C 448 282 456 270 467 267" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>

      {/* HANDLEBAR STEM */}
      <rect x="455" y="170" width="18" height="60" rx="6" fill="#2a2724"/>
      <rect x="457" y="172" width="10" height="56" rx="4" fill="#3a3632"/>

      {/* HANDLEBARS */}
      <path d="M 462 178 C 450 170 432 168 420 172 L 415 180 C 413 185 418 192 425 190 L 435 188 C 444 186 455 182 462 178Z" fill="#2a2724"/>
      <path d="M 475 178 C 488 170 506 168 518 172 L 523 180 C 525 185 520 192 513 190 L 503 188 C 494 186 482 182 475 178Z" fill="#2a2724"/>
      <rect x="460" y="174" width="18" height="8" rx="4" fill="#888"/>
      <rect x="410" y="174" width="22" height="12" rx="5" fill="#1a1a1a"/>
      <rect x="506" y="174" width="22" height="12" rx="5" fill="#1a1a1a"/>

      {/* MIRRORS */}
      <path d="M 415 172 L 405 155" stroke="#555" strokeWidth="3"/>
      <ellipse cx="400" cy="150" rx="10" ry="7" fill="#2a2724" stroke="#666" strokeWidth="1.5"/>
      <ellipse cx="400" cy="150" rx="7" ry="5" fill="#4a6080" opacity="0.7"/>
      <path d="M 523 172 L 533 155" stroke="#555" strokeWidth="3"/>
      <ellipse cx="538" cy="150" rx="10" ry="7" fill="#2a2724" stroke="#666" strokeWidth="1.5"/>
      <ellipse cx="538" cy="150" rx="7" ry="5" fill="#4a6080" opacity="0.7"/>

      {/* SPEEDOMETER */}
      <ellipse cx="469" cy="162" rx="12" ry="10" fill="#1a1a1a" stroke="#555" strokeWidth="1.5"/>
      <ellipse cx="469" cy="162" rx="8" ry="7" fill="#1e2a3a"/>
      <line x1="469" y1="165" x2="472" y2="158" stroke="#e8342a" strokeWidth="1.5" strokeLinecap="round"/>

      {/* HEADLIGHT */}
      <ellipse cx="510" cy="210" rx="22" ry="18" fill="#2a2724" stroke="#444" strokeWidth="2"/>
      <ellipse cx="510" cy="210" rx="17" ry="14" fill="url(#headlightGrad)" opacity="0.9"/>
      <ellipse cx="505" cy="205" rx="5" ry="4" fill="white" opacity="0.5"/>
      <ellipse cx="510" cy="210" rx="22" ry="18" fill="none" stroke="#888" strokeWidth="2"/>

      {/* SEAT */}
      <path d="M 195 195 C 210 188 240 182 275 182 C 310 182 340 188 355 195 C 362 200 364 208 358 214 C 350 222 328 228 298 230 C 268 232 236 230 215 224 C 200 219 190 210 195 195 Z" fill="#1a1814"/>
      <path d="M 210 200 C 228 193 258 189 288 189 C 318 189 340 194 352 200" stroke="#3a3632" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <g fill="#444" opacity="0.8">
        <circle cx="228" cy="211" r="1.5"/><circle cx="248" cy="207" r="1.5"/>
        <circle cx="268" cy="204" r="1.5"/><circle cx="290" cy="203" r="1.5"/>
        <circle cx="312" cy="204" r="1.5"/><circle cx="332" cy="207" r="1.5"/>
        <circle cx="348" cy="212" r="1.5"/>
      </g>

      {/* ENGINE & EXHAUST */}
      <ellipse cx="225" cy="320" rx="30" ry="22" fill="#2a2724" stroke="#444" strokeWidth="1.5"/>
      <ellipse cx="225" cy="320" rx="22" ry="16" fill="#333"/>
      <path d="M 240 330 C 260 335 290 336 310 332" stroke="#555" strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d="M 240 330 C 260 335 290 336 310 332" stroke="#666" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <ellipse cx="312" cy="332" rx="8" ry="6" fill="#444" stroke="#555" strokeWidth="1.5"/>

      {/* SIGNAL LIGHTS */}
      <rect x="128" y="240" width="14" height="9" rx="3" fill="#cc7700"/>
      <rect x="130" y="242" width="10" height="5" rx="2" fill="#ffaa00" opacity="0.8"/>
      <rect x="504" y="230" width="14" height="9" rx="3" fill="#cc7700"/>
      <rect x="506" y="232" width="10" height="5" rx="2" fill="#ffaa00" opacity="0.8"/>
      <rect x="130" y="270" width="16" height="10" rx="4" fill="#cc2200"/>
      <rect x="132" y="272" width="12" height="6" rx="3" fill="#ff4444" opacity="0.8"/>

      {/* CHROME TRIM */}
      <path d="M 296 280 C 320 273 360 270 400 270 C 430 270 448 274 455 280" stroke="rgba(255,255,255,0.35)" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export default function Hero() {
  const handleTestRideClick = () => {
    window.dispatchEvent(
      new CustomEvent('open-booking-modal', {
        detail: { model: 'Sprint S 150 i-get ABS', type: 'Test Ride' }
      })
    );
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-12 md:py-20 overflow-hidden bg-vesmet-bg">
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        {/* Left Side */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6 md:space-y-8 z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="self-start">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-vesmet-red border-[0.5px] border-vesmet-red/40 bg-vesmet-red/5">
              Koleksi Terbaru 2025
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h1 className="font-bebas text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.85] tracking-tight text-vesmet-dark uppercase">
              Vespa <br />
              <span className="font-playfair italic text-vesmet-red lowercase pr-2 font-normal tracking-wide">Klasik</span>{' '}
              <br />Modern
            </h1>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="font-dmsans text-base md:text-lg text-vesmet-gray max-w-[480px] leading-relaxed">
            Merayakan keanggunan warisan Italia di jalanan Surabaya. Temukan perpaduan sempurna antara estetika rancangan abadi dan inovasi teknologi modern.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex items-center space-x-6 pt-2">
            <a href="#koleksi" className="group flex items-center space-x-2 font-dmsans text-xs sm:text-sm uppercase tracking-wider font-bold text-vesmet-bg bg-vesmet-dark px-6 py-4 rounded-full hover:bg-vesmet-red transition-all duration-300">
              <span>Lihat Koleksi</span>
              <ArrowRight size={16} className="transform transition-transform duration-300 group-hover:translate-x-1"/>
            </a>
            <button onClick={handleTestRideClick} className="font-dmsans text-xs sm:text-sm uppercase tracking-wider font-bold text-vesmet-dark hover:text-vesmet-red transition-colors duration-300 py-2 border-b-[1px] border-transparent hover:border-vesmet-red">
              Test Ride
            </button>
          </motion.div>

          <motion.hr initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }} className="border-t-[0.5px] border-vesmet-gray/30 w-full"/>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }} className="grid grid-cols-3 gap-4 text-left">
            {[{ num: '15+', label: 'Tahun Pengalaman' }, { num: '2.4K', label: 'Pelanggan Puas' }, { num: '30+', label: 'Varian Tersedia' }].map((s) => (
              <div key={s.label}>
                <div className="font-bebas text-3xl sm:text-4xl text-vesmet-dark tracking-wide">{s.num}</div>
                <div className="font-dmsans text-[10px] sm:text-xs text-vesmet-gray uppercase tracking-wider mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Side */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="lg:col-span-6 relative flex items-center justify-center min-h-[400px] sm:min-h-[520px]">
          <div className="absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full border-dashed border-[1.5px] border-vesmet-gray/20 animate-spin-slow pointer-events-none"/>

          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="relative w-[340px] h-[260px] sm:w-[460px] sm:h-[340px] z-10">
            <VespaSVG />
          </motion.div>

          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute top-[8%] right-[4%] sm:right-[8%] bg-white border-[0.5px] border-vesmet-gray/30 rounded-xl p-3 sm:p-4 shadow-md z-20 select-none">
            <div className="flex items-center space-x-2">
              <span className="h-1.5 w-1.5 rounded-full bg-vesmet-red flex-shrink-0"/>
              <p className="font-bebas text-sm sm:text-base tracking-wider text-vesmet-dark">Vespa GTS 300 HPE</p>
            </div>
            <p className="font-dmsans text-[10px] sm:text-xs text-vesmet-gray mt-0.5 pl-3.5">Edisi Khusus Italia</p>
          </motion.div>

          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }} className="absolute bottom-[12%] left-[4%] sm:left-[8%] bg-white border-[0.5px] border-vesmet-gray/30 rounded-xl p-3 sm:p-4 shadow-md z-20 select-none">
            <p className="font-dmsans text-[9px] uppercase tracking-wider text-vesmet-gray">Harga Mulai</p>
            <p className="font-bebas text-xl sm:text-2xl text-vesmet-red tracking-wide leading-none mt-1">Rp 45.3 Juta</p>
            <p className="font-dmsans text-[9px] text-vesmet-gray mt-0.5">OTR Surabaya, Indonesia</p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
