/* App Store 주소가 나오면 아래 따옴표 안에 넣으세요. 「출시 예정」 표시가 내려받기 단추로 바뀝니다. */
const APP_STORE_URL = '';

if (APP_STORE_URL) {
  document.querySelectorAll('[data-store]').forEach(el => {
    const a = document.createElement('a');
    a.className = el.className;
    a.href = APP_STORE_URL;
    a.append(el.querySelector('svg'));
    for (const [lang, label] of [['ko', 'App Store에서 받기'], ['en', 'Get it on the App Store']]) {
      const s = document.createElement('span');
      s.lang = lang;
      s.textContent = label;
      a.append(s);
    }
    el.replaceWith(a);
  });
}

/* 언어 전환. 처음 언어는 각 화면 <head>의 짧은 스크립트가 정한다. */
const root = document.documentElement;
function applyLang(lang) {
  root.lang = lang;
  document.title = root.dataset[lang + 'Title'];
  document.querySelector('meta[name="description"]').content = root.dataset[lang + 'Desc'];
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}
applyLang(root.lang);
document.querySelector('.nav__lang').addEventListener('click', () => {
  const lang = root.lang === 'ko' ? 'en' : 'ko';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  applyLang(lang);
});

/* 스크롤 연출. 위치와 크기만 조금 움직이고 투명도는 건드리지 않는다.
   GSAP을 못 불러오면 연출만 빠지고 내용은 그대로 보인다. */
if (window.gsap && window.ScrollTrigger && document.querySelector('.hero') &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power2.out' });

  gsap.from('.hero__title, .hero__sub, .hero .store', { y: 14, duration: .8, stagger: .08 });
  gsap.from('.hero__phone', { y: 24, duration: 1 });

  gsap.utils.toArray('.section__head, .battery__text, .rows, .plans').forEach(el => {
    gsap.from(el, { y: 16, duration: .7, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  gsap.from('.gauge', {
    attr: { 'stroke-dashoffset': 2 * Math.PI * 150 * .45 }, duration: 1.1,
    scrollTrigger: { trigger: '.battery__viz', start: 'top 80%', once: true }
  });
  gsap.from('.load__bar', {
    scaleY: .8, duration: .7, stagger: .04,
    scrollTrigger: { trigger: '.load', start: 'top 85%', once: true }
  });

  /* 배경 빛만 구역에 따라 바뀐다 */
  const fade = (trigger, from, to) => gsap.timeline({
    scrollTrigger: { trigger, start: 'top 85%', end: 'top 30%', scrub: true }
  }).fromTo(from, { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false }, 0)
    .fromTo(to, { opacity: 0 }, { opacity: 1, ease: 'none', immediateRender: false }, 0);
  fade('.stress', '#orbTeal', '#orbSky');
  fade('.training', '#orbSky', '#orbIndigo');
}
