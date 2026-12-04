import { pgTable, serial, text, timestamp, integer, boolean, date, decimal } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const destinations = pgTable("destinations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  location: text("location").notNull(),
  featured: boolean("featured").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const tourPackages = pgTable("tour_packages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  duration: text("duration").notNull(),
  imageUrl: text("image_url").notNull(),
  destinationId: integer("destination_id").references(() => destinations.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const destinationsRelations = relations(destinations, ({ many }) => ({
  packages: many(tourPackages),
}));

export const tourPackagesRelations = relations(tourPackages, ({ one }) => ({
  destination: one(destinations, {
    fields: [tourPackages.destinationId],
    references: [destinations.id],
  }),
}));

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  packageId: integer("package_id").references(() => tourPackages.id),
  bookingDate: date("booking_date").notNull(),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
