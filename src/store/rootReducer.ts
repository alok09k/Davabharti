import { combineReducers } from '@reduxjs/toolkit';
import medicinesReducer from '@/features/medicines/medicinesSlice';
import sectionsReducer from "@/features/sections/sectionsSlice"
import CategoriesReducer from "@/features/categories/categoriesSlice"
import authReducer from "@/features/auth/authSlice"
// import userProfileReducer from "@/features/user-profile/UserProfileSlice"
// import other reducers here

export const rootReducer = combineReducers({
 
  medicines:medicinesReducer,
  sections:sectionsReducer,
  categories:CategoriesReducer,
  auth:authReducer,
  // userProfile:userProfileReducer,
  
  // add other slices
});

export type RootState = ReturnType<typeof rootReducer>;
