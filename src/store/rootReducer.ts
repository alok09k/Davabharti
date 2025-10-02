import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from '@/features/exampleSlice';
import medicinesReducer from '@/features/medicines/medicinesSlice';
import sectionsReducer from "@/features/sections/sectionsSlice"
// import other reducers here

export const rootReducer = combineReducers({
  example: exampleReducer,
  medicines:medicinesReducer,
  sections:sectionsReducer,
  // add other slices
});

export type RootState = ReturnType<typeof rootReducer>;
