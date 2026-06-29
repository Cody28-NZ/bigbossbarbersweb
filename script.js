// Big Boss Barbers website interactions
// This file handles the mobile menu, smooth navigation behaviour, simple scroll reveals,
// current year, and an open/closed indicator using Pacific/Auckland time.

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const navLinks = document.querySelectorAll('#site-nav a');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.classList.toggle('is-open');
    siteNav.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('is-open');
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    });
  });
}

const yearElement = document.querySelector('#year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const schedule = {
  Monday: { open: 9 * 60, close: 18 * 60 },
  Tuesday: { open: 9 * 60, close: 18 * 60 },
  Wednesday: { open: 9 * 60, close: 18 * 60 },
  Thursday: { open: 9 * 60, close: 18 * 60 },
  Friday: { open: 9 * 60, close: 18 * 60 },
  Saturday: { open: 9 * 60, close: 17 * 60 + 30 },
  Sunday: { open: 9 * 60, close: 17 * 60 }
};

const dayOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function getAucklandTimeParts() {
  const formatter = new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  });

  const parts = formatter.formatToParts(new Date());
  const getPart = (type) => parts.find((part) => part.type === type)?.value;

  return {
    day: getPart('weekday'),
    minutes: Number(getPart('hour')) * 60 + Number(getPart('minute'))
  };
}

function formatMinutes(totalMinutes) {
  const hours24 = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const suffix = hours24 >= 12 ? 'pm' : 'am';
  const hours12 = hours24 % 12 || 12;
  const minuteText = minutes === 0 ? '00' : String(minutes).padStart(2, '0');
  return `${hours12}:${minuteText} ${suffix}`;
}

function getNextOpening(dayName, currentMinutes) {
  const todayIndex = dayOrder.indexOf(dayName);

  for (let offset = 0; offset < 8; offset += 1) {
    const index = (todayIndex + offset) % 7;
    const day = dayOrder[index];
    const hours = schedule[day];

    if (!hours) continue;

    if (offset === 0 && currentMinutes < hours.open) {
      return `today at ${formatMinutes(hours.open)}`;
    }

    if (offset > 0) {
      return `${day} at ${formatMinutes(hours.open)}`;
    }
  }

  return 'soon';
}

function updateOpenStatus() {
  const heroStatus = document.querySelector('#open-status');
  const locationStatus = document.querySelector('#location-status');
  const footerStatus = document.querySelector('#footer-status');
  const todayRows = document.querySelectorAll('.hours-list li');

  const { day, minutes } = getAucklandTimeParts();
  const todayHours = schedule[day];

  todayRows.forEach((row) => {
    row.classList.toggle('is-today', row.dataset.day === day);
  });

  if (!todayHours) return;

  const isOpen = minutes >= todayHours.open && minutes < todayHours.close;
  const heroText = isOpen
    ? `Open now · Closes at ${formatMinutes(todayHours.close)}`
    : `Closed now · Opens ${getNextOpening(day, minutes)}`;
  const locationText = isOpen
    ? `Open now, closes at ${formatMinutes(todayHours.close)}`
    : `Closed now, opens ${getNextOpening(day, minutes)}`;

  if (heroStatus) {
    heroStatus.textContent = heroText;
    heroStatus.classList.toggle('is-open', isOpen);
    heroStatus.classList.toggle('is-closed', !isOpen);
  }

  if (locationStatus) {
    locationStatus.textContent = locationText;
  }

  if (footerStatus) {
    footerStatus.textContent = locationText;
  }
}

updateOpenStatus();
setInterval(updateOpenStatus, 60 * 1000);

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}
