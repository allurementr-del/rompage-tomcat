import { useRef, useLayoutEffect, useEffect } from 'react';
import Header from '@portfolio/components/list/Header';
import ListContent from '@portfolio/components/list/ListContent';
import Sort from '@portfolio/components/list/Sort';
import Pagination from '@portfolio/components/list/Pagination';

const Index = () => {
  const ref = useRef();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.querySelector('.wrap').classList.remove('bg-purple-gradation');
  }, []);

  return (
    <div id="portfolioList">
      <Header />
      <section className="portfolio-list__wrap full">
        <Sort />
        <ListContent ref={ref} />
        <Pagination goToList={ref} />
      </section>
    </div>
  );
};

export default Index;
