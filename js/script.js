// ==================== DOM READY ==================== 
document.addEventListener('DOMContentLoaded', function() {
  initializeNavbar();
  initializeScrollAnimations();
  initializeFormValidation();
  initializeModelGallery();
  updateActiveNavLink();
});

// ==================== NAVBAR FUNCTIONS ==================== 
function initializeNavbar() {
  const navbar = document.querySelector('.navbar-collapse');
  const navLinks = document.querySelectorAll('.nav-link');

  // Close navbar when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      const bsCollapse = new bootstrap.Collapse(navbar, {
        toggle: false
      });
      if (navbar.classList.contains('show')) {
        bsCollapse.hide();
      }
    });
  });

  // Update active link on scroll
  window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ==================== SCROLL ANIMATIONS ==================== 
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.card, .course-card, .faculty-card, .gallery-item').forEach(el => {
    observer.observe(el);
  });
}

// ==================== FORM VALIDATION ==================== 
function initializeFormValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      if (!form.checkValidity() === false) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    });
  });
}

// ==================== CONTACT FORM SUBMISSION ==================== 
function submitContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  
  if (form.checkValidity() === false) {
    form.classList.add('was-validated');
    return false;
  }

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Simulate form submission
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

  setTimeout(function() {
    // In a real scenario, you would send this to a server
    console.log('Form Data:', data);
    
    // Show success message
    const successMsg = document.getElementById('successMessage');
    successMsg.style.display = 'block';
    
    // Reset form
    form.reset();
    form.classList.remove('was-validated');
    
    // Reset button
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;

    // Hide success message after 5 seconds
    setTimeout(function() {
      successMsg.style.display = 'none';
    }, 5000);
  }, 1500);

  return false;
}

// ==================== GALLERY MODAL ==================== 
function initializeModelGallery() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('galleryModal');
  
  if (!modal) return;

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', function() {
      const img = item.querySelector('img');
      const modalImg = document.getElementById('modalGalleryImage');
      const modalCaption = document.getElementById('modalGalleryCaption');
      
      if (img && modalImg) {
        modalImg.src = img.src;
        modalCaption.textContent = img.alt || 'College Gallery';
        
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
      }
    });
  });
}

// ==================== FILTER GALLERY ==================== 
function filterGallery(category) {
  const items = document.querySelectorAll('[data-category]');
  const buttons = document.querySelectorAll('[data-filter]');

  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  items.forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = 'block';
      setTimeout(() => {
        item.style.opacity = '1';
      }, 50);
    } else {
      item.style.opacity = '0';
      setTimeout(() => {
        item.style.display = 'none';
      }, 300);
    }
  });
}

// ==================== COUNTER ANIMATION ==================== 
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  counters.forEach(counter => {
    const target = parseInt(counter.textContent);
    const increment = target / 50;
    let current = 0;

    const updateCounter = () => {
      if (current < target) {
        current += increment;
        counter.textContent = Math.floor(current) + '+';
        setTimeout(updateCounter, 30);
      } else {
        counter.textContent = target + '+';
      }
    };

    // Start animation when element comes into view
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        updateCounter();
        observer.unobserve(counter);
      }
    }, { threshold: 0.5 });

    observer.observe(counter);
  });
}

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// ==================== NAVBAR TOGGLE ACTIVE STATE ==================== 
const navbarToggle = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

if (navbarToggle) {
  navbarToggle.addEventListener('click', function() {
    navbarCollapse.classList.toggle('show');
  });
}

// ==================== LOAD ANIMATIONS ON PAGE LOAD ==================== 
window.addEventListener('load', function() {
  animateCounters();
  
  // Animate hero content
  const heroContent = document.querySelector('.hero-content');
  const heroImage = document.querySelector('.hero-image');
  
  if (heroContent) {
    heroContent.style.animation = 'fadeInUp 0.8s ease-out';
  }
  
  if (heroImage) {
    heroImage.style.animation = 'fadeInUp 0.8s ease-out 0.3s backwards';
  }
});

// ==================== BACK TO TOP BUTTON ==================== 
function createBackToTopButton() {
  const button = document.createElement('button');
  button.innerHTML = '<i class="fas fa-arrow-up"></i>';
  button.className = 'back-to-top';
  button.id = 'backToTop';
  document.body.appendChild(button);

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      button.style.display = 'block';
    } else {
      button.style.display = 'none';
    }
  });

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ==================== PRINT PAGE FUNCTION ==================== 
function printPage() {
  window.print();
}

// ==================== DOWNLOAD PDF FUNCTION ==================== 
function downloadResource(filename) {
  const link = document.createElement('a');
  link.href = `/downloads/${filename}`;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Call back to top button creation
document.addEventListener('DOMContentLoaded', createBackToTopButton);

// ==================== UTILITY FUNCTIONS ==================== 
// Scroll to element
function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Toggle dropdown menu
function toggleDropdown(id) {
  const dropdown = document.getElementById(id);
  if (dropdown) {
    dropdown.classList.toggle('show');
  }
}

// Format phone number
function formatPhoneNumber(phone) {
  return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3');
}

// ==================== LAZY LOADING IMAGES ==================== 
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// ==================== COOKIE CONSENT ==================== 
function initalizeCookieConsent() {
  const consentBanner = document.getElementById('cookieConsent');
  const acceptBtn = document.getElementById('acceptCookies');

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'accepted');
      if (consentBanner) {
        consentBanner.style.display = 'none';
      }
    });
  }

  // Check if user has already accepted
  if (localStorage.getItem('cookieConsent') === 'accepted' && consentBanner) {
    consentBanner.style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', initalizeCookieConsent);
