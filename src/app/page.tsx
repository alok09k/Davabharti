import AboutUs from '@/components/shared/page-components/about-us/AboutUs';
import ConsultationCards from '@/components/shared/page-components/ConsultationCards';
import DownloadAppSection from '@/components/shared/page-components/DownloadAppSection';
import FeatureCards from '@/components/shared/card/FeatureCards';
import FeatureSection from '@/components/shared/page-components/FeatureSection';
import HeroSection from '@/app/home/components/Hero/HeroSection';
import Section from '@/app/home/components/Section';
import ReferSection from '@/components/shared/page-components/ReferSection';
import WhyChooseUs from '@/components/shared/page-components/why-choose-us/WhyChooseus';
import Membership from '@/components/shared/page-components/Membership';
import BlogSection from '@/components/shared/page-components/BlogSection';

import { fetchSectionsApi } from '@/features/sections/sectionsApi';
import { mapMedicinesToProducts } from '@/features/sections/mapper';
import type { SectionsApiResponse } from '@/features/sections/types';
import CategorySection from '@/components/shared/page-components/Category/CategorySection';
import SectionTemp from './home/components/SectionTemp';

export const metadata = {
  title: 'Davbharti',
  description:
    'Order medicines, healthcare products, and book consultations. Fast delivery and verified sellers.',
};

// const medicines1 = [
//   {
//     id: '821ab0c6-7378-4617-af90-84c645332a4d',
//     images: './medicines/evion-l-5000.webp',
//     mrp: 200,
//     packaging_size: '200ml In One Pack',
//     product_name: 'Patanjali Shishu Care Body Wash Gel',
//     sale_price: 190,
//     sequence: 1,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: '9c2b78f1-65f0-4d31-a87f-9ab54e7a12f3',
//     images: '/healthkart.webp',
//     mrp: 150,
//     packaging_size: '100ml Tube',
//     product_name: 'Patanjali Aloe Vera Gel',
//     sale_price: 135,
//     sequence: 2,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: '47e0ac8a-81b7-4fc7-b251-9c73d2b6f41c',
//     images: [],
//     mrp: 250,
//     packaging_size: '250ml Bottle',
//     product_name: 'Patanjali Neem Face Wash',
//     sale_price: 225,
//     sequence: 3,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: '6a9de9b0-2df4-4567-a5b4-3e4d98df210d',
//     images: [],
//     mrp: 300,
//     packaging_size: '300ml Bottle',
//     product_name: 'Patanjali Honey Body Wash',
//     sale_price: 280,
//     sequence: 4,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: '12f5e1c8-0f6e-4db3-bdd8-67ad45e3d9b2',
//     images: [],
//     mrp: 180,
//     packaging_size: '150ml Tube',
//     product_name: 'Patanjali Lemon Face Wash',
//     sale_price: 165,
//     sequence: 5,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: 'c0b1a2d6-2f79-4b3c-8a29-70a33d8947b9',
//     images: [],
//     mrp: 220,
//     packaging_size: '200ml Bottle',
//     product_name: 'Patanjali Herbal Shampoo',
//     sale_price: 200,
//     sequence: 6,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: 'e5f02c93-9f89-4d6a-8cf3-b28ab474ccf0',
//     images: [],
//     mrp: 120,
//     packaging_size: '100ml Tube',
//     product_name: 'Patanjali Rose Face Gel',
//     sale_price: 110,
//     sequence: 7,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: 'd38a93d5-7c94-4718-b187-d89b58f24f44',
//     images: [],
//     mrp: 280,
//     packaging_size: '250ml Pack',
//     product_name: 'Patanjali Tulsi Body Wash',
//     sale_price: 260,
//     sequence: 8,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: 'b715ac29-51db-4829-9c78-2c9e9f9a1f2d',
//     images: [],
//     mrp: 210,
//     packaging_size: '200ml Bottle',
//     product_name: 'Patanjali Amla Hair Gel',
//     sale_price: 195,
//     sequence: 9,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
//   {
//     id: 'f6e8b9d3-cc97-45b0-9a2a-f6c67a8f28e1',
//     images: [],
//     mrp: 160,
//     packaging_size: '150ml Tube',
//     product_name: 'Patanjali Kesar Face Gel',
//     sale_price: 150,
//     sequence: 10,
//     status: 'Enable',
//     type_of_medicine: 'Gel',
//   },
// ];

// export default async function Home() {
// // Server-side fetch sections for SSR (SEO and initial HTML)
// let sectionsData: SectionsApiResponse | null = null;
// try {
// const res = await fetchSectionsApi({ limit: 10, offset: 1 });
// sectionsData = res;
// } catch (err) {
// // swallow: we still render the rest of the page even if sections fail
// sectionsData = null;
// }

// const sections = sectionsData?.data?.sections ?? [];
// return (
// <main>
// <HeroSection />
// <FeatureSection />
// <Membership />
// <FeatureCards />
// <ConsultationCards />
// <CategorySection/>

// {/* Render dynamic sections from API */}
// {sections.map((section) => (
// <Section
// key={section.id}
// title={section.name}
// products={mapMedicinesToProducts(section.medicines)}
// seeAllFilter={section.see_all_filter ?? section.id}
// />
// ))}

// <Section
// key={"abcd111"}
// title={"Test"}
// products={mapMedicinesToProducts(medicines1)}

// />

// <AboutUs />
// <WhyChooseUs />
// <ReferSection />
// <BlogSection />
// <DownloadAppSection />
// </main>
// );
// }

export default async function Home() {
  // Server-side fetch sections for SSR (SEO and initial HTML)
  let sectionsData: SectionsApiResponse | null = null;
  try {
    const res = await fetchSectionsApi({ limit: 10, offset: 1 });
    sectionsData = res;
  } catch (err) {
    // swallow: we still render the rest of the page even if sections fail
    sectionsData = null;
  }

  // ✅ Extract and process sections
  const sections = (sectionsData?.data?.sections ?? [])
    // ✅ Filter hidden/empty
    .filter(
      (section) =>
        !section.is_hidden && Array.isArray(section.medicines) && section.medicines.length > 0
    )
    // ✅ Strong numeric sort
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
  return (
    <main>
      <HeroSection />
      <CategorySection />
      <FeatureSection />
      <Membership />
      <FeatureCards />
      <ConsultationCards />

      {/* ✅ Render sorted, filtered dynamic sections */}
      {sections.map((section) => (
        <Section
          key={section.id}
          title={section.name}
          products={mapMedicinesToProducts(section.medicines)}
          seeAllFilter={section.see_all_filter ?? section.id}
        />
      ))}

      {/* temp section */}
      {sections.map((section) => (
        <SectionTemp
          key={section.id}
          title={section.name}
          products={mapMedicinesToProducts(section.medicines)}
          seeAllFilter={section.see_all_filter ?? section.id}
        />
      ))}

      {/* <Section key={'abcd111'} title={'Test'} products={mapMedicinesToProducts(medicines1)} /> */}

      <AboutUs />
      <WhyChooseUs />
      <ReferSection />
      <BlogSection />
      <DownloadAppSection />
    </main>
  );
}
