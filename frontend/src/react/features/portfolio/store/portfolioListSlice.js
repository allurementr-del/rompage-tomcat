import { createSlice } from '@reduxjs/toolkit';

const portfolioListStore = createSlice({
  name: 'portfolioListStore',
  initialState: {
    totalPosts: [],
    currentPosts: [],
    postsPerPage: 6,
    sortOrder: 'DESC',
  },
  reducers: {
    setTotalPosts(state, action) {
      console.log('setTotalPosts action.payload >>>>', action.payload);
      state.totalPosts = action.payload;
    },
    setCurrentPosts(state, action) {
      const currentPage = action.payload;
      const indexOfLast = currentPage * state.postsPerPage;
      const indexOfFirst = indexOfLast - state.postsPerPage;
      console.log('state.totalPosts >>>>>', state.totalPosts);
      state.currentPosts = state.totalPosts?.slice(indexOfFirst, indexOfLast);
    },
    setMorePosts(state, action) {
      const currentPage = action.payload;
      const indexOfLast = currentPage * state.postsPerPage;
      state.currentPosts = state.totalPosts.slice(0, indexOfLast);
    },
    setSort(state, action) {
      state.totalPosts = [...state.totalPosts].reverse();
      state.sortOrder = action.payload;
    },
  },
});

export const { setTotalPosts, setCurrentPosts, setSort, setMorePosts } =
  portfolioListStore.actions;

export default portfolioListStore;
