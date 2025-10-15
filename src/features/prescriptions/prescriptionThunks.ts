// features/prescription/prescriptionThunks.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { uploadPrescriptionApi } from './prescriptionApi';
import type { Prescription } from './types';

// ✅ Upload prescription
export const uploadPrescription = createAsyncThunk<Prescription, File, { rejectValue: string }>(
  'prescription/upload',
  async (file, { rejectWithValue }) => {
    try {
      const { prescription } = await uploadPrescriptionApi(file);
      return prescription;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to upload prescription');
    }
  }
);
