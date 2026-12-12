// ================== МЕНЮ ==================
function initMenu() {
  const btn = document.querySelector('.menu-button');
  const nav = document.querySelector('.nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    document.body.classList.toggle('menu-open', isOpen);
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (link.closest('.dropdown__toggle')) return;

      if (window.innerWidth <= 1024) {
        nav.classList.remove('is-open');
        document.body.classList.remove('menu-open');
      }
    });
  });
}

// ================== ВЫПАДАЮЩИЙ СПИСОК ==================
function initDropdown() {
  const toggle = document.querySelector('.dropdown__toggle');
  const menu = document.querySelector('.dropdown__menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    menu.classList.toggle('is-open');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
      menu.classList.remove('is-open');
    }
  });
}

// ================== СЛАЙДЕРЫ ==================
function initSliders() {
  document.querySelectorAll('[data-js="slider"]').forEach(slider => {
    const prev = slider.querySelector('.slider-btn--prev');
    const next = slider.querySelector('.slider-btn--next');
    const track = slider.querySelector('.slider-track');
    const slides = slider.querySelectorAll('.product-card');
    if (!prev || !next || !slides.length) return;

    let current = 0;
    const total = slides.length;
    const gap = 24;

    function update() {
      const cardWidth = slides[0].offsetWidth;
      const visibleCount = Math.max(1, Math.floor((track.clientWidth + gap) / (cardWidth + gap)));
      const maxIndex = Math.max(0, total - visibleCount);

      if (current < 0) {
        current = maxIndex;
      } else if (current > maxIndex) {
        current = 0;
      }

      const offset = current * (cardWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;
    }

    prev.addEventListener('click', () => {
      current--;
      update();
    });

    next.addEventListener('click', () => {
      current++;
      update();
    });

    window.addEventListener('resize', update);
    update();
  });
}

// ================== ТАБЫ ==================
function initTabs() {
  const block = document.querySelector('[data-js="tabs"]');
  if (!block) return;

  const buttons = block.querySelectorAll('.tab-btn');
  const panels = block.querySelectorAll('.tab-panel');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      buttons.forEach(b => b.classList.toggle('is-active', b === btn));
      panels.forEach(p => {
        p.hidden = p.id !== target;
        p.classList.toggle('is-active', p.id === target);
      });
    });
  });
}

// ================== АККОРДЕОН ==================
function initAccordion() {
  const block = document.querySelector('[data-js="accordion"]');
  if (!block) return;

  const items = block.querySelectorAll('.faq-item');

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.faq-answer').hidden = true;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        answer.hidden = false;
      }
    });
  });
}

// ================== МОДАЛЬНОЕ ОКНО ==================
function initModal() {
  const modal = document.querySelector('[data-js="modal"]');
  if (!modal) return;

  const openButtons = document.querySelectorAll('[data-js="open-modal"]');
  const closeBtn = modal.querySelector('.modal-close');
  const overlay = modal.querySelector('.modal-overlay');
  let lastTrigger = null;

  openButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      lastTrigger = btn;
      modal.showModal();
    });
  });

  closeBtn.addEventListener('click', () => modal.close());
  overlay.addEventListener('click', () => modal.close());

  modal.addEventListener('close', () => {
    if (lastTrigger) lastTrigger.focus();
  });

  const mForm = modal.querySelector('form');
  if (mForm) {
    mForm.addEventListener('submit', (e) => {
      e.preventDefault();
      modal.close();
      mForm.reset();
    });
  }
}

// ================== ИЗБРАННОЕ ==================
function initFavorites() {
  const favButtons = document.querySelectorAll('.fav-btn');
  favButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('is-active');
    });
  });
}

// ================== COOKIE ==================
function initCookie() {
  const banner = document.querySelector('[data-js="cookie"]');
  const accept = document.querySelector('[data-js="cookie-accept"]');
  if (!banner || !accept) return;

  accept.addEventListener('click', () => { banner.hidden = true; });
}

// ================== ФОРМА ==================
function initForm() {
  const form = document.querySelector('[data-js="form"]');
  if (!form) return;

  const message = form.querySelector('[data-js="form-message"]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const agreement = form.elements.agreement.checked;
    const emailOk = email.includes('@') && email.includes('.');

    message.classList.remove('is-error', 'is-success');

    if (!name || !email || !agreement) {
      message.textContent = 'Please fill in all fields and agree to the terms.';
      message.classList.add('is-error');
      return;
    }

    if (!emailOk) {
      message.textContent = 'Please enter a valid email address.';
      message.classList.add('is-error');
      return;
    }

    message.textContent = `${name}, your message has been sent!`;
    message.classList.add('is-success');
    form.reset();
  });
}

// ================== ОТЗЫВЫ ==================
function initReviews() {
  const section = document.querySelector('[data-js="reviews"]');
  if (!section) return;

  const track = section.querySelector('.testimonials-track');
  const cards = section.querySelectorAll('.review-card');
  const dotsContainer = section.querySelector('.slider-dots');
  if (!track || !cards.length || !dotsContainer) return;

  let current = 0;

  function getVisibleCount() {
    if (window.innerWidth <= 760) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function renderDots(maxIndex) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === current ? ' is-active' : '');
      dot.setAttribute('aria-label', `Слайд ${i + 1}`);
      dot.addEventListener('click', () => {
        current = i;
        update();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function update() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, cards.length - visibleCount);

    if (current > maxIndex) current = maxIndex;

    const gap = 30;
    const cardWidth = cards[0].offsetWidth;
    const offset = current * (cardWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;
    renderDots(maxIndex);
  }

  window.addEventListener('resize', update);
  update();
}

// ================== ДИАГНОСТИКА ==================
function updateStatus() {
  const preparedComponents = document.querySelectorAll('[data-js]');
  const el = document.querySelector('[data-js-status]');

  console.log(`Подготовлено компонентов: ${preparedComponents.length}`);

  if (el) el.textContent = 'JavaScript подключён';
}

// ================== ЗАПУСК ==================
initMenu();
initDropdown();
initSliders();
initTabs();
initAccordion();
initModal();
initFavorites();
initCookie();
initForm();
initReviews();
updateStatus();