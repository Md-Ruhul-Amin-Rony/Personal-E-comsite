import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Cart, AddToCartRequest, UpdateCartItemRequest } from '@/types';
import cartApi from '@/services/cartService';

interface CartState {
  cart: Cart | null;
  loading: boolean;
  error: string | null;
}

const initialState: CartState = {
  cart: null,
  loading: false,
  error: null,
};

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      return await cartApi.getCart();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async (item: AddToCartRequest, { rejectWithValue }) => {
    try {
      return await cartApi.addToCart(item);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add to cart');
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async (update: UpdateCartItemRequest, { rejectWithValue }) => {
    try {
      return await cartApi.updateCartItem(update);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update cart item');
    }
  }
);

export const removeCartItem = createAsyncThunk(
  'cart/removeCartItem',
  async (cartItemId: number, { rejectWithValue, dispatch }) => {
    try {
      await cartApi.removeCartItem(cartItemId);
      dispatch(fetchCart());
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove cart item');
    }
  }
);

export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (_, { rejectWithValue }) => {
    try {
      await cartApi.clearCart();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to clear cart');
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCartError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch cart
    builder.addCase(fetchCart.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCart.fulfilled, (state, action: PayloadAction<Cart>) => {
      state.loading = false;
      state.cart = action.payload;
    });
    builder.addCase(fetchCart.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Add to cart
    builder.addCase(addToCart.fulfilled, (state, action: PayloadAction<Cart>) => {
      state.cart = action.payload;
      state.error = null;
    });
    builder.addCase(addToCart.rejected, (state, action) => {
      state.error = action.payload as string;
    });

    // Update cart item
    builder.addCase(updateCartItem.fulfilled, (state, action: PayloadAction<Cart>) => {
      state.cart = action.payload;
      state.error = null;
    });
    builder.addCase(updateCartItem.rejected, (state, action) => {
      state.error = action.payload as string;
    });

    // Clear cart
    builder.addCase(clearCart.fulfilled, (state) => {
      state.cart = null;
    });
  },
});

export const { clearCartError } = cartSlice.actions;
export default cartSlice.reducer;
