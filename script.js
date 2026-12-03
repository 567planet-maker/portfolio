// 히어로 요소가 부드럽게 나타나도록 하는 간단한 효과
document.querySelectorAll('.hero-text > *, .hero-art').forEach((el, i) => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(12px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  setTimeout(() => {
    el.style.opacity = 1;
    el.style.transform = 'none';
  }, 80 * i + 100);
});
