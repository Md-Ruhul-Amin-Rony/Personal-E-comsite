import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Product, ProductFilter, PagedResult } from '@/types';
import productApi from '@/services/productService';

interface ProductState {
  products: PagedResult<Product> | null;
  featuredProducts: Product[];
  bestSellers: Product[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: null,
  featuredProducts: [],
  bestSellers: [],
  currentProduct: null,
  loading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (filter: ProductFilter, { rejectWithValue }) => {
    try {
      return await productApi.getProducts(filter);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch products');
    }
  }
);

export const fetchProductBySlug = createAsyncThunk(
  'products/fetchProductBySlug',
  async (slug: string, { rejectWithValue }) => {
    try {
      return await productApi.getProductBySlug(slug);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch product');
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk(
  'products/fetchFeaturedProducts',
  async (count: number = 10, { rejectWithValue }) => {
    try {
      return await productApi.getFeaturedProducts(count);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch featured products');
    }
  }
);

export const fetchBestSellers = createAsyncThunk(
  'products/fetchBestSellers',
  async (count: number = 10, { rejectWithValue }) => {
    try {
      return await productApi.getBestSellers(count);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch best sellers');
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProductError: (state) => {
      state.error = null;
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch products
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action: PayloadAction<PagedResult<Product>>) => {
      state.loading = false;
      state.products = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch product by slug
    builder.addCase(fetchProductBySlug.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProductBySlug.fulfilled, (state, action: PayloadAction<Product>) => {
      state.loading = false;
      state.currentProduct = action.payload;
    });
    builder.addCase(fetchProductBySlug.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch featured products
    builder.addCase(fetchFeaturedProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
      state.featuredProducts = action.payload;
    });

    // Fetch best sellers
    builder.addCase(fetchBestSellers.fulfilled, (state, action: PayloadAction<Product[]>) => {
      state.bestSellers = action.payload;
    });
  },
});

export const { clearProductError, clearCurrentProduct } = productSlice.actions;
export default productSlice.reducer;
