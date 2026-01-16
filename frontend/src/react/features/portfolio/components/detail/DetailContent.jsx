import Image from '@portfolio/components/common/Image';
import useInViewArray from '@react/common/useInViewArray';
import { useDetailContext } from '@portfolio/store/portfolioDetailContext';

const DetailContent = () => {
  const { result } = useDetailContext();
  const { portfolioDetail } = result;
  if (!portfolioDetail) return null;
  const [detailRefs, visibleStates] = useInViewArray(portfolioDetail);

  return (
    <section
      className="portfolio-detail-content mt-150"
      aria-labelledby="portfolioDetailTitle"
      role="region">
      <div className="portfolio-detail-content__wrap">
        <h2 id="portfolioDetailTitle" className="portfolio-detail-content__title">
          프로젝트에 대해 자세하게 설명해드릴게요
        </h2>
        {portfolioDetail.map(({ detailId, detailImage, detailTitle, detailDescription }, index) => {
          const isVisible = [...visibleStates];
          return (
            <div
              className={`portfolio-detail-content__item${isVisible[index] ? ' active' : ''}`}
              key={detailId}
              ref={el => {
                detailRefs.current[index] = el;
              }}>
              <Image
                className="portfolio-detail-content__item-image"
                src={detailImage}
                alt={detailTitle}
              />
              {(detailTitle || detailDescription) && (
                <div className="portfolio-detail-content__item-text">
                  {detailTitle && (
                    <h3 className="portfolio-detail-content__item-text__title">{detailTitle}</h3>
                  )}
                  {detailDescription && (
                    <p
                      className="portfolio-detail-content__item-text__description"
                      dangerouslySetInnerHTML={{ __html: detailDescription }}></p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DetailContent;
