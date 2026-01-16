export class Navigation {
  constructor() {
    this.headerWrap = document.querySelector('.common-header');
    this.navBtns = document.querySelectorAll('.common-header__menu button');
    this.init();
  }
  init() {
    this.navBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.headerWrap.classList.toggle('active');
      });
    });
  }
}
