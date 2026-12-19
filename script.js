const envelope = document.querySelector('.valentines-day');
const card = document.querySelector('#card');

envelope.addEventListener('click', () => {
  envelope.style.opacity = '0';
  setTimeout(() => {
    envelope.hidden = true;
    card.classList.add('open');
  }, 400);
}, { once: true });
