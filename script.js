
/*
========================================
 Football Shop
 JavaScript by Sina Sarvin
 Project Creator: Sina Sarvin
========================================
*/

// nav toggle (mobile)
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));
}

// scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// product filter (products page)
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    productCards.forEach(card => {
      const show = cat === 'all' || card.dataset.category === cat;
      card.style.display = show ? '' : 'none';
      if (show) {
        card.classList.remove('reveal', 'in');
        void card.offsetWidth;
        card.classList.add('reveal');
        requestAnimationFrame(() => card.classList.add('in'));
      }
    });
  });
});

// add-to-cart micro interaction
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const original = btn.textContent;
    btn.textContent = '✓';
    btn.style.background = 'var(--primary)';
    btn.style.color = 'var(--bg)';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = 'transparent';
      btn.style.color = 'var(--primary)';
    }, 900);
  });
});

// contact form fake submit
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const note = contactForm.querySelector('.form-note');
    note.classList.add('show');
    contactForm.reset();
    setTimeout(() => note.classList.remove('show'), 4000);
  });
}
