import { db } from "@/db";
import { destinations, tourPackages } from "@/db/schema";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

async function seed() {
  console.log("Seeding started...");

  const dests = await db.insert(destinations).values([
    {
      name: "Sigiriya",
      description: "The ancient rock fortress and palace ruin in the northern Matale District.",
      imageUrl: "/images/sigiriya.jpg",
      location: "Central Province",
      featured: true,
    },
    {
      name: "Ella",
      description: "A small town in the Badulla District of Uva Province, famous for the Nine Arch Bridge.",
      imageUrl: "/images/ella.jpg",
      location: "Uva Province",
      featured: true,
    },
    {
      name: "Galle",
      description: "A major city in Sri Lanka, situated on the southwestern tip, known for its colonial fort.",
      imageUrl: "/images/galle.jpg",
      location: "Southern Province",
      featured: true,
    },
    {
      name: "Kandy",
      description: "A major city in Sri Lanka located in the Central Province, home to the Temple of the Tooth.",
      imageUrl: "/images/kandy.jpg",
      location: "Central Province",
      featured: true,
    },
    {
      name: "Mirissa",
      description: "A small town on the south coast, famous for its beach and whale watching.",
      imageUrl: "/images/mirissa.jpg",
      location: "Southern Province",
      featured: true,
    },
  ]).returning();

  await db.insert(tourPackages).values([
    {
      name: "Cultural Triangle Explorer",
      description: "A 5-day journey through the heart of Sri Lanka's cultural heritage.",
      price: "450.00",
      duration: "5 Days",
      imageUrl: "/images/sigiriya.jpg",
      destinationId: dests[0].id,
    },
    {
      name: "Hill Country Retreat",
      description: "Experience the misty mountains and lush tea estates of Ella and Kandy.",
      price: "350.00",
      duration: "4 Days",
      imageUrl: "/images/ella.jpg",
      destinationId: dests[1].id,
    },
    {
      name: "Southern Coastal Escape",
      description: "Relax on the golden beaches of Mirissa and explore the historic Galle Fort.",
      price: "400.00",
      duration: "5 Days",
      imageUrl: "/images/mirissa.jpg",
      destinationId: dests[4].id,
    },
  ]);

  console.log("Seeding finished.");
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
