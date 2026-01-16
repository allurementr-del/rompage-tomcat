import { useSelector, useDispatch } from 'react-redux';
import { BrowserView, MobileView } from 'react-device-detect';

import { setCurrentPage } from '@portfolio/store/paginationSlice';
import { setCurrentPosts, setMorePosts } from '@portfolio/store/portfolioListSlice';

const Pagination = ({ goToList }) => {
  let dispatch = useDispatch();
  let { totalPosts, postsPerPage } = useSelector(state => state.portfolioListStore);
  let { currentPage } = useSelector(state => state.paginationStore);

  let pageCount = Math.ceil(totalPosts.length / postsPerPage);

  const handleCurrentPage = idx => {
    const safePage = Math.max(1, Math.min(idx, pageCount));
    dispatch(setCurrentPage(safePage));
    dispatch(setCurrentPosts(idx));
    goToList.current?.scrollIntoView({ behavior: 'smooth' });
  };
  const handleCurrentPageMore = idx => {
    const safePage = Math.max(1, Math.min(idx, pageCount));
    dispatch(setCurrentPage(safePage));
    dispatch(setMorePosts(idx));
  };

  return (
    <>
      {pageCount > 0 && (
        <div className="portfolio-list-pagination">
          <BrowserView>
            <div className="portfolio-list-pagination__wrap">
              <button
                type="button"
                className="portfolio-list-pagination__button first"
                onClick={() => {
                  handleCurrentPage(1);
                }}
                disabled={currentPage === 1}>
                <span className="sr-only">처음 페이지로 이동</span>
              </button>
              <button
                type="button"
                className="portfolio-list-pagination__button prev"
                onClick={() => handleCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}>
                <span className="sr-only">이전 페이지로 이동</span>
              </button>
              <nav role="navigation" className="portfolio-list-pagination__navigation">
                <ul className="portfolio-list-pagination__navigation-wrap">
                  {Array.from({ length: pageCount }, (_, idx) => (
                    <li
                      key={idx}
                      className={`portfolio-list-pagination__navigation-list ${currentPage === idx + 1 ? ' active' : ''}`}>
                      <button
                        className="portfolio-list-pagination__button"
                        type="button"
                        onClick={() => handleCurrentPage(idx + 1)}>
                        {idx + 1}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              <button
                type="button"
                className="portfolio-list-pagination__button next"
                onClick={() => handleCurrentPage(currentPage + 1)}
                disabled={currentPage === pageCount}>
                <span className="sr-only">다음 페이지로 이동</span>
              </button>
              <button
                type="button"
                className="portfolio-list-pagination__button last"
                onClick={() => handleCurrentPage(pageCount)}
                disabled={currentPage === pageCount}>
                <span className="sr-only">마지막 페이지로 이동</span>
              </button>
            </div>
          </BrowserView>
          <MobileView>
            {currentPage !== pageCount && (
              <div className="portfolio-list-pagination__more">
                <button
                  className="portfolio-list-pagination__button-more"
                  onClick={() => handleCurrentPageMore(currentPage + 1)}>
                  더보기
                </button>
              </div>
            )}
          </MobileView>
        </div>
      )}
    </>
  );
};

export default Pagination;
