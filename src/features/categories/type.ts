export interface Category {
  id: string;
  name: string;
  is_active: boolean;
  imageUrl: string; // Changed from image_url to match API
  sub_category_count: number;
  subcategories: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
}

export interface CategoriesListResponse {
  categories: Category[];
  total_count: number;
}
