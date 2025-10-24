export interface SectionMedicine {
  id: string;
  product_name: string;
  type_of_medicine?: string;
  status?: string;
  packaging_size?: string | null;
  mrp?: number;
  sale_price?: number;
  images?: [];
}

export interface Section {
  id: string;
  imageUrl?:string
  name: string;
  see_all_filter: string | null;
  is_hidden: boolean;
  sequence: number | null;
  medicines: SectionMedicine[];
}

export interface SectionsResponseData {
  total_count: number;
  sections: Section[];
}

export interface SectionsApiResponse {
  data: SectionsResponseData;
  status: string;
  message?: string;
  errors?: any;
}
