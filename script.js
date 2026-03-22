// script.js - Mismo código, solo actualizo mensajes
// Menú hamburguesa
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
  });
}

const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Newsletter
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    const email = emailInput.value.trim();
    
    if (email && isValidEmail(email)) {
      showNotification('🧪 ¡Gracias por suscribirte a TextLab! Recibirás contenido tech en tu correo.', 'success');
      newsletterForm.reset();
    } else {
      showNotification('Por favor, ingresá un email válido.', 'error');
    }
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 12px 24px;
    background: ${type === 'success' ? '#2563eb' : '#ef4444'};
    color: white;
    border-radius: 40px;
    z-index: 2000;
    animation: slideIn 0.3s ease;
    font-size: 0.9rem;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// Modales
const privacyModal = document.getElementById('privacy-modal');
const cookiesModal = document.getElementById('cookies-modal');
const privacyLink = document.getElementById('privacy-link');
const cookiesLink = document.getElementById('cookies-link');
const closeButtons = document.querySelectorAll('.close-modal');

if (privacyLink) {
  privacyLink.addEventListener('click', (e) => {
    e.preventDefault();
    privacyModal.style.display = 'flex';
  });
}

if (cookiesLink) {
  cookiesLink.addEventListener('click', (e) => {
    e.preventDefault();
    cookiesModal.style.display = 'flex';
  });
}

closeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    privacyModal.style.display = 'none';
    cookiesModal.style.display = 'none';
  });
});

window.addEventListener('click', (e) => {
  if (e.target === privacyModal) privacyModal.style.display = 'none';
  if (e.target === cookiesModal) cookiesModal.style.display = 'none';
});

const acceptCookiesBtn = document.getElementById('accept-cookies');
if (acceptCookiesBtn) {
  acceptCookiesBtn.addEventListener('click', () => {
    cookiesModal.style.display = 'none';
    localStorage.setItem('cookiesAccepted', 'true');
    showNotification('🍪 Cookies aceptadas', 'success');
  });
}

// Scroll reveal
const revealElements = document.querySelectorAll('.blog-card, .feature, .gastro-item');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'all 0.5s ease';
  observer.observe(el);
});