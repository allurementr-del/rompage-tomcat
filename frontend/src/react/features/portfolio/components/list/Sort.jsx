import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSort, setCurrentPosts } from '@portfolio/store/portfolioListSlice';
import { setCurrentPage } from '@portfolio/store/paginationSlice';

const Sort = () => {
  const dispatch = useDispatch();

  const sortType = {
    DESC: 'DESC',
    ASC: 'ASC',
  };
  const sortLabel = {
    [sortType.DESC]: '최신순',
    [sortType.ASC]: '과거순',
  };

  const handleSortChange = useCallback(e => {
    const selected = e.target.value;
    dispatch(setSort(selected));
    dispatch(setCurrentPosts(1));
    dispatch(setCurrentPage(1));
  }, []);

  let { sortOrder } = useSelector(state => state.portfolioListStore);

  return (
    <div className="portfolio-list-sort">
      <div className="portfolio-list-sort__wrap">
        <label htmlFor="sortList" className="portfolio-list-sort__label">
          정렬
        </label>
        <select
          className="portfolio-list-sort__select"
          id="sortList"
          onChange={handleSortChange}
          value={sortOrder}>
          {Object.values(sortType).map(item => (
            <option key={item} value={item}>
              {sortLabel[item]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Sort;
