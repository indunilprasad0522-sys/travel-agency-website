'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import Link from 'next/link';
import { ChevronRight, MapPin } from 'lucide-react';
import Image from 'next/image';

const slides = [
  {
    img: '/images/sigiriya.jpg',
    location: 'Central Province, Sri Lanka',
    name: 'Sigiriya',
  },
  {
    img: '/images/ella.jpg',
    location: 'Uva Province, Sri Lanka',
    name: 'Ella',
  },
  {
    img: '/images/galle.jpg',
    location: 'Southern Province, Sri Lanka',
    name: 'Galle Fort',
  },
  {
    img: '/images/kandy.jpg',
    location: 'Central Province, Sri Lanka',
    name: 'Kandy',
  },
  {
    img: '/images/mirissa.jpg',
    location: 'Southern Province, Sri Lanka',
    name: 'Mirissa Beach',
  },
];

const countryFlags: Record<string, { flag: string; lang: string }> = {
  'Central Province, Sri Lanka': { flag: '🇱🇰', lang: 'Sri Lanka' },
  'Uva Province, Sri Lanka': { flag: '🇱🇰', lang: 'Sri Lanka' },
  'Southern Province, Sri Lanka': { flag: '🇱🇰', lang: 'Sri Lanka' },
};

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<boolean[]>(new Array(slides.length).fill(false));
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-900">
      {/* All slides stacked, CSS transitions only - no white flash */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
          style={{ opacity: current === i ? 1 : 0, zIndex: current === i ? 1 : 0 }}
        >
          <div 
            className="absolute inset-0 transition-transform duration-[8000ms] ease-out"
            style={{ transform: current === i ? 'scale(1.05)' : 'scale(1)' }}
          >
            <Image
              src={slide.img}
              alt={`${slide.name}, Sri Lanka - LankaVoyage Adventures`}
              fill
              priority={i === 0}
              className="object-cover"
              sizes="100vw"
            />
          </div>
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      ))}

      {/* Manual Navigation Controls */}
      <div className="absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-4 md:px-8 pointer-events-none">
        <button 
          onClick={handlePrev} 
          className="p-3 rounded-full bg-white/10 hover:bg-emerald-500/80 text-white backdrop-blur-md transition-all pointer-events-auto group hidden md:block"
          aria-label="Previous Slide"
        >
          <ChevronRight className="w-6 h-6 rotate-180 group-hover:-translate-x-1 transition-transform" />
        </button>
        <button 
          onClick={handleNext} 
          className="p-3 rounded-full bg-white/10 hover:bg-emerald-500/80 text-white backdrop-blur-md transition-all pointer-events-auto group hidden md:block"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Location badge - top right */}
      <div className="absolute top-28 right-8 z-20">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 text-white flex items-center gap-3"
        >
          <span className="text-2xl transition-all duration-300">{countryFlags[slides[current].location]?.flag || '🌍'}</span>
          <div>
            <p className="text-xs text-white/60 font-medium uppercase tracking-widest">Location</p>
            <p className="text-sm font-bold transition-all duration-300">{slides[current].location}</p>
          </div>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-end px-8 md:px-16 pb-32 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-emerald-400" />
            <span className="text-emerald-400 font-bold tracking-[0.25em] uppercase text-xs">
              Explore • Experience • Discover
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black text-white mb-4 leading-[1.05] tracking-tight drop-shadow-sm transition-all duration-300">
            {t.heroTitle}
          </h1>

          <p className="text-white/70 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light transition-all duration-300">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/book"
              className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-emerald-500/30 hover:-translate-y-1"
            >
              {t.planTrip} <ChevronRight className="w-5 h-5" />
            </Link>
            <Link
              href="/destinations"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all hover:-translate-y-1"
            >
              {t.exploreDestinations}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Slide indicators + name - bottom right */}
      <div className="absolute bottom-10 right-8 z-20 flex flex-col items-end gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-right"
        >
          <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Now viewing</p>
          <p className="text-white font-bold text-lg transition-all duration-300">{slides[current].name}</p>
        </motion.div>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-500 rounded-full overflow-hidden"
              style={{
                width: current === i ? 32 : 8,
                height: 8,
                backgroundColor: current === i ? '#10b981' : 'rgba(255,255,255,0.4)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Stat bar - bottom center */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex justify-center gap-0 pb-6 pointer-events-none">
        {[
          { value: '300+', label: 'Destinations' },
          { value: '15k+', label: 'Happy Travelers' },
          { value: '4.9★', label: 'Average Rating' },
          { value: '10+', label: 'Years Experience' },
        ].map((stat, i) => (
          <div key={i} className="flex items-center">
            <div className="text-center px-6 md:px-10">
              <p className="text-emerald-400 font-black text-xl md:text-2xl">{stat.value}</p>
              <p className="text-white/50 text-xs uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
            {i < 3 && <div className="w-px h-10 bg-white/15" />}
          </div>
        ))}
      </div>
    </div>
  );
}
