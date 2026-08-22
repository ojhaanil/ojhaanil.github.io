const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav nav');
menu?.addEventListener('click', () => {
  const open = nav.style.display === 'flex';
  nav.style.display = open ? '' : 'flex';
  if (!open) {
    nav.style.position = 'absolute';
    nav.style.top = '68px';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.padding = '20px 6vw';
    nav.style.background = '#f4f1ea';
    nav.style.flexDirection = 'column';
    nav.style.alignItems = 'flex-start';
  }
});
document.querySelectorAll('.nav nav a').forEach(a => a.addEventListener('click', () => {
  if (window.innerWidth <= 850) nav.style.display = '';
}));
