const Header = () => {
  return (
    <section className="portfolio-list-header">
      <div className="portfolio-list-header__wrap">
        <div className="portfolio-list-header__text-box">
          <div>
            <div className="portfolio-list-header__title-sub">포트폴리오</div>
            <h1 className="portfolio-list-header__title">
              제가 작업한 프로젝트를 만나볼 수 있습니다.
            </h1>
          </div>
        </div>
        <div className="portfolio-list-header__image-box">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/resources/assets/images/portfolio/header_m.jpg"
            />
            <source
              media="(min-width: 769px)"
              srcSet="resources/assets/images/portfolio/header.jpg"
            />
            <img
              className="portfolio-list-header__image"
              src="resources/assets/images/portfolio/header.jpg"
              alt=""
            />
          </picture>
        </div>
      </div>
    </section>
  );
};

export default Header;
