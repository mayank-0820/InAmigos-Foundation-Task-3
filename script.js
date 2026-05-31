// ========== SMOOTH SCROLL ==========
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
 
// ========== HAMBURGER / MOBILE MENU ==========
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
 
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
 
function closeMobile() {
  mobileMenu.classList.remove('open');
}
 
// ========== NAVBAR SHADOW ON SCROLL ==========
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
 
// ========== CONTACT FORM SUBMIT ==========
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
 
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmessage').value.trim();
 
  if (!name || !email || !message) return;
 
  // Simulate form submission
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
 
  setTimeout(() => {
    contactForm.reset();
    submitBtn.textContent = 'Send message →';
    submitBtn.disabled = false;
    formSuccess.style.display = 'flex';
    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  }, 1200);
});
 
// ========== ANIMATE STATS ON SCROLL ==========
function animateCount(el, target, suffix = '') {
  let current = 0;
  const increment = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current.toLocaleString() + suffix;
  }, 20);
}
 
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums[0] && animateCount(nums[0], 120, 'K+');
      nums[1] && animateCount(nums[1], 850, '+');
      nums[2] && animateCount(nums[2], 94, '%');
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.4 });
 
const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);
 
// ========== FADE-IN SECTIONS ON SCROLL ==========
const style = document.createElement('style');
style.textContent = `
  .fade-in { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
 
document.querySelectorAll('.service-card, .course-row, .stat-card').forEach(el => {
  el.classList.add('fade-in');
});
 
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
 
document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
 
// ========== ACTIVE NAV LINK HIGHLIGHT ==========
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.nav-links a');
 
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? '#1a1a1a' : '';
    link.style.fontWeight = link.getAttribute('href') === '#' + current ? '600' : '';
  });
});
