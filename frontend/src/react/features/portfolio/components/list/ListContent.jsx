import { forwardRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTotalPosts, setCurrentPosts } from '@portfolio/store/portfolioListSlice';
import Item from '@portfolio/components/list/Item';
import useAxios from '@react/common/useAxios';

const ListContent = forwardRef((props, ref) => {
  let dispatch = useDispatch();
  let { currentPosts, totalPosts } = useSelector(state => state.portfolioListStore);

  const onSuccess = result => {
    const data = result.data;
    if (data.status === 'success') {
      // 성공적으로 데이터를 받았을 때
      dispatch(setTotalPosts(data.data)); // 포트폴리오 리스트를 처리
      dispatch(setCurrentPosts(1));
    } else if (data.status === 'fail') {
      // 데이터가 없을 때
      console.log('No portfolios found');
    } else if (data.status === 'error') {
      // 에러가 발생했을 때
      console.error('Error:', data.message);
    }
  };

  const onError = error => {
    console.log('callback error >>>', error);
  };

  useAxios({
    config: {
      method: 'get',
      url: '/api/portfolio/list',
    },
    onSuccess,
    onError,
    deps: [],
    skip: totalPosts.length,
  });

  return (
    <>
      <div className="portfolio-list-content" ref={ref}>
        <div className="portfolio-list-content__wrap">
          {currentPosts && (
            <ul className="portfolio-list-content__item">
              {currentPosts.map(item => {
                return <Item key={item.portfolioId} data={item} />;
              })}
            </ul>
          )}
        </div>
      </div>
    </>
  );
});

export default ListContent;
