// =========================================================
// Fun N Bun Premium Café Website Interactions
// =========================================================

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const header = document.querySelector('.header');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const leadForm = document.getElementById('leadForm');
const successMessage = document.getElementById('successMessage');
const revealElements = document.querySelectorAll('.reveal');

// Mobile navigation toggle
navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav after clicking a link
navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Header style on scroll + scroll to top visibility
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (window.scrollY > 420) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Simple reveal on scroll animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => observer.observe(element));

// Demo enquiry form submission
leadForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(leadForm);
  const name = (formData.get('name') || '').toString().trim();
  const phone = (formData.get('phone') || '').toString().trim();

  if (!name || !phone) {
    successMessage.textContent = 'Please enter your name and phone number.';
    successMessage.style.color = '#ff9d9d';
    return;
  }

  successMessage.textContent = `Thank you ${name}! Your enquiry has been received. We will contact you shortly.`;
  successMessage.style.color = '#81f6a4';

  leadForm.reset();
});
