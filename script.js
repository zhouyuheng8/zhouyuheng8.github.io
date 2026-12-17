const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const sectionLinks = [...navLinks.querySelectorAll('a')];
const observedSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  sectionLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
  });
}, { rootMargin: '-20% 0px -65% 0px', threshold: [0, .2, .5] });

observedSections.forEach((section) => sectionObserver.observe(section));
document.getElementById('year').textContent = new Date().getFullYear();

const awardImages = [
  ['national-road.jpg', 'national-logistics.jpg', 'national-model.png', 'national-aigc.jpg', 'national-ai-creative.jpg', 'national-warehouse.jpg'],
  ['provincial-road.jpg', 'provincial-engineering.png', 'provincial-internet-plus.jpg', 'provincial-aigc.jpg', 'provincial-model-2023.jpg', 'provincial-logistics.png', 'provincial-warehouse.jpg', 'provincial-model-2022.png', 'provincial-pioneer.png', 'provincial-creative.png', 'provincial-robot-ai.png', 'provincial-gold-seed.png']
];
document.querySelectorAll('.award-group').forEach((group, groupIndex) => {
  const list = group.querySelector('.award-list');
  const rank = (item) => {
    const text = item.textContent;
    if (text.includes('1st Prize')) return 1;
    if (text.includes('2nd Prize')) return 2;
    if (text.includes('3rd Prize')) return 3;
    return 4;
  };
  [...list.children].sort((a, b) => rank(a) - rank(b)).forEach((item) => list.appendChild(item));
  [...list.children].forEach((item, index) => {
    item.dataset.awardImage = `assets/awards/${awardImages[groupIndex][index]}`;
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    const thumbnail = document.createElement('img');
    thumbnail.className = 'award-thumbnail';
    thumbnail.decoding = 'async';
    thumbnail.alt = 'Award certificate thumbnail';
    thumbnail.loading = 'lazy';
    thumbnail.src = item.dataset.awardImage;
    item.appendChild(thumbnail);
  });
});
const awardModal = document.querySelector('[data-award-modal]');
const awardImage = document.querySelector('[data-award-modal-image]');
document.querySelectorAll('.award-list li').forEach((item) => {
  const openAward = () => { awardImage.src = item.dataset.awardImage; awardModal.showModal(); };
  item.addEventListener('click', openAward);
  item.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openAward(); } });
});
document.querySelector('[data-award-close]').addEventListener('click', () => awardModal.close());
const wechatModal = document.querySelector('[data-wechat-modal]');
document.querySelectorAll('[data-wechat-open]').forEach(button => button.addEventListener('click', () => wechatModal.showModal()));
document.querySelector('[data-wechat-close]').addEventListener('click', () => wechatModal.close());

const proof = document.querySelector('#proof');
document.querySelectorAll('.patent-thumb').forEach(button => {
  const image = button.querySelector('img');
  button.setAttribute('aria-label', 'Zoom ' + image.alt);
  button.addEventListener('click', () => {
    proof.querySelector('strong').textContent = image.alt;
    proof.querySelector('img').src = image.src;
    proof.querySelector('a').href = image.src;
    proof.showModal();
    proof.scrollTop = 0;
  });
});
proof.addEventListener('click', event => {
  if (event.target === proof) proof.close();
});

// Fetch large figures shortly before they enter the viewport.
const figures = document.querySelectorAll('img[data-src]');
function loadFigure(image) {
  if (!image.dataset.src) return;
  image.src = image.dataset.src;
  image.removeAttribute('data-src');
}
if ('IntersectionObserver' in window) {
  const figureObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      loadFigure(entry.target);
      figureObserver.unobserve(entry.target);
    }
  }, { rootMargin: '600px 0px' });
  figures.forEach(image => figureObserver.observe(image));
} else {
  figures.forEach(loadFigure);
}
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('img[data-src]').forEach(loadFigure);
  document.querySelectorAll('img[loading="lazy"]').forEach(image => image.loading = 'eager');
}, { once: true });
