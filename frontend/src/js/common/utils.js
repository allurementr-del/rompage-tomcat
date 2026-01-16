export const LOAD_IMG_EVENT_TYPE = 'loadImage';

export function lazyload(imgEl) {
  const observer = new IntersectionObserver(onIntersection);
  function loadImage() {
    imgEl.src = imgEl.dataset.src;
    imgEl.removeAttribute('data-src');
  }
  imgEl && imgEl.addEventListener(LOAD_IMG_EVENT_TYPE, loadImage);
  imgEl && observer.observe(imgEl);
}

export function onIntersection(entries, io) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      io.unobserve(entry.target);
      entry.target.dispatchEvent(new CustomEvent(LOAD_IMG_EVENT_TYPE));
    }
  });
}

export function ariaExpanded(target) {
  const expandVal = target.getAttribute('aria-expanded');
  if (expandVal === 'true') {
    target.setAttribute('aria-expanded', false);
  } else {
    target.setAttribute('aria-expanded', true);
  }
}

export function scrollEvt() {
  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 500) {
      document.querySelector('.scroll-wrap').classList.add('active');
    } else {
      document.querySelector('.scroll-wrap').classList.remove('active');
    }
  };

  document.querySelector('.scroll-wrap .top-btn button').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  window.addEventListener('scroll', handleScroll);
}

export function calculateDateDiff(from) {
  const start = new Date(from);
  const end = new Date();

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    // 이전 달의 마지막 날 계산
    const previousMonth = new Date(end.getFullYear(), end.getMonth(), 0);
    days += previousMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}
