'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const LogoSVG = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 mx-auto mb-8">
    <path d="M50 10 L90 80 H10 Z" fill="currentColor" className="text-white" opacity="0.9"/>
    <path d="M50 30 L75 80 H25 Z" fill="currentColor" className="text-emerald-400"/>
    <path d="M50 50 L60 80 H40 Z" fill="currentColor" className="text-emerald-700"/>
  </svg>
);

export default function IntroAnimation() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('lv_intro');
    if (!hasSeenIntro) {
      setIsVisible(true);
      sessionStorage.setItem('lv_intro', '1');
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-emerald-900 text-white"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            <LogoSVG />
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white">
              Lanka<span className="text-emerald-400">Voyage</span>
            </h1>
            <p className="mt-4 text-emerald-200 uppercase tracking-[0.3em] text-sm font-bold">
              Authentic Sri Lankan Experiences
            </p>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="h-1 bg-emerald-400 mt-8 mx-auto rounded-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
