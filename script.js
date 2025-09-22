document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  initCookieBanner();
  initActiveNav();
});

function getCookieConsent() {
  try { return localStorage.getItem('carlib-cookie-consent'); } catch (_) { return null; }
}

function setCookieConsent(value) {
  try { localStorage.setItem('carlib-cookie-consent', value); } catch (_) {}
}

function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;
  const consent = getCookieConsent();
  if (!consent) {
    banner.style.display = 'block';
    // If i18n is ready, apply translations for banner
    if (window.i18n && typeof window.i18n.apply === 'function') {
      window.i18n.apply();
    }
  } else {
    banner.style.display = 'none';
  }
}

function acceptCookies() {
  setCookieConsent('accepted');
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.style.display = 'none';
}

function declineCookies() {
  setCookieConsent('declined');
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.style.display = 'none';
}

function initActiveNav() {
  const links = document.querySelectorAll('.nav-links .nav-link');
  if (!links.length) return;

  // Highlight contact link on contact.html
  const isContact = location.pathname.endsWith('contact.html');
  if (isContact) {
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href').includes('contact.html')));
    return;
  }

  // On index: observe sections and toggle active state
  const sectionMap = new Map([
    ['#features', document.querySelector('#features')],
    ['#how', document.querySelector('#how')]
  ]);
  const linkMap = new Map(Array.from(links).map(l => [l.getAttribute('href'), l]));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = '#' + entry.target.id;
      const link = linkMap.get(id);
      if (link) {
        if (entry.isIntersecting) {
          links.forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 });

  sectionMap.forEach((el) => { if (el) observer.observe(el); });
}

function toggleMobileMenu() {
  const links = document.querySelector('.nav-links');
  if (!links) return;
  links.classList.toggle('show');
  const showing = links.classList.contains('show');
  document.body.style.overflow = showing ? 'hidden' : '';
  if (showing) {
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('show');
      document.body.style.overflow = '';
    }, { once: true }));
  }
}

