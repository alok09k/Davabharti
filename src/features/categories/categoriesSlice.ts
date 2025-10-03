// categoriesSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import { fetchCategories } from './categoriesThunks';
import { Categories } from './type';

interface CategoriesState {
  items: Categories[];
  loading: boolean;
  error?: string;
}

const initialState: CategoriesState = {
  items: [],
  loading: false,
};

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default categoriesSlice.reducer;
