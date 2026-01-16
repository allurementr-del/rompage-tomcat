import { Link } from 'react-router-dom';
import Image from '@portfolio/components/common/Image';

const Item = ({ data }) => {
  if (!data) return null;

  console.log('data >>>', data);

  const { portfolioId, portfolioThumbnail, portfolioTitle, startDateFormatted, endDateFormatted } =
    data;
  return (
    <li key={portfolioId} className="portfolio-list-content__item-box">
      <Link to={`/portfolio/detail/${portfolioId}`}>
        <div className="portfolio-list-content__item-image-wrap">
          <Image
            src={portfolioThumbnail}
            className="portfolio-list-content__item-image"
            alt={portfolioTitle}
            width="495"
            height="285"
          />
        </div>
        <div className="portfolio-list-content__item-date">
          {startDateFormatted} ~ {endDateFormatted}
        </div>
        <h3 className="portfolio-list-content__item-title">{portfolioTitle}</h3>
      </Link>
    </li>
  );
};
export default Item;
