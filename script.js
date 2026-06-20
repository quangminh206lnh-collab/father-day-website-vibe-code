// script.js
const envelopeWrap = document.getElementById('envelopeWrap');
const toggleBtn = document.getElementById('toggleBtn');

let isOpen = false;

function setOpen(state) {
  isOpen = state;
  envelopeWrap.classList.toggle('open', isOpen);
  toggleBtn.textContent = isOpen ? 'Close Envelope' : 'Open Envelope';
  toggleBtn.setAttribute('aria-expanded', String(isOpen));
}

toggleBtn.addEventListener('click', () => {
  setOpen(!isOpen);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setOpen(false);
  if (e.key === 'Enter' && document.activeElement === toggleBtn) {
    setOpen(!isOpen);
  }
});

setOpen(false);

// subtle live clock motion
function rotateHands() {
  const now = new Date();
  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const hourDeg = hours * 30;
  const minuteDeg = minutes * 6;

  const hourHands = document.querySelectorAll('.hour, .mini-hour');
  const minuteHands = document.querySelectorAll('.minute, .mini-minute');

  hourHands.forEach((hand) => {
    const base = hand.classList.contains('mini-hour') ? 20 : 25;
    hand.style.transform = `translateX(-50%) rotate(${base + hourDeg}deg)`;
  });

  minuteHands.forEach((hand) => {
    const base = hand.classList.contains('mini-minute') ? 102 : 110;
    hand.style.transform = `translateX(-50%) rotate(${base + minuteDeg}deg)`;
  });
}

rotateHands();
setInterval(rotateHands, 1000);