import { combineReducers } from '@reduxjs/toolkit';
import exampleReducer from '@/features/exampleSlice';
import medicinesReducer from '@/features/medicines/medicinesSlice';
// import other reducers here

export const rootReducer = combineReducers({
  example: exampleReducer,
  medicines:medicinesReducer
  // add other slices
});

export type RootState = ReturnType<typeof rootReducer>;
