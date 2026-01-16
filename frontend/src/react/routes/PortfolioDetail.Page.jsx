import Index from '@portfolio/components/detail';
import { DetailProvider } from '@portfolio/store/portfolioDetailContext';

const PortfolioDetailPage = () => {
  return (
    <div id="portfolioDetail">
      <DetailProvider>
        <Index />
      </DetailProvider>
    </div>
  );
};

export default PortfolioDetailPage;
