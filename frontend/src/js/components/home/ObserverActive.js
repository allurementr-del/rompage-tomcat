import { BaseObserver } from '@js/core/BaseObserver';

export class ObserverActive extends BaseObserver {
  constructor(els, options) {
    super(els, options);
    super.init();
  }

  onIntersection(entries) {
    entries.forEach(entry => {
      const isVisible = entry.isIntersecting;
      console.log('entry.target >>>', entry.target);
      console.log('isVisible >>>', isVisible);

      const el = entry.target;
      el.classList.toggle('active', isVisible);
    });
  }
}
