import { Metadata } from 'next';
import BookingClient from './BookingClient';

export const metadata: Metadata = {
  title: "Book Your Trip | LankaVoyage",
  description: "Plan and book your perfect Sri Lankan holiday. Choose your dates, pick a tour package, and get ready for an unforgettable adventure.",
};

export default function BookingPage() {
  return <BookingClient />;
}
