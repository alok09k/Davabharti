// import type { SectionMedicine } from './types';


// UI Product type used by ProductCard (adapt if your Product type lives elsewhere)
// export interface Product {
// id: string;
// name: string;
// price: number;
//  discount?: number;
// description?: string; // optional now
// image: string;
// }

// const PLACEHOLDER_IMAGE = '/placeholder.jpg'; // make sure file exists in public/


// export const mapMedicineToProduct = (m: SectionMedicine): Product => ({
// id: m.id,
// name: m.product_name,
// price: typeof m.sale_price === 'number' ? m.sale_price : (m.mrp ?? 0),
// description: m.type_of_medicine ?? m.packaging_size ?? 'Health product',
// image: PLACEHOLDER_IMAGE,
// });

// export const mapSectionMedicinesToProducts = (sections: Section[]): Product[] => {
//   return sections.flatMap((section) =>
//     section.medicines.map((m) => ({
//       id: m.id,
//       name: m.product_name,
//       price: m.sale_price ?? m.mrp ?? 0,
//       discount: m.mrp && m.sale_price ? Math.round(((m.mrp - m.sale_price) / m.mrp) * 100) : undefined,
//       description: m.packaging_size ?? '', // <-- ensure string
//       image: '/placeholder.png', // placeholder image
//     }))
//   );
// };

// export const mapMedicinesToProducts = (medicines: SectionMedicine[]) =>
// medicines.map(mapMedicineToProduct);

import type { SectionMedicine, Section } from './types';

// UI Product type used by ProductCard
export interface Product {
  id: string;
  name: string;
  price: number;
  discount?: number;
  description: string; // required for ProductCard
  images: string;
}

const PLACEHOLDER_IMAGE = '/placeholder.jpg'; // make sure file exists in public/

// Maps a single medicine to ProductCard's Product type
export const mapMedicineToProduct = (m: SectionMedicine): Product => ({
  id: m.id,
  name: m.product_name,
  price: m.sale_price ?? m.mrp ?? 0,
  discount:
    m.mrp && m.sale_price
      ? Math.round(((m.mrp - m.sale_price) / m.mrp) * 100)
      : undefined,
  description: m.packaging_size ?? 'Health product', // always string
  images: PLACEHOLDER_IMAGE,
});

// Maps an array of medicines
export const mapMedicinesToProducts = (medicines: SectionMedicine[]): Product[] =>
  medicines.map(mapMedicineToProduct);

// Maps all sections -> flattened array of Products
export const mapSectionMedicinesToProducts = (sections: Section[]): Product[] =>
  sections.flatMap((section) =>
    section.medicines.map(mapMedicineToProduct)
  );
