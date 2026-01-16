import { Link } from 'react-router-dom';
import { useDetailContext } from '@portfolio/store/portfolioDetailContext';

const Pagination = () => {
  const { result } = useDetailContext();
  const { portfolioPrevInfo, portfolioNextInfo } = result;
  const scrollToTop = () => window.scrollTo(0, 0);
  return (
    <section className="portfolio-detail-pagination mt-150">
      <div className="portfolio-detail-pagination__wrap">
        <h3 className="portfolio-detail-pagination__title">더 많은 포트폴리오를 확인하세요!</h3>
        <p className="portfolio-detail-pagination__subtext">버튼을 누르시면 페이지가 이동됩니다.</p>
        <div className="portfolio-detail-pagination__button">
          {portfolioPrevInfo && (
            <Link
              className="portfolio-detail-pagination__button-wrap"
              aria-label={`이전 포트폴리오: ${portfolioPrevInfo.portfolioTitle}`}
              onClick={scrollToTop}
              to={`/portfolio/detail/${portfolioPrevInfo.portfolioId}`}>
              <div>이전 포트폴리오</div>
              <strong className="portfolio-detail-pagination__button-text">
                {portfolioPrevInfo.portfolioTitle}
              </strong>
            </Link>
          )}
          {portfolioNextInfo && (
            <Link
              className="portfolio-detail-pagination__button-wrap"
              aria-label={`다음 포트폴리오: ${portfolioNextInfo.portfolioTitle}`}
              onClick={scrollToTop}
              to={`/portfolio/detail/${portfolioNextInfo.portfolioId}`}>
              <div>다음 포트폴리오</div>
              <strong className="portfolio-detail-pagination__button-text">
                {portfolioNextInfo.portfolioTitle}
              </strong>
            </Link>
          )}
        </div>
        <div className="portfolio-detail-pagination__list">
          <Link to="/portfolio" className="portfolio-detail-pagination__list-button">
            목록
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Pagination;
