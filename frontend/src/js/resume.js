import Splide from '@splidejs/splide';
import { ScrollMotion } from '@js/components/home/ScrollMotion';
import { ObserverActive } from '@js/components/home/ObserverActive';

document.addEventListener('DOMContentLoaded', function () {
  new ObserverActive(document.querySelectorAll('.init-observe'), { threshold: 0.5 });
  new ScrollMotion('.resume-intro__floor', 100);

  const splide = new Splide('.splide', {
    type: 'loop',
    perPage: 1,
    mediaQuery: 'min',
    gap: '2rem',
    autoplay: 'play',
    interval: 5000,
    i18n: {
      prev: '이전 슬라이더',
      next: '다음 슬라이더',
    },
    classes: {
      // Add classes for arrows.
      arrows: 'splide__arrows your-class-arrows',
      arrow: 'splide__arrow your-class-arrow',
      prev: 'splide__arrow--prev your-class-prev',
      next: 'splide__arrow--next your-class-next',

      // Add classes for pagination.
      pagination: 'splide__pagination home-license__pagination', // container
      page: 'splide__pagination__page home-license__page', // each button
    },
  });
  splide.mount();
});
