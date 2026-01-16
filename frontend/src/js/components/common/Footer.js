export class Footer {
  constructor() {
    this.topBtn = document.querySelector('.common-footer__top');
    this.init();
  }
  init() {
    this.topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
