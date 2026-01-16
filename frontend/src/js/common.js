import { Footer } from '@js/components/common/Footer';
import { Header } from '@js/components/common/Header';
import { Navigation } from '@js/components/common/Navigation';
import { WelcomeBanner } from '@js/components/home/WelcomeBanner';
import { LazyloadImage } from '@js/common/LazyloadImage';

const ua = window.navigator.userAgent;
const isIE = ua.indexOf('MSIE ') > -1 || ua.indexOf('Trident/') > -1;

if (isIE && window.location.pathname !== '/ie') {
  window.location.href = '/ie';
}
document.addEventListener('DOMContentLoaded', () => {
  new WelcomeBanner();
  new Footer();
  new Header();
  new Navigation();

  new LazyloadImage(document.querySelectorAll('.lazy-image'), {
    root: null,
    rootMargin: '500px 0px',
    threshold: 0.5,
  });
});
