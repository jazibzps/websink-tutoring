/* ============================================
   ONLINE TUTORING — Main JS
   ============================================ */

/* ---------- Navbar Scroll ---------- */
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

/* ---------- Mobile Menu ---------- */
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    const isOpen = mobileMenu.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });
}

/* ---------- Scroll Reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- Animated Counter ---------- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ---------- FAQ Accordion ---------- */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ---------- Testimonial Carousel ---------- */
(function () {
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.testimonial-controls .dot');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let perView = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
  const total = Math.ceil(cards.length / perView);

  function goTo(idx) {
    current = (idx + total) % total;
    const offset = current * (100 / perView) * perView;
    track.style.transform = `translateX(-${(current * 100 / total)}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  let autoplay = setInterval(() => goTo(current + 1), 4500);
  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoplay));
  track.parentElement.addEventListener('mouseleave', () => { autoplay = setInterval(() => goTo(current + 1), 4500); });

  window.addEventListener('resize', () => {
    perView = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
    goTo(0);
  });
})();

/* ---------- Tutor Horizontal Scroll ---------- */
(function () {
  const scroll = document.querySelector('.tutors-scroll');
  const prevBtn = document.querySelector('.scroll-btn.prev');
  const nextBtn = document.querySelector('.scroll-btn.next');
  if (!scroll) return;
  const cardWidth = 280 + 24;
  if (prevBtn) prevBtn.addEventListener('click', () => scroll.scrollBy({ left: -cardWidth * 2, behavior: 'smooth' }));
  if (nextBtn) nextBtn.addEventListener('click', () => scroll.scrollBy({ left: cardWidth * 2, behavior: 'smooth' }));
})();

/* ---------- Filter Toggle (Browse page) ---------- */
document.querySelectorAll('.filter-check input').forEach(cb => {
  cb.addEventListener('change', filterTutors);
});

const rangeSlider = document.querySelector('.range-slider');
if (rangeSlider) {
  rangeSlider.addEventListener('input', (e) => {
    const label = document.querySelector('.range-max');
    if (label) label.textContent = '$' + e.target.value;
    filterTutors();
  });
}

const searchInput = document.querySelector('.search-input');
if (searchInput) {
  searchInput.addEventListener('input', filterTutors);
}

const sortSelect = document.querySelector('.sort-select');
if (sortSelect) sortSelect.addEventListener('change', filterTutors);

function filterTutors() {
  const cards = document.querySelectorAll('.tutors-grid .tutor-card');
  const query = searchInput ? searchInput.value.toLowerCase() : '';
  const checkedSubjects = [...document.querySelectorAll('.filter-check input:checked')].map(cb => cb.value);

  let visible = 0;
  cards.forEach(card => {
    const name = (card.dataset.name || '').toLowerCase();
    const subject = (card.dataset.subject || '').toLowerCase();
    const matchSearch = !query || name.includes(query) || subject.includes(query);
    const matchSubject = checkedSubjects.length === 0 || checkedSubjects.includes(subject);
    const show = matchSearch && matchSubject;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  const countEl = document.querySelector('.results-count');
  if (countEl) countEl.textContent = visible + ' tutors found';
}

/* ---------- Booking Form (Tutor Profile) ---------- */
const bookingForm = document.querySelector('.booking-form-submit');
if (bookingForm) {
  bookingForm.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('🎉 Session request sent! You\'ll get a confirmation shortly.');
  });
}

/* ---------- Time Slot Selection ---------- */
document.querySelectorAll('.time-slot.available').forEach(slot => {
  slot.addEventListener('click', () => {
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    slot.classList.add('selected');
    slot.style.background = 'var(--primary)';
    slot.style.color = 'white';
    showToast('✅ Time slot selected: ' + slot.textContent);
  });
});

/* ---------- Login Form ---------- */
const loginForm = document.querySelector('.login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector('.login-submit');
    const originalText = btn.textContent;
    btn.textContent = 'Signing in…';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      showToast('🎉 Login successful! Redirecting…');
    }, 1600);
  });
}

/* ---------- Newsletter ---------- */
const newsletter = document.querySelector('.newsletter-form');
if (newsletter) {
  newsletter.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletter.querySelector('input');
    if (input.value) {
      showToast('📧 Subscribed! Check your inbox for a welcome email.');
      input.value = '';
    }
  });
}

/* ---------- Toast ---------- */
function showToast(message, duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">ℹ️</span><span>${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => { requestAnimationFrame(() => toast.classList.add('show')); });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

/* ---------- Active Nav Link ---------- */
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();
