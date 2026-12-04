import { db } from "@/db";
import { destinations } from "@/db/schema";
import { eq } from "drizzle-orm";
import HeroSlider from "@/components/HeroSlider";
import DestinationCard from "@/components/DestinationCard";
import Link from "next/link";
import { ChevronRight, Shield, Award, Users, Headphones } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "LankaVoyage | Premium Sri Lankan Travel Agency",
  description: "Experience the heart of Sri Lanka with LankaVoyage. Premium tour packages, authentic cultural experiences, and personalized travel planning since 2014.",
};

export default async function Home() {
  const featuredDestinations = await db.query.destinations.findMany({
    where: eq(destinations.featured, true),
    limit: 3,
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <HeroSlider />

      {/* Featured Destinations */}
      <section className="py-28 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-3 block">
                ✦ Destinations
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                Popular Places<br />
                <span className="text-emerald-500">to Visit</span>
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-bold transition-colors group"
            >
              View All Destinations
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-28 px-6 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl bg-slate-100">
                <Image
                  src="/images/sigiriya.jpg"
                  alt="Discover Sri Lanka with LankaVoyage - Professional Tour Agency"
                  className="w-full h-full object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-emerald-500 text-white p-8 rounded-3xl shadow-2xl shadow-emerald-500/30">
                <p className="text-5xl font-black">10+</p>
                <p className="text-xs font-bold opacity-80 uppercase tracking-wider mt-1">Years Experience</p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-3 block">
                  ✦ Why Choose Us
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  We Provide The Best<br />
                  <span className="text-emerald-500">Travel Experience</span>
                </h2>
              </div>

              <p className="text-slate-500 font-medium leading-relaxed text-lg">
                LankaVoyage is more than a travel agency — we are passionate locals who craft authentic, once-in-a-lifetime Sri Lankan journeys tailored to you.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Award, title: "Expert Guides", desc: "Professional, certified local guides who know every hidden gem." },
                  { icon: Users, title: "Customized Trips", desc: "Fully bespoke itineraries designed around your interests." },
                  { icon: Shield, title: "Safe Travel", desc: "Comprehensive safety protocols and 24/7 monitoring." },
                  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock assistance throughout your journey." },
                ].map(({ icon: Icon, title, desc }, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 flex-shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5"
              >
                Learn More About Us <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-white border border-slate-100 shadow-xl rounded-[3rem] p-14 md:p-20 text-center overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-emerald-50 blur-3xl" />
            <div className="relative z-10">
              <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">✦ Ready to Explore?</span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-6">
                Start Your Sri Lanka<br />
                <span className="text-emerald-500">Adventure Today</span>
              </h2>
              <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto mb-10">
                From ancient ruins to tropical beaches, let us guide you through the Pearl of the Indian Ocean.
              </p>
              <Link
                href="/book"
                className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-1"
              >
                Plan Your Trip Now <ChevronRight className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
