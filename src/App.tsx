import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import Chatbot from "./components/Chatbot";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>();

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedServiceId(undefined);
  };

  return (
    <main className="relative min-h-screen bg-brand-editorial-bg text-brand-editorial-ink selection:bg-brand-editorial-accent selection:text-white">
      {/* Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Hero Section */}
      <Hero onOpenBooking={() => handleOpenBooking()} />

      {/* About The Studio */}
      <About />

      {/* Signature Services */}
      <Services onOpenBooking={handleOpenBooking} />

      {/* Transparent Pricing Guide */}
      <Pricing onOpenBooking={handleOpenBooking} />

      {/* Curated Portfolio Gallery */}
      <Gallery onOpenBooking={() => handleOpenBooking()} />

      {/* Client Testimonials */}
      <Testimonials />

      {/* Connect & Contact Section */}
      <Contact onOpenBooking={() => handleOpenBooking()} />

      {/* Atelier Footer */}
      <Footer />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialServiceId={selectedServiceId}
      />

      {/* 24/7 AI Concierge Chatbot */}
      <Chatbot onOpenBooking={handleOpenBooking} />
    </main>
  );
}
