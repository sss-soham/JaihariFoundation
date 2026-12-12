// Jai Hari Foundation: menu, donate form and small helpers. No libraries.
(() => {
  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const t = (k) => (window.JHF ? window.JHF.t(k) : k);
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    btn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Donate form (only on donate.html, and on the classic design)
  const form = document.getElementById('donate-form');
  if (form) {
  const freqBtns = form.querySelectorAll('[data-freq]');
  const amtBtns = form.querySelectorAll('[data-amount]');
  const other = document.getElementById('amount-other');
  const submit = document.getElementById('donate-btn');
  const msg = document.getElementById('donate-msg');
  const state = { freq: 'monthly', amount: 1000 };
  const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

  const render = () => {
    freqBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.freq === state.freq)));
    amtBtns.forEach((b) => b.setAttribute('aria-pressed', String(!other.value && Number(b.dataset.amount) === state.amount)));
    submit.textContent = state.amount
      ? t(state.freq === 'monthly' ? 'btn.monthly' : 'btn.once').replace('{amt}', inr(state.amount))
      : t('btn.plain');
  };

  freqBtns.forEach((b) => b.addEventListener('click', () => { state.freq = b.dataset.freq; render(); }));
  amtBtns.forEach((b) => b.addEventListener('click', () => {
    other.value = '';
    state.amount = Number(b.dataset.amount);
    render();
  }));
  other.addEventListener('input', () => {
    const v = Math.floor(Number(other.value));
    state.amount = v > 0 ? v : 0;
    render();
  });

  // TODO: set this to the payment gateway link once the foundation has one,
  // e.g. a Razorpay / Instamojo payment page. Amount and frequency can be passed
  // if the gateway supports it.
  const PAYMENT_URL = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.amount || state.amount < 100) {
      msg.textContent = t('msg.min');
      other.focus();
      return;
    }
    if (PAYMENT_URL) {
      window.location.href = PAYMENT_URL;
    } else {
      msg.textContent = t('msg.soon');
    }
  });

  render();
  document.addEventListener('langchange', render);
  }

  // Re-draw script-made text when the language changes
  document.addEventListener('langchange', () => {
    btn.setAttribute('aria-label', t(nav.classList.contains('is-open') ? 'menu.close' : 'menu.open'));
  });

  // Hide the sticky mobile Donate bar while the donate section is on screen
  const bar = document.querySelector('.donate-bar');
  const donate = document.getElementById('donate');
  if (bar && donate && 'IntersectionObserver' in window) {
    const donateObserver = new IntersectionObserver(([entry]) => {
      bar.style.visibility = entry.isIntersecting ? 'hidden' : '';
    }, { threshold: 0.15 });
    donateObserver.observe(donate);
  }
})();
