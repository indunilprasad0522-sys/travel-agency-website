'use client';

import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <article className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">✦ About Us</span>
          <h1 className="text-5xl md:text-7xl font-black mt-4 tracking-tight text-slate-900">Our Story</h1>
          <p className="mt-6 text-slate-500 font-medium max-w-2xl mx-auto text-lg leading-relaxed">
            Founded in the heart of Colombo, LankaVoyage began with a simple mission: to showcase the authentic soul of Sri Lanka.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
            <img src="/images/ella.jpg" alt="Our journey across Sri Lanka" className="w-full h-full object-cover" width="600" height="600" loading="lazy" />
          </div>
          <div className="space-y-6">
            <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs block">✦ Our Mission</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">Discover the Pearl of the Indian Ocean</h2>
            <p className="text-slate-600 font-medium leading-relaxed text-lg">
              We believe that travel should be more than visiting places — it's about connecting with people, understanding cultures, and creating stories that last a lifetime.
            </p>
            <p className="text-slate-600 font-medium leading-relaxed">
              Our team of expert guides and travel planners are dedicated to providing you with a seamless and enriching Sri Lankan experience, from the misty mountains of the hill country to the sun-kissed beaches of the south.
            </p>
          </div>
        </div>

        <div
          className="rounded-[3rem] p-14 md:p-20 shadow-xl"
          style={{ background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { value: '500+', label: 'Tours Completed' },
              { value: '1,200+', label: 'Happy Travelers' },
              { value: '4.9/5', label: 'Customer Rating' },
            ].map(stat => (
              <div key={stat.label}>
                <p className="text-5xl md:text-6xl font-black text-white mb-3">{stat.value}</p>
                <p className="text-emerald-100 uppercase tracking-[0.3em] text-xs font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
