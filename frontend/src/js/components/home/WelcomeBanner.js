export class WelcomeBanner {
  constructor() {
    this.banner = document.querySelector('.common-welcome-banner');
    if (!this.banner) {
      return;
    }
    this.closeButton = this.banner.querySelector('.common-welcome-banner__button');
    this.rollingTexts = this.banner.querySelectorAll('.common-welcome-banner__rolling-txt');
    this.activeIndex =
      Array.from(this.rollingTexts).findIndex(el => el.classList.contains('active')) || 0;

    this.init();
  }

  init() {
    this.handleVisibility();
    this.startRollingText();
    this.handleClose();
  }

  handleVisibility() {
    const isDismissed = sessionStorage.getItem('top-notice-off') === 'true';
    this.banner.classList.toggle('hidden', isDismissed);
  }

  handleClose() {
    if (!this.closeButton) {
      return;
    }
    this.closeButton.addEventListener('click', () => {
      sessionStorage.setItem('top-notice-off', 'true');
      this.banner.classList.add('hidden');
    });
  }

  startRollingText() {
    setInterval(() => {
      this.rollingTexts[this.activeIndex].classList.remove('active');
      this.activeIndex = (this.activeIndex + 1) % 3;
      this.rollingTexts[this.activeIndex].classList.add('active');
    }, 4000);
  }
}
