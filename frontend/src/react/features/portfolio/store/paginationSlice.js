import { createSlice } from '@reduxjs/toolkit';

const paginationStore = createSlice({
  name: 'paginationStore',
  initialState: {
    currentPage: 1,
  },
  reducers: {
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
  },
});

export const { setCurrentPage } = paginationStore.actions;

export default paginationStore;
