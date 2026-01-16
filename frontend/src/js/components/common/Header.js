export class Header {
  constructor() {
    this.header = document.querySelector('.common-header');
    this.init();
  }
  init() {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      this.header.classList.toggle('on', scrollY > 0);
    });
  }
}
