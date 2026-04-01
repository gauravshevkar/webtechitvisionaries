/**
 * script.js — WebTech IT Visionaries
 * Handles: navbar, theme toggle, typing animation,
 *          job filter, apply modal, AOS, toast, contact form
 */

/* ══════════════════════════════════════════
   THEME TOGGLE (Dark / Light)
══════════════════════════════════════════ */
(function initTheme() {
  const saved = localStorage.getItem('wt_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcons(saved);
})();

function updateThemeIcons(theme) {
  const sun  = document.getElementById('iconSun');
  const moon = document.getElementById('iconMoon');
  if (!sun || !moon) return;
  if (theme === 'dark') {
    sun.style.display  = 'inline';
    moon.style.display = 'none';
  } else {
    sun.style.display  = 'none';
    moon.style.display = 'inline';
  }
}

const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('wt_theme', next);
    updateThemeIcons(next);
  });
}

/* ══════════════════════════════════════════
   NAVBAR — sticky + scrolled shadow
══════════════════════════════════════════ */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ── Hamburger (mobile) ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  // Close on nav-item click
  navLinks.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id]');
if (sections.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const link = document.querySelector(`.nav-item[href="#${e.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => io.observe(s));
}

/* ══════════════════════════════════════════
   TYPING ANIMATION (Hero)
══════════════════════════════════════════ */
const typedEl = document.getElementById('typedText');
if (typedEl) {
  const words  = ['Dream Team', 'Global Mission', 'Next Chapter', 'Bold Future'];
  let   wi     = 0;
  let   ci     = 0;
  let   typing = true;

  function typeLoop() {
    const word = words[wi];
    if (typing) {
      typedEl.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        typing = false;
        setTimeout(typeLoop, 1800); // pause at full word
        return;
      }
    } else {
      typedEl.textContent = word.slice(0, --ci);
      if (ci === 0) {
        wi     = (wi + 1) % words.length;
        typing = true;
        setTimeout(typeLoop, 300);
        return;
      }
    }
    setTimeout(typeLoop, typing ? 80 : 45);
  }
  typeLoop();
}

/* ══════════════════════════════════════════
   JOB FILTER
══════════════════════════════════════════ */
const filterBtns = document.querySelectorAll('.filter-btn');
const jobCards   = document.querySelectorAll('.job-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    jobCards.forEach(card => {
      if (filter === 'all' || card.dataset.location === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ══════════════════════════════════════════
   SCROLL REVEAL (lightweight AOS)
══════════════════════════════════════════ */
const aosEls = document.querySelectorAll('[data-aos]');
if (aosEls.length) {
  const aosObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        aosObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  aosEls.forEach(el => aosObserver.observe(el));
}

/* ══════════════════════════════════════════
   APPLY MODAL
══════════════════════════════════════════ */
const applyModal = document.getElementById('applyModal');
const applyForm  = document.getElementById('applyForm');

function openApplyModal(jobTitle) {
  document.getElementById('modalJobTitle').textContent = jobTitle;
  applyModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeApplyModal() {
  applyModal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on overlay click
if (applyModal) {
  applyModal.addEventListener('click', e => {
    if (e.target === applyModal) closeApplyModal();
  });
}
// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeApplyModal();
});

// Form submission
if (applyForm) {
  applyForm.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('applyName').value.trim();
    const email = document.getElementById('applyEmail').value.trim();
    if (!name || !email) {
      showToast('Please fill in your name and email.', 'error');
      return;
    }
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      showToast('Enter a valid email address.', 'error');
      return;
    }
    closeApplyModal();
    showToast(`🎉 Application submitted! We'll reach out soon, ${name}.`, 'success');
    applyForm.reset();
  });
}

/* ══════════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════════ */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('✅ Message sent! Our team will reply within 24 hours.', 'success');
    contactForm.reset();
  });
}

/* ══════════════════════════════════════════
   TOAST UTILITY
══════════════════════════════════════════ */
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent   = msg;
  toast.className     = `toast show ${type}`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3600);
}

/* ══════════════════════════════════════════
   HERO BUTTON SMOOTH SCROLL
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ══════════════════════════════════════════
   JOB CARD STAGGERED REVEAL (extra polish)
══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.job-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 60}ms`;
  });
  document.querySelectorAll('.value-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
  });
});
