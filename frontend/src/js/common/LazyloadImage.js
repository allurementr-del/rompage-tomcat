import { BaseObserver } from '@js/core/BaseObserver';

export class LazyloadImage extends BaseObserver {
  constructor(els, options = {}) {
    super(els, { threshold: 0.1, ...options });
    this.LAZY_LOAD_EVENT_TYPE = 'LAZY_LOAD';
    super.init();
  }

  observe(el) {
    el.addEventListener(this.LAZY_LOAD_EVENT_TYPE, () => this.onLoad(el));
    super.observe(el);
  }

  handleIntersect(el) {
    el.dispatchEvent(new CustomEvent(this.LAZY_LOAD_EVENT_TYPE));
  }

  onLoad(el) {
    if (el.dataset.src) {
      el.src = el.dataset.src;
    }
    if (el.dataset.srcset) {
      el.srcset = el.dataset.srcset;
    }

    el.removeAttribute('data-src');
    el.removeAttribute('data-srcset');

    el.classList.add('lazy-loaded');
  }
}
