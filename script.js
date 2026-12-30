/*
  QUICK CUSTOMISATION
  -------------------
  Change the sample couple names, date, and venue text in index.html.
  Update WEDDING_DATE below to match the date/time shown on the page.
*/
const WEDDING_DATE = new Date('2027-02-06T11:00:00+05:30');

const openingScreen = document.getElementById('opening-screen');
const invitation = document.getElementById('invitation');
const openButtons = [document.getElementById('open-invitation'), document.getElementById('open-hint')];

function openLetter() {
  if (openingScreen.classList.contains('is-opening')) return;
  openingScreen.classList.add('is-opening');
  window.setTimeout(() => {
    openingScreen.classList.add('is-hidden');
    invitation.classList.add('is-visible');
    invitation.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('locked');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 1450);
}

openButtons.forEach((button) => button.addEventListener('click', openLetter));

// Scroll progress indicator
const progressBar = document.getElementById('progress-bar');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);

// Countdown
const countdownEls = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),
};
const pad = (number) => String(number).padStart(2, '0');
function updateCountdown() {
  const difference = WEDDING_DATE.getTime() - Date.now();
  if (difference <= 0) {
    countdownEls.days.textContent = '00';
    countdownEls.hours.textContent = '00';
    countdownEls.minutes.textContent = '00';
    countdownEls.seconds.textContent = '00';
    document.querySelector('.countdown-note').textContent = 'Today is the day. Let the celebrations begin!';
    return;
  }
  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);
  countdownEls.days.textContent = String(days).padStart(3, '0');
  countdownEls.hours.textContent = pad(hours);
  countdownEls.minutes.textContent = pad(minutes);
  countdownEls.seconds.textContent = pad(seconds);
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

