import { createSlice } from '@reduxjs/toolkit';
import { fetchCart, addToCart, deleteCartItem, updateCart } from './cartThunks';
import type { Cart } from './types';

interface CartState {
  carts: Cart[];
  loading: boolean;
  error?: string;
  successMessage?: string;
}

const initialState: CartState = {
  carts: [],
  loading: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCartState: (state) => {
      state.error = undefined;
      state.successMessage = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.carts = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.successMessage = 'Item added to cart';
      })
      .addCase(updateCart.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(updateCart.fulfilled, (state, action) => {
        state.loading = false;
        const updatedCart = action.payload;
        state.carts = state.carts.map((cart) => (cart.id === updatedCart.id ? updatedCart : cart));
        state.successMessage = 'Cart updated successfully';
      })
      .addCase(updateCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to update cart';
      })
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.carts = state.carts.map((cart) => ({
          ...cart,
          items: cart.items.filter((item) => item.id !== action.payload),
        }));
        state.successMessage = 'Item removed from cart';
      });
  },
});

export const { clearCartState } = cartSlice.actions;
export default cartSlice.reducer;
