'use client';

import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface Destination {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  location: string;
}

export default function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="group relative overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-slate-200/40 border border-slate-100 transition-colors"
    >
      <div className="aspect-[4/5] overflow-hidden bg-slate-100 relative">
        <Image
          src={destination.imageUrl}
          alt={`Discover ${destination.name}, ${destination.location} - LankaVoyage`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          priority={false}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-7 text-white">
        <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">
          <MapPin className="w-3 h-3" />
          {destination.location}
        </div>
        <h3 className="text-2xl font-black mb-2 text-white">{destination.name}</h3>
        <p className="text-white/80 text-sm font-medium line-clamp-2 mb-5">
          {destination.description}
        </p>
        <Link
          href={`/destinations/${destination.id}`}
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all w-fit hover:-translate-y-0.5 shadow-lg shadow-emerald-500/30"
        >
          Explore More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}
