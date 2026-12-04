'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <article className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">✦ Contact Us</span>
            <h1 className="text-5xl md:text-6xl font-black mt-4 mb-8 tracking-tight text-slate-900 leading-tight">
              Get in<br /><span className="text-emerald-500">Touch</span>
            </h1>
            <p className="text-slate-500 font-medium mb-12 text-lg leading-relaxed">
              Have questions about our tours or need help planning your trip? We're here to help you every step of the way.
            </p>
            <div className="space-y-6">
              {[
                { icon: Phone, title: 'Call Us', value: '+94 77 123 4567' },
                { icon: Mail, title: 'Email Us', value: 'hello@lankavoyage.com' },
                { icon: MapPin, title: 'Visit Us', value: '123 Galle Road, Colombo 03, Sri Lanka' },
              ].map(({ icon: Icon, title, value }) => (
                <div key={title} className="flex gap-5 group">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 flex-shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="mt-2">
                    <h4 className="font-bold text-slate-900 text-lg">{title}</h4>
                    <p className="text-slate-500 font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white border border-slate-200 shadow-xl rounded-[2rem] p-10"
          >
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { label: 'First Name', placeholder: 'John' },
                  { label: 'Last Name', placeholder: 'Doe' },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{f.label}</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-900 px-4 py-3.5 rounded-xl outline-none transition-all placeholder:text-slate-400 font-medium" placeholder={f.placeholder} />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-900 px-4 py-3.5 rounded-xl outline-none transition-all placeholder:text-slate-400 font-medium" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Message</label>
                <textarea rows={5} className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-900 px-4 py-3.5 rounded-xl outline-none transition-all placeholder:text-slate-400 font-medium resize-none" placeholder="Tell us about your trip..."></textarea>
              </div>
              <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </article>
  );
}
