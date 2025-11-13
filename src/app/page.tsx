// import AboutUs from '@/components/shared/page-components/about-us/AboutUs';
// import ConsultationCards from '@/components/shared/page-components/ConsultationCards';
// import DownloadAppSection from '@/components/shared/page-components/DownloadAppSection';
// import FeatureCards from '@/components/shared/card/FeatureCards';
// import FeatureSection from '@/components/shared/page-components/FeatureSection';
// import HeroSection from '@/app/home/components/Hero/HeroSection';
// import Section from '@/app/home/components/Section';
// import ReferSection from '@/components/shared/page-components/ReferSection';
// import WhyChooseUs from '@/components/shared/page-components/why-choose-us/WhyChooseus';
// import Membership from '@/components/shared/page-components/Membership';
// import BlogSection from '@/components/shared/page-components/BlogSection';

// import { fetchSectionsApi } from '@/features/sections/sectionsApi';
// import { mapMedicinesToProducts } from '@/features/sections/mapper';
// import type { SectionsApiResponse } from '@/features/sections/types';
// import CategorySection from '@/components/shared/page-components/Category/CategorySection';
// import SectionTemp from './home/components/SectionTemp';

// export const metadata = {
//   title: 'Davbharti',
//   description:
//     'Order medicines, healthcare products, and book consultations. Fast delivery and verified sellers.',
// };

// export default async function Home() {
//   // Server-side fetch sections for SSR (SEO and initial HTML)
//   let sectionsData: SectionsApiResponse | null = null;
//   try {
//     const res = await fetchSectionsApi({ limit: 10, offset: 1 });
//     sectionsData = res;
//   } catch (err) {
//     // swallow: we still render the rest of the page even if sections fail
//     sectionsData = null;
//   }

//   // ✅ Extract and process sections
//   const sections = (sectionsData?.data?.sections ?? [])
//     // ✅ Filter hidden/empty
//     .filter(
//       (section) =>
//         !section.is_hidden && Array.isArray(section.medicines) && section.medicines.length > 0
//     )
//     // ✅ Strong numeric sort
//     .sort((a, b) => {
//       const seqA =
//         typeof a.sequence === 'number'
//           ? a.sequence
//           : parseInt(a.sequence as any) || Number.MAX_SAFE_INTEGER;
//       const seqB =
//         typeof b.sequence === 'number'
//           ? b.sequence
//           : parseInt(b.sequence as any) || Number.MAX_SAFE_INTEGER;
//       return seqA - seqB;
//     });
//   return (
//     <main>
//       <HeroSection />
//       <CategorySection />
//       <FeatureSection />
//       <Membership />
//       <FeatureCards />
//       <ConsultationCards />

//       {/* ✅ Render sorted, filtered dynamic sections */}
//       {sections.map((section) => (
//         <Section
//           key={section.id}
//           title={section.name}
//           products={mapMedicinesToProducts(section.medicines)}
//           seeAllFilter={section.see_all_filter ?? section.id}
//         />
//       ))}

//       {/* temp section */}
//       {sections.map((section) => (
//         <SectionTemp
//           key={section.id}
//           title={section.name}
//           products={mapMedicinesToProducts(section.medicines)}
//           seeAllFilter={section.see_all_filter ?? section.id}
//         />
//       ))}

//       {/* <Section key={'abcd111'} title={'Test'} products={mapMedicinesToProducts(medicines1)} /> */}

//       <AboutUs />
//       <WhyChooseUs />
//       <ReferSection />
//       <BlogSection />
//       <DownloadAppSection />
//     </main>
//   );
// }




// import dynamic from 'next/dynamic';
// import React from 'react';

// // ✅ Keep these two static imports
// import AboutUs from '@/components/shared/page-components/about-us/AboutUs';
// import ConsultationCards from '@/components/shared/page-components/ConsultationCards';

// // ✅ Dynamic imports (lazy-loaded only when needed)
// const DownloadAppSection = dynamic(() => import('@/components/shared/page-components/DownloadAppSection'));
// const FeatureCards = dynamic(() => import('@/components/shared/card/FeatureCards'));
// const FeatureSection = dynamic(() => import('@/components/shared/page-components/FeatureSection'));
// const HeroSection = dynamic(() => import('@/app/home/components/Hero/HeroSection'));
// const Section = dynamic(() => import('@/app/home/components/Section'));
// const ReferSection = dynamic(() => import('@/components/shared/page-components/ReferSection'));
// const WhyChooseUs = dynamic(() => import('@/components/shared/page-components/why-choose-us/WhyChooseus'));
// const Membership = dynamic(() => import('@/components/shared/page-components/Membership'));
// const BlogSection = dynamic(() => import('@/components/shared/page-components/BlogSection'));
// const CategorySection = dynamic(() => import('@/components/shared/page-components/Category/CategorySection'));
// const SectionTemp = dynamic(() => import('@/app/home/components/SectionTemp'));

// // ✅ Server-side functions and types
// import { fetchSectionsApi } from '@/features/sections/sectionsApi';
// import { mapMedicinesToProducts } from '@/features/sections/mapper';
// import type { SectionsApiResponse } from '@/features/sections/types';

// export const metadata = {
//   title: 'Davbharti',
//   description:
//     'Order medicines, healthcare products, and book consultations. Fast delivery and verified sellers.',
// };

// export default async function Home() {
//   // Server-side fetch sections for SSR
//   let sectionsData: SectionsApiResponse | null = null;
//   try {
//     const res = await fetchSectionsApi({ limit: 10, offset: 1 });
//     sectionsData = res;
//   } catch (err) {
//     // Swallow: continue rendering even if fetch fails
//     sectionsData = null;
//   }

//   // ✅ Extract and process sections
//   const sections = (sectionsData?.data?.sections ?? [])
//     .filter(
//       (section) =>
//         !section.is_hidden && Array.isArray(section.medicines) && section.medicines.length > 0
//     )
//     .sort((a, b) => {
//       const seqA =
//         typeof a.sequence === 'number'
//           ? a.sequence
//           : parseInt(a.sequence as any) || Number.MAX_SAFE_INTEGER;
//       const seqB =
//         typeof b.sequence === 'number'
//           ? b.sequence
//           : parseInt(b.sequence as any) || Number.MAX_SAFE_INTEGER;
//       return seqA - seqB;
//     });

//   return (
//     <main>
//       <HeroSection />
//       <CategorySection />
//       <FeatureSection />
//       <Membership />
//       <FeatureCards />
//       <ConsultationCards />

//       {/* ✅ Dynamic sections */}
//       {sections.map((section) => (
//         <Section
//           key={section.id}
//           title={section.name}
//           products={mapMedicinesToProducts(section.medicines)}
//           seeAllFilter={section.see_all_filter ?? section.id}
//         />
//       ))}

//       {/* Temp sections */}
//       {sections.map((section) => (
//         <SectionTemp
//           key={`temp-${section.id}`}
//           title={section.name}
//           products={mapMedicinesToProducts(section.medicines)}
//           seeAllFilter={section.see_all_filter ?? section.id}
//         />
//       ))}

//       {/* <AboutUs /> */}
//       <WhyChooseUs />
//       <ReferSection />
//       <BlogSection />
//       <DownloadAppSection />
//     </main>
//   );
// }

export const dynamic = 'force-dynamic';

import nextdynamic from 'next/dynamic';
import React from 'react';

// ✅ Keep these two static imports
import AboutUs from '@/components/shared/page-components/about-us/AboutUs';
import ConsultationCards from '@/components/shared/page-components/ConsultationCards';

// ✅ Dynamic imports (lazy-loaded only when needed)
const DownloadAppSection = nextdynamic(() => import('@/components/shared/page-components/DownloadAppSection'));
const FeatureCards = nextdynamic(() => import('@/components/shared/card/FeatureCards'));
const FeatureSection = nextdynamic(() => import('@/components/shared/page-components/FeatureSection'));
const HeroSection = nextdynamic(() => import('@/app/home/components/Hero/HeroSection'));
const Section = nextdynamic(() => import('@/app/home/components/Section'));
const ReferSection = nextdynamic(() => import('@/components/shared/page-components/ReferSection'));
const WhyChooseUs = nextdynamic(() => import('@/components/shared/page-components/why-choose-us/WhyChooseus'));
const Membership = nextdynamic(() => import('@/components/shared/page-components/Membership'));
const BlogSection = nextdynamic(() => import('@/components/shared/page-components/BlogSection'));
const CategorySection = nextdynamic(() => import('@/components/shared/page-components/Category/CategorySection'));
const SectionTemp = nextdynamic(() => import('@/app/home/components/SectionTemp'));
const AboutDavaBharti = nextdynamic(() => import('@/components/shared/page-components/about-davabharti/AboutDavaBharti'));


// ✅ Server-side functions and types
import { fetchSectionsApi } from '@/features/sections/sectionsApi';
import { mapMedicinesToProducts } from '@/features/sections/mapper';
import type { SectionsApiResponse } from '@/features/sections/types';

export const metadata = {
  title: 'Dava Bharti',
  description:
    'Order medicines, healthcare products, and book consultations. Fast delivery and verified sellers.',
};

export default async function Home() {
  // Server-side fetch sections for SSR
  let sectionsData: SectionsApiResponse | null = null;
  try {
    const res = await fetchSectionsApi({ limit: 15, offset: 0 });
    sectionsData = res;
  } catch (err) {
    // Swallow: continue rendering even if fetch fails
    sectionsData = null;
  }

  // ✅ Extract and process sections
  const sections = (sectionsData?.data?.sections ?? [])
    .filter(
      (section) =>
        !section.is_hidden && Array.isArray(section.medicines) && section.medicines.length > 0
    )
    .sort((a, b) => {
      const seqA =
        typeof a.sequence === 'number'
          ? a.sequence
          : parseInt(a.sequence as any) || Number.MAX_SAFE_INTEGER;
      const seqB =
        typeof b.sequence === 'number'
          ? b.sequence
          : parseInt(b.sequence as any) || Number.MAX_SAFE_INTEGER;
      return seqA - seqB;
    });
  console.log(sections)
  // Define the static sections in the order you want
  const staticSections = [
    <CategorySection key="category" />,
    <FeatureSection key="feature" />,
    // <Membership key="membership" />,
    // <FeatureCards key="feature-cards" />,
    <ConsultationCards key="consultation" />
  ];

  return (
    <main>
      <HeroSection />

      {/* Interleave dynamic sections with static sections */}
      {sections.map((section, index) => (
        <React.Fragment key={section.id}>
          {/* Render dynamic section conditionally */}
          {section.imageUrl ? (
            <SectionTemp
              key={`temp-${section.id}`}
              title={section.name}
              products={mapMedicinesToProducts(section.medicines)}
              seeAllFilter={section.see_all_filter ?? section.id}
            />
          ) : (
            <Section
              title={section.name}
              products={mapMedicinesToProducts(section.medicines)}
              seeAllFilter={section.see_all_filter ?? section.id}
            />
          )}

          {/* Render corresponding static section if it exists */}
          {staticSections[index] && staticSections[index]}
        </React.Fragment>
      ))}
      {/* Render remaining static sections if we have more static sections than dynamic ones */}
      {staticSections.slice(sections.length).map((section, index) => (
        <React.Fragment key={`remaining-${index}`}>
          {section}
        </React.Fragment>
      ))}

      {/* Temp sections
      {sections.map((section) => (
        <SectionTemp
          key={`temp-${section.id}`}
          title={section.name}
          products={mapMedicinesToProducts(section.medicines)}
          seeAllFilter={section.see_all_filter ?? section.id}
        />
      ))} */}

      {/* <AboutUs /> */}
      <WhyChooseUs />
      <AboutDavaBharti />
      {/* <ReferSection />
      <BlogSection /> */}
      <DownloadAppSection />
    </main>
  );
}