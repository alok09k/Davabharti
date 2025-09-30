import api from '@/lib/axios';
import type { Medicine, MedicinesListResponse } from './types';
import { ENDPOINTS } from '@/constants/endpoints';

export interface FetchMedicinesParams {
  limit?: number;
  offset?: number;
  search_term?: string;
  categoryIds?: string; // comma-separated
  subCategoryIds?: string; // comma-separated
}

/**
 * Fetches medicines. The server response shape may vary while the API is in progress,
 * so we defensively map common shapes to MedicinesListResponse.
 */
export const fetchMedicinesApi = async (
  params: FetchMedicinesParams = {}
): Promise<MedicinesListResponse> => {
  const { data } = await api.get(ENDPOINTS.MEDICINES.LIST, { params });

  // Map backend response to frontend expected shape
  const medicines = data?.data?.medicines ?? [];
  const total = data?.data?.total_count ?? medicines.length;
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;

  return { items: medicines, total, limit, offset };
};


export const fetchMedicineByIdApi = async (id: string): Promise<Medicine> => {
  const { data } = await api.get(ENDPOINTS.MEDICINES.DETAIL(id));
  return data as Medicine;
};
