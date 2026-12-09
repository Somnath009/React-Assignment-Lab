import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from '@reduxjs/toolkit';
import { FALLBACK_STORE_PRODUCTS } from '../data/fallbackProducts';

export const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id
});

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        return rejectWithValue(`Fake Store API responded with HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        return rejectWithValue('Unexpected response format from Fake Store API.');
      }
      return data;
    } catch (err) {
      return rejectWithValue(err?.message || 'Network error while fetching Fake Store API.');
    }
  }
);

const PREFS_STORAGE_KEY = 'a12_store_preferences_v1';

function loadPreferences() {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        selectedCategory: parsed.selectedCategory || 'all',
        sortBy: parsed.sortBy || 'featured'
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { selectedCategory: 'all', sortBy: 'featured' };
}

const savedPrefs = loadPreferences();

const initialState = productsAdapter.getInitialState({
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  source: 'api', // 'api' | 'fallback'
  searchQuery: '',
  selectedCategory: savedPrefs.selectedCategory,
  sortBy: savedPrefs.sortBy,
  minRating: 0
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    setMinRating(state, action) {
      state.minRating = Number(action.payload) || 0;
    },
    resetFilters(state) {
      state.searchQuery = '';
      state.selectedCategory = 'all';
      state.sortBy = 'featured';
      state.minRating = 0;
    },
    loadFallbackCatalog(state) {
      productsAdapter.setAll(state, FALLBACK_STORE_PRODUCTS);
      state.status = 'succeeded';
      state.error = null;
      state.source = 'fallback';
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        productsAdapter.setAll(state, action.payload);
        state.status = 'succeeded';
        state.error = null;
        state.source = 'api';
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error?.message || 'Failed to load products.';
      });
  }
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setMinRating,
  resetFilters,
  loadFallbackCatalog
} = productsSlice.actions;

export default productsSlice.reducer;

// EntityAdapter base selectors
export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectTotal: selectTotalProductCount
} = productsAdapter.getSelectors((state) => state.products);

export const selectProductsMeta = (state) => ({
  status: state.products.status,
  error: state.products.error,
  source: state.products.source,
  searchQuery: state.products.searchQuery,
  selectedCategory: state.products.selectedCategory,
  sortBy: state.products.sortBy,
  minRating: state.products.minRating
});

// Memoized selectors
export const selectProductCategories = createSelector([selectAllProducts], (products) => {
  const categories = new Set(products.map((p) => p.category).filter(Boolean));
  return ['all', ...Array.from(categories)];
});

export const selectFilteredSortedProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.searchQuery,
    (state) => state.products.selectedCategory,
    (state) => state.products.sortBy,
    (state) => state.products.minRating
  ],
  (products, searchQuery, selectedCategory, sortBy, minRating) => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      const rate = product.rating?.rate ?? 0;
      if (minRating > 0 && rate < minRating) return false;
      if (q) {
        const hay = `${product.title} ${product.category} ${product.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating-desc') sorted.sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0));
    else if (sortBy === 'title-asc') sorted.sort((a, b) => a.title.localeCompare(b.title));

    return sorted;
  }
);
