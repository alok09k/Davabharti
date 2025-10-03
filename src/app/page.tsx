import AboutUs from '@/components/shared/page-components/about-us/AboutUs';
import ConsultationCards from '@/components/shared/page-components/ConsultationCards';
import DownloadAppSection from '@/components/shared/page-components/DownloadAppSection';
import FeatureCards from '@/components/shared/card/FeatureCards';
import FeatureSection from '@/components/shared/page-components/FeatureSection';
import HeroSection from '@/app/home/components/Hero/HeroSection';
import ProductCard from '@/app/home/components/ProductCard';
import ReferSection from '@/components/shared/page-components/ReferSection';
import WhyChooseUs from '@/components/shared/page-components/why-choose-us/WhyChooseus';
import Membership from '@/components/shared/page-components/Membership';
import BlogSection from '@/components/shared/page-components/BlogSection';


import { fetchSectionsApi } from '@/features/sections/sectionsApi';
import { mapMedicinesToProducts } from '@/features/sections/mapper';
import type { SectionsApiResponse } from '@/features/sections/types';
import CategorySection from '@/components/shared/page-components/Category/CategorySection';


export const metadata = {
title: 'MedShop — Buy Medicines & Health Products Online',
description:
'Order medicines, healthcare products, and book consultations. Fast delivery and verified sellers.',
};


export default async function Home() {
// Server-side fetch sections for SSR (SEO and initial HTML)
let sectionsData: SectionsApiResponse | null = null;
try {
const res = await fetchSectionsApi({ limit: 10, offset: 1 });
sectionsData = res;
console.log("sectiondata",sectionsData)
} catch (err) {
// swallow: we still render the rest of the page even if sections fail
sectionsData = null;
}


const sections = sectionsData?.data?.sections ?? [];


return (
<main>
<HeroSection />
<FeatureSection />
<Membership />
<FeatureCards />
<ConsultationCards />
<CategorySection/>


{/* Render dynamic sections from API */}
{sections.map((section) => (
<ProductCard
key={section.id}
title={section.name}
products={mapMedicinesToProducts(section.medicines)}
seeAllFilter={section.see_all_filter ?? section.id}
/>
))}


<AboutUs />
<WhyChooseUs />
<ReferSection />
<BlogSection />
<DownloadAppSection />
</main>
);
}