'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';

const LogoSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M50 10 L90 80 H10 Z" fill="currentColor" opacity="0.9"/>
    <path d="M50 30 L75 80 H25 Z" fill="#34d399"/>
    <path d="M50 50 L60 80 H40 Z" fill="#047857"/>
  </svg>
);

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-8 border-t border-slate-800" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6 col-span-1 md:col-span-1">
            <div className="flex items-center gap-2">
              <LogoSVG className="w-8 h-8 text-white" />
              <span className="text-2xl font-black tracking-tight">
                Lanka<span className="text-emerald-500">Voyage</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Premium travel agency specializing in authentic Sri Lankan experiences. Discover the Pearl of the Indian Ocean with local experts.
            </p>
            <div className="flex gap-3">
              {['FB', 'IG', 'TW'].map(s => (
                <a key={s} href="#" className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-white transition-all text-xs font-bold">
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-6 uppercase tracking-widest text-xs">{t.destinations}</h4>
            <ul className="space-y-3 text-slate-400 text-sm font-medium">
              {['Sigiriya', 'Ella', 'Galle', 'Kandy', 'Mirissa'].map(d => (
                <li key={d}>
                  <Link href="/destinations" className="hover:text-emerald-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-emerald-500 transition-colors" />
                    {d}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-3 text-slate-400 text-sm font-medium">
              {[
                { label: t.about, href: '/about' },
                { label: t.tours, href: '/tours' },
                { label: t.planTrip, href: '/book' },
                { label: t.contact, href: '/contact' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-emerald-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-emerald-500 transition-colors" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-6 uppercase tracking-widest text-xs">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                123 Galle Road, Colombo 03, Sri Lanka
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                +94 77 123 4567
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                info@lankavoyage.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm font-medium">
          <p>&copy; {new Date().getFullYear()} LankaVoyage. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
