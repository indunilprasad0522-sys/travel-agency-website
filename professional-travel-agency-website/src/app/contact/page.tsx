import { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: "Contact Us | Get in Touch with LankaVoyage",
  description: "Have questions? Contact LankaVoyage for travel advice, custom tour planning, or booking support in Sri Lanka.",
};

export default function ContactPage() {
  return <ContactClient />;
}
