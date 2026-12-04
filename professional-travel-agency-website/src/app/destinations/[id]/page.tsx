import { db } from "@/db";
import { destinations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { MapPin, ArrowLeft, Calendar, Clock, Users } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const { id } = await params;
  const destination = await db.query.destinations.findFirst({
    where: eq(destinations.id, parseInt(id)),
  });
  if (!destination) return { title: 'Destination Not Found' };
  return {
    title: `${destination.name} Travel Guide | LankaVoyage`,
    description: `Explore ${destination.name} in ${destination.location}. ${destination.description}`,
    openGraph: { images: [destination.imageUrl] },
  };
}

export default async function DestinationDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const destination = await db.query.destinations.findFirst({
    where: eq(destinations.id, parseInt(id)),
  });
  if (!destination) notFound();

  return (
    <article className="min-h-screen bg-slate-50 pt-24">
      <div className="relative h-[70vh] overflow-hidden">
        <img
          src={destination.imageUrl}
          alt={`${destination.name} in ${destination.location}`}
          className="w-full h-full object-cover"
          width="1920"
          height="1080"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-16 pb-16">
          <nav className="absolute top-8 left-8 z-20" aria-label="Breadcrumb">
            <div className="flex items-center gap-2 text-white/80 font-bold bg-black/30 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 shadow-xl">
              <Link href="/" className="hover:text-emerald-400 transition-colors text-sm">Home</Link>
              <span className="text-white/30 text-xs">/</span>
              <Link href="/destinations" className="hover:text-emerald-400 transition-colors text-sm">Destinations</Link>
              <span className="text-white/30 text-xs">/</span>
              <span className="text-emerald-400 text-sm truncate max-w-[100px] md:max-w-none">{destination.name}</span>
            </div>
          </nav>
          <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-widest text-xs mb-4">
            <MapPin className="w-4 h-4" /> {destination.location}
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tight">{destination.name}</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-10 relative z-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border border-slate-100 rounded-[2rem] p-10 md:p-14 shadow-xl">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Overview</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-10">{destination.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: Calendar, label: 'Best Time to Visit', value: 'December to April' },
                { icon: Clock, label: 'Recommended Duration', value: '2-3 Days' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-slate-50 border border-slate-100 rounded-2xl p-6">
                  <div className="flex items-center gap-2 text-emerald-600 mb-2">
                    <Icon className="w-4 h-4" />
                    <p className="text-xs font-bold uppercase tracking-widest">{label}</p>
                  </div>
                  <p className="text-slate-900 font-black">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-7 shadow-lg shadow-emerald-500/5">
              <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mb-4">Book This Destination</p>
              <p className="text-slate-600 text-sm mb-6 font-medium">Ready to explore {destination.name}? Start planning your perfect Sri Lankan adventure.</p>
              <Link
                href={`/book?destinationId=${destination.id}`}
                className="block w-full bg-emerald-500 hover:bg-emerald-600 text-white text-center py-4 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/30"
              >
                Plan Your Trip
              </Link>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Key Highlights</p>
              {['Sightseeing', 'Photography', 'Cultural Tours', 'Local Cuisine'].map(h => (
                <div key={h} className="flex items-center gap-2 text-slate-600 text-sm py-2 border-b border-slate-50 font-bold last:border-0">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> {h}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
