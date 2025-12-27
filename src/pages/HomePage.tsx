import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { RestaurantsSection } from "@/components/home/RestaurantsSection";
import { OffersSection } from "@/components/home/OffersSection";
import { Footer } from "@/components/home/Footer";

export function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <CategoriesSection />
      <OffersSection />
      <RestaurantsSection />
      <Footer />
    </main>
  );
}
