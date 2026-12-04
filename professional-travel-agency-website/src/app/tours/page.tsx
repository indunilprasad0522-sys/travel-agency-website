import { db } from "@/db";
import Link from "next/link";
import { Clock, ChevronRight, Star, ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tour Packages | LankaVoyage",
  description: "Handpicked Sri Lanka tour packages designed for explorers, cultural enthusiasts, and relaxation seekers.",
};

export default async function ToursPage() {
  const allTours = await db.query.tourPackages.findMany({
    with: { destination: true }
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <nav className="mb-8" aria-label="Breadcrumb">
          <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
            <Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-emerald-600">Tour Packages</span>
          </div>
        </nav>
        <div className="mb-16">
          <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">✦ Packages</span>
          <h1 className="text-5xl md:text-6xl font-black mt-4 tracking-tight text-slate-900">Tour Packages</h1>
          <p className="mt-4 text-slate-500 font-medium max-w-xl text-lg">
            Carefully curated itineraries designed to give you the best experience of Sri Lanka.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {allTours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white border border-slate-100 shadow-xl rounded-[2rem] overflow-hidden flex flex-col md:flex-row group transition-all duration-300"
            >
              <div className="md:w-2/5 h-72 md:h-auto relative overflow-hidden">
                <img
                  src={tour.imageUrl}
                  alt={`${tour.name} Sri Lanka tour package`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-emerald-900 text-xs font-bold px-4 py-2 rounded-xl shadow-sm">
                  {(tour.destination as any)?.name}
                </div>
              </div>
              <div className="p-8 md:p-12 flex-1 flex flex-col justify-center">
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> {tour.duration}
                  </span>
                  <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    <Star className="w-3 h-3 fill-current" /> 4.9 Rated
                  </span>
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-3">{tour.name}</h2>
                <p className="text-slate-500 font-medium mb-8 leading-relaxed">{tour.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">From</p>
                    <p className="text-emerald-600 font-black text-3xl">${tour.price}<span className="text-slate-400 text-sm font-bold">/person</span></p>
                  </div>
                  <Link
                    href={`/book?packageId=${tour.id}`}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5"
                  >
                    Book Now <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
