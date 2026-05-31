import { AllServicesSection } from "@/components/home/AllServicesSection";
import { BookingCTABanner } from "@/components/home/BookingCTABanner";
import { ContactPreview } from "@/components/home/ContactPreview";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { HeroSection } from "@/components/home/HeroSection";
import { HeroServicesSection } from "@/components/home/HeroServicesSection";
import { TestimonialsTeaser } from "@/components/home/TestimonialsTeaser";
import { TrustBar } from "@/components/home/TrustBar";

export function HomePage() {
  return (
    <main data-ocid="home.page" className="min-h-screen">
      <HeroSection />
      <TrustBar />
      <HeroServicesSection />
      <AllServicesSection />
      <GalleryTeaser />
      <TestimonialsTeaser />
      <BookingCTABanner />
      <ContactPreview />
    </main>
  );
}
