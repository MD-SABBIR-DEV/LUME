import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import BestSellersSection from "@/components/home/BestSellersSection";
import SaleSection from "@/components/home/SaleSection";
import FeaturesSection from "@/components/home/FeaturesSection";

export default function HomePage() {
  return (
    <>
      {/* ==================== START: Homepage Sections ==================== */}
      <HeroSection />
      <CategorySection />
      <BestSellersSection />
      <SaleSection />
      <FeaturesSection />
      {/* ==================== END: Homepage Sections ==================== */}
    </>
  );
}