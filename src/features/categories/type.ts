export interface Categories {
  id: string;
  name: string;
  is_active: true;
  image_url: string;
}

// Response wrapper for the list endpoint. Many APIs return { data, meta } or { items, total }.
// This type aims to be flexible; parse in the API function.
export interface CategoriesListResponse {
  items: Categories[];
  total: number;
}
