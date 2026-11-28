const header = document.querySelector('.site-header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  header.classList.toggle('scrolled', currentScroll > 20);
  if (currentScroll > lastScroll && currentScroll > 120) header.classList.add('hidden');
  else header.classList.remove('hidden');
  lastScroll = currentScroll;
});
