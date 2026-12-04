import { db } from "@/db";
import DestinationCard from "@/components/DestinationCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Destinations | LankaVoyage",
  description: "Browse the most iconic and beautiful destinations in Sri Lanka. From Sigiriya and Kandy to the beaches of Mirissa.",
};

export default async function DestinationsPage() {
  const allDestinations = await db.query.destinations.findMany();

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">✦ Explore</span>
          <h1 className="text-5xl md:text-6xl font-black mt-4 tracking-tight text-slate-900">All Destinations</h1>
          <p className="mt-4 text-slate-500 font-medium max-w-xl text-lg">
            From ancient ruins to tropical beaches, discover the diverse beauty of Sri Lanka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </div>
    </div>
  );
}
