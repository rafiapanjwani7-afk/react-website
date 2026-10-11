import { createSlice } from '@reduxjs/toolkit';
import { products } from '../../data/products';

const initialState = {
  items: products,
  filteredItems: products,
  searchQuery: '',
  categoryFilter: 'All',
  sortOption: 'newest',
  status: 'succeeded',
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setCategoryFilter: (state, action) => {
      state.categoryFilter = action.payload;
    },
    setSortOption: (state, action) => {
      state.sortOption = action.payload;
    },
    applyFilters: (state) => {
      let result = [...state.items];

      // 1. Category Filter
      if (state.categoryFilter && state.categoryFilter !== 'All') {
        result = result.filter(
          (item) => item.category.toLowerCase() === state.categoryFilter.toLowerCase()
        );
      }

      // 2. Search Query Filter
      if (state.searchQuery && state.searchQuery.trim() !== '') {
        const query = state.searchQuery.toLowerCase().trim();
        result = result.filter(
          (item) =>
            item.title.toLowerCase().includes(query) ||
            item.description?.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
      }

      // 3. Sorting Options
      if (state.sortOption === 'price-low') {
        result.sort((a, b) => a.price - b.price);
      } else if (state.sortOption === 'price-high') {
        result.sort((a, b) => b.price - a.price);
      } else if (state.sortOption === 'newest') {
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      }

      state.filteredItems = result;
    },
  },
});

export const {
  setSearchQuery,
  setCategoryFilter,
  setSortOption,
  applyFilters,
} = productsSlice.actions;

export default productsSlice.reducer;