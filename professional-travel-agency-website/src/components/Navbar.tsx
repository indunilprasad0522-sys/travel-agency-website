'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import { Language } from '@/lib/translations';
import { cn } from '@/lib/utils';

const languageOptions: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'si', label: 'සිංහල', flag: '🇱🇰' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

const LogoSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M50 10 L90 80 H10 Z" fill="currentColor" opacity="0.9"/>
    <path d="M50 30 L75 80 H25 Z" fill="#34d399"/>
    <path d="M50 50 L60 80 H40 Z" fill="#047857"/>
  </svg>
);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  const currentLang = languageOptions.find(l => l.code === language);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, href: '/' },
    { name: t.destinations, href: '/destinations' },
    { name: t.tours, href: '/tours' },
    { name: t.about, href: '/about' },
    { name: t.contact, href: '/contact' },
  ];

  return (
    <>
      <nav className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-sm py-3'
          : 'bg-transparent py-5'
      )}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <LogoSVG className={cn("w-8 h-8 transition-colors", isScrolled ? "text-slate-800" : "text-white")} />
            <span className={cn("text-2xl font-black tracking-tight transition-colors", isScrolled ? "text-slate-900" : "text-white")}>
              Lanka<span className="text-emerald-500">Voyage</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-bold transition-colors relative group",
                  isScrolled ? "text-slate-600 hover:text-emerald-600" : "text-white/90 hover:text-white"
                )}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold transition-all border",
                  isScrolled ? "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200" : "bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md"
                )}
              >
                <span className="text-base">{currentLang?.flag}</span>
                <span className="uppercase hidden sm:block">{language}</span>
                <ChevronDown className={cn("w-3 h-3 transition-transform", isLangOpen && "rotate-180")} />
              </button>
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 bg-white border border-slate-100 rounded-2xl py-2 min-w-[180px] shadow-2xl overflow-hidden z-50"
                  >
                    {languageOptions.map((opt) => (
                      <button
                        key={opt.code}
                        onClick={() => { setLanguage(opt.code); setIsLangOpen(false); }}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-slate-50",
                          language === opt.code ? "text-emerald-600 font-bold" : "text-slate-600 font-semibold"
                        )}
                      >
                        <span className="text-lg">{opt.flag}</span>
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Plan Trip Button */}
            <Link
              href="/book"
              className="hidden md:flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md shadow-emerald-500/20 active:scale-95"
            >
              {t.planTrip}
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn("md:hidden p-2 rounded-xl", isScrolled ? "text-slate-800 bg-slate-100" : "text-white bg-white/10")}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-white border-t border-slate-100 mt-3 shadow-2xl"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-slate-800 font-bold py-3 border-b border-slate-100 hover:text-emerald-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  href="/book"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-3 bg-emerald-500 text-white text-center py-3 rounded-xl font-bold"
                >
                  {t.planTrip}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Close lang dropdown on outside click */}
      {isLangOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsLangOpen(false)} />
      )}
    </>
  );
}
