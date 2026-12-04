import { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: "About Us | Our Story and Mission",
  description: "Learn about LankaVoyage, our passion for Sri Lanka, and our commitment to providing authentic travel experiences since 2014.",
};

export default function AboutPage() {
  return <AboutClient />;
}
