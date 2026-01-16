import { useRef, useEffect } from 'react';
import useInViewArray from '@react/common/useInViewArray';
import { useDetailContext } from '@portfolio/store/portfolioDetailContext';
import Image from '@portfolio/components/common/Image';

const Stack = () => {
  const { result } = useDetailContext();
  const { portfolioInfo } = result;
  const stackItems = [
    { key: 'backendStack', label: 'BACKEND', icon: 'stack_backend.svg' },
    { key: 'frontendStack', label: 'FRONTEND', icon: 'stack_frontend.svg' },
    { key: 'dbStack', label: 'DB', icon: 'stack_db.svg' },
    { key: 'ideTool', label: 'IDE', icon: 'stack_ide.svg' },
    { key: 'envInfo', label: 'ENV', icon: 'stack_env.svg' },
  ];
  const stackRefs = useRef([]);
  // const stackWrapRef = useRef(null);
  const [stackWrapRef, visibleStates] = useInViewArray(portfolioInfo);
  const isVisible = [...visibleStates];
  useEffect(() => {
    let gridTemplateColumnsCount = stackRefs.current.length;
    stackWrapRef.current[0].style.setProperty(
      '--grid-template-columns-count',
      gridTemplateColumnsCount
    );
    stackWrapRef.current[0].style.setProperty(
      '--grid-template-columns-padding',
      `${(5 - gridTemplateColumnsCount) * 100}px`
    );
  }, []);

  return (
    <section className="portfolio-detail-stack mt-150">
      <div className="portfolio-detail-stack__wrap">
        <div className="portfolio-detail-stack__title-heading">
          <h2>이번 프로젝트에서 사용한 기술이랑 개발 환경을 알려드릴게요.</h2>
          <div className="portfolio-detail-stack__title-tags">
            {stackItems.map(
              ({ key, label }) =>
                portfolioInfo[key] && (
                  <span key={key} className="portfolio-detail-stack__title-tag">
                    {label}
                  </span>
                )
            )}
          </div>
        </div>
        <div
          className={`portfolio-detail-stack__list${isVisible[0] ? ' active' : ''}`}
          ref={el => {
            stackWrapRef.current[0] = el;
          }}>
          {stackItems.map(({ key, icon }, index) => {
            return (
              portfolioInfo[key] && (
                <div
                  className={`portfolio-detail-stack__item${index % 2 === 0 ? ' last-odd' : ''}`}
                  key={key}
                  ref={el => {
                    stackRefs.current[index] = el;
                  }}>
                  <div className="portfolio-detail-stack__item-image">
                    <Image
                      src={`/resources/assets/images/portfolio/${icon}`}
                      className="portfolio-list-content__item-image"
                      alt={`${key} icon`}
                    />
                  </div>
                  <div className="portfolio-detail-stack__item-text">{portfolioInfo[key]}</div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Stack;
