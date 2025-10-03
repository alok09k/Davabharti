import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchMedicinesApi, fetchMedicineByIdApi, FetchMedicinesParams } from './medicinesApi';
import type { MedicinesListResponse, Medicine } from './types';

// Fetch list of medicines
export const fetchMedicines = createAsyncThunk<
  MedicinesListResponse,
  FetchMedicinesParams,
  { rejectValue: string }
>('medicines/fetchMedicines', async (params, thunkAPI) => {
  try {
    const resp = await fetchMedicinesApi(params);
    console.log('hello', resp);
    return resp;
  } catch (err: any) {
    // normalize error shape
    const message = err?.response?.data?.message ?? err?.message ?? 'Failed to fetch medicines';
    return thunkAPI.rejectWithValue(message);
  }
});

// Fetch detail by id
export const fetchMedicineById = createAsyncThunk<
  Medicine,
  string,
  { rejectValue: string }
>('medicines/fetchMedicineById', async (id, thunkAPI) => {
  try {
    const resp = await fetchMedicineByIdApi(id);
    return resp;
  } catch (err: any) {
    const message = err?.response?.data?.message ?? err?.message ?? 'Failed to fetch medicine';
    return thunkAPI.rejectWithValue(message);
  }
});
