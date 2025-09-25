import ConsultationCards from "@/components/shared/ConsultationCards";
import FeatureSection from "@/components/shared/FeatureSection";
import FeatureSectionSecond from "@/components/shared/FeatureSectionSecond";
import HeroSection from "@/components/shared/HeroSection";
import ProductCard from "@/components/shared/ProductCard";


export default function Home() {
  return (
    <main>
     <HeroSection />
     <FeatureSection/>
     <FeatureSectionSecond/>
     <ConsultationCards/>
     <ProductCard/>
    </main>
    
  );
}
