import { useDetailContext } from '@portfolio/store/portfolioDetailContext';

const Info = () => {
  const { result } = useDetailContext();
  const { portfolioInfo } = result;
  return (
    <section className="portfolio-detail-info">
      <div className="portfolio-detail-info__wrap">
        <div className="portfolio-detail-info__image-box">
          <img src={portfolioInfo.portfolioImg} alt={portfolioInfo.portfolioTitle} />
        </div>
        <div className="portfolio-detail-info__text-box">
          <h1 className="portfolio-detail-info__title">{portfolioInfo.portfolioTitle}</h1>

          <div className="portfolio-detail-info__rating">
            <span className="portfolio-detail-info__rating-stars">
              <span className="portfolio-detail-info__rating-stars__star"></span>
              <span className="portfolio-detail-info__rating-stars__star"></span>
              <span className="portfolio-detail-info__rating-stars__star"></span>
              <span className="portfolio-detail-info__rating-stars__star"></span>
              <span className="portfolio-detail-info__rating-stars__star"></span>
            </span>
            <span>{portfolioInfo.contribution}</span>
          </div>

          <p
            className="portfolio-detail-info__description"
            dangerouslySetInnerHTML={{ __html: portfolioInfo.portfolioDescription }}
          />
          {portfolioInfo.specialNote?.split(';').filter(Boolean).length > 0 && (
            <ul className="portfolio-detail-info__special-note">
              {portfolioInfo.specialNote?.split(';').map((item, idx) => {
                return (
                  <li key={idx} className="portfolio-detail-info__special-note-item">
                    {item}
                  </li>
                );
              })}
            </ul>
          )}
          <dl className="portfolio-detail-info__info">
            {portfolioInfo.startDateFormatted && (
              <>
                <dt className="portfolio-detail-info__info-date">개발 기간</dt>
                <dd>
                  {portfolioInfo.startDateFormatted} ~ {portfolioInfo.endDateFormatted}
                  <span className="portfolio-detail-info__month">
                    {portfolioInfo.monthsBetween}
                  </span>
                </dd>
              </>
            )}
            {portfolioInfo.orderOrg && (
              <>
                <dt className="portfolio-detail-info__info-order">발주처</dt>
                <dd>{portfolioInfo.orderOrg}</dd>
              </>
            )}
            {portfolioInfo.myRole && (
              <>
                <dt className="portfolio-detail-info__info-role">소속/직급</dt>
                <dd>{portfolioInfo.myRole}</dd>
              </>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Info;
