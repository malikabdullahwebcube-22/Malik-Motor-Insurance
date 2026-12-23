import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import PricingSection from '../components/PricingSection';
import OwnersSection from '../components/OwnersSection';
import CredentialsSection from '../components/CredentialsSection';
import ReviewsSection from '../components/ReviewsSection';
import ProcessSection from '../components/ProcessSection';
import InquiryForm from '../components/InquiryForm';
import LocationSection from '../components/LocationSection';
import ContactFooter from '../components/ContactFooter';
import WhatsAppFloat from '../components/WhatsAppFloat';

export default function Home() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection onSelectService={setSelectedService} />
        <PricingSection />
        <OwnersSection />
        <CredentialsSection />
        <ReviewsSection />
        <ProcessSection />
        <InquiryForm preselectedService={selectedService} />
        <LocationSection />
      </main>
      <ContactFooter />
      <WhatsAppFloat />
    </div>
  );
}
