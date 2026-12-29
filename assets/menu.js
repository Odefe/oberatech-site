const menuButton = document.querySelector('.menu');
menuButton.addEventListener('click', () => {
  const open = document.getElementById('links').classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});
