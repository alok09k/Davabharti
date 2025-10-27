export interface Category {
  id: string;
  name: string;
  is_active: boolean;
  imageUrl: string;
  sub_category_count: number;
  subcategories: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
}

export interface ApiResponse<T> {
  data: T;
  status: string;
  message: string;
  errors: any;
}

export interface CategoriesListResponse {
  categories: Category[];
  total_count: number;
}

// Update the API service to use correct types
export interface CategoriesApiResponse {
  data: CategoriesListResponse;
  status: string;
  message: string;
  errors: any;
}
