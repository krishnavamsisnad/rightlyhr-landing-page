import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustedCompaniesSection from "@/components/TrustedCompaniesSection";
import ReasonsSection from "@/components/ReasonsSection";
import PlatformRolesSection from "@/components/PlatformRolesSection";
import ClientsTestimonialsSection from "@/components/ClientsTestimonialsSection";
import PricingCalculatorSection from "@/components/PricingCalculatorSection";
import FaqSection from "@/components/FaqSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-white">
      <Navbar />
      <main className="flex-grow-1">
        <HeroSection />
        <TrustedCompaniesSection />
        <ReasonsSection />
        <PlatformRolesSection />
           <PricingCalculatorSection />
        <ClientsTestimonialsSection />
     
        <FaqSection />
      </main>
      <FooterSection />
    </div>
  );
}
