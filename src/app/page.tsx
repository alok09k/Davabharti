import AboutUs from "@/components/AboutUs";
import BlogSection from "@/components/shared/BlogSection";
import ConsultationCards from "@/components/shared/ConsultationCards";
import DownloadAppSection from "@/components/shared/DownloadAppSection";
import FeatureCards from "@/components/shared/FeatureCards";
import FeatureSection from "@/components/shared/FeatureSection";
import HeroSection from "@/components/shared/HeroSection";
import ProductCard from "@/components/shared/ProductCard";
import ProductCard_2 from "@/components/shared/ProductCard_2";
import ReferSection from "@/components/shared/ReferSection";
import WhyChooseUs from "@/components/WhyChooseus";


export default function Home() {
  return (
    <main>  
     <HeroSection />
     <FeatureSection/>
     <FeatureCards/>
     <ConsultationCards/>
     <ProductCard/>
     <AboutUs/>
     <WhyChooseUs/>
     <ReferSection/>
     <BlogSection/>
     <DownloadAppSection/>
    </main>
    
  );
}
