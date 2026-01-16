import { Suspense, lazy } from 'react';
import { Provider } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import store from '@react/store';

const PortfolioList = lazy(() => import('@react/routes/PortfolioList.Page'));
const PortfolioDetail = lazy(() => import('@react/routes/PortfolioDetail.Page'));

const App = () => {
  return (
    <Provider store={store}>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/portfolio" element={<PortfolioList />} />
          <Route path="/portfolio/detail/:portfolioId" element={<PortfolioDetail />} />
        </Routes>
      </Suspense>
    </Provider>
  );
};

export default App;
