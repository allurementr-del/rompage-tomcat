export class BaseObserver {
  constructor(els, options = {}) {
    if (!els) {
      return;
    }
    this.elements = els instanceof NodeList ? [...els] : [els];
    this.options = options;
    this.observer = null;
  }

  init() {
    this.observer = new IntersectionObserver(this.onIntersection.bind(this), this.options);
    this.elements.forEach(el => this.observe(el));
  }

  observe(el) {
    this.observer.observe(el);
  }

  onIntersection(entries, io) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        this.handleIntersect(entry.target);
        io.unobserve(entry.target);
      }
    });
  }

  handleIntersect(el) {
    throw new Error('handleIntersect(el, io) must be implemented by subclass');
  }
}
