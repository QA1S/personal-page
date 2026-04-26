/* ===========================
   Navbar scroll effect
   =========================== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  highlightActiveLink();
});

/* ===========================
   Mobile nav toggle
   =========================== */
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ===========================
   Active nav link highlight
   =========================== */
const sections = document.querySelectorAll('section[id]');

function highlightActiveLink() {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

/* ===========================
   Typing effect
   =========================== */
const roles = [
  'Software Developer',
  'UI/UX Enthusiast',
  'Full-Stack Engineer',
  'Problem Solver',
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const roleEl = document.getElementById('roleText');

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    roleEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeRole, 1800);
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 50 : 80);
}

typeRole();

/* ===========================
   Scroll-based animations
   =========================== */
const animateEls = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

animateEls.forEach(el => observer.observe(el));

/* ===========================
   Contact Form
   =========================== */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formStatus.style.color = '#f87171';
    formStatus.textContent = 'Please fill in all fields.';
    return;
  }

  /* Simulate form submission */
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    formStatus.style.color = '#4ade80';
    formStatus.textContent = '✓ Message sent! I\'ll get back to you soon.';
    contactForm.reset();
    btn.disabled = false;
    btn.textContent = 'Send Message →';
  }, 1200);
});

/* ===========================
   Footer year
   =========================== */
document.getElementById('year').textContent = new Date().getFullYear();
