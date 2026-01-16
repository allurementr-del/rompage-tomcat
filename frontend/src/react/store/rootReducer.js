import { combineReducers } from 'redux';
import paginationStore from '../features/portfolio/store/paginationSlice';
import portfolioListStore from '../features/portfolio/store/portfolioListSlice';
import imageStore from '../features/portfolio/store/imageSlice';

const rootReducer = combineReducers({
  paginationStore: paginationStore.reducer,
  portfolioListStore: portfolioListStore.reducer,
  imageStore: imageStore.reducer,
});

export default rootReducer;
