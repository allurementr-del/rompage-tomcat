export class ScrollMotion {
  constructor(selector, maxOffset = 30) {
    this.el = document.querySelector(selector);
    this.lastScrollY = window.scrollY;
    this.currentY = 0;
    this.maxOffset = maxOffset; // 최대 이동 거리

    this.initScroll();
  }

  initScroll() {
    window.addEventListener(
      'scroll',
      this.throttle(() => {
        if (!this.el.classList.contains('active')) {
          return;
        }

        const currentScrollY = window.scrollY;
        const diff = currentScrollY - this.lastScrollY;

        // 스크롤 방향에 따라 살짝 이동
        this.currentY += diff * 0.1;

        // 최대 이동 범위 제한
        if (this.currentY > this.maxOffset) {
          this.currentY = this.maxOffset;
        }
        if (this.currentY < -this.maxOffset) {
          this.currentY = -this.maxOffset;
        }

        this.el.style.transform = `translateY(${this.currentY}px)`;

        this.lastScrollY = currentScrollY;
      }, 60)
    ); // 60ms 간격 (약 16fps 정도)
  }

  throttle(callback, delay) {
    let lastCall = 0;
    return function () {
      const now = new Date().getTime();
      if (now - lastCall >= delay) {
        lastCall = now;
        callback.apply(this, arguments);
      }
    };
  }
}
