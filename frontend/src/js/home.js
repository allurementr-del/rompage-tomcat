import { ScrollMotion } from '@js/components/home/ScrollMotion';
import { ObserverActive } from '@js/components/home/ObserverActive';
import { calculateDateDiff } from '@js/common/utils';

document.addEventListener('DOMContentLoaded', () => {
  new ObserverActive(document.querySelectorAll('.init-observe'), { threshold: 0.5 });
  new ScrollMotion('.home-about-section__floor', 100);
  new ScrollMotion('.home-history-section__floor', 30);

  const result = calculateDateDiff('2011-06-01');
  document.querySelector('.home-history-section__history').innerHTML =
    `${result.years}년 ${result.months}개월 ${result.days}일`;
});
