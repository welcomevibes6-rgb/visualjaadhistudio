/* ============================================
   VISUAL JAADHY STUDIOS — Premium JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Navbar Scroll ─────────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Active nav highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  function setActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', setActiveNav);

  // ─── Mobile Menu ───────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // ─── Hero Slideshow ────────────────────────
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('heroDots');
  let currentSlide = 0;
  let slideInterval;
  let activeAnimations = [];

  // Split titles into spans on load for letter-by-letter cinematic animation
  const heroTitles = document.querySelectorAll('.hero-title');
  heroTitles.forEach(title => {
    const text = title.textContent.trim();
    title.innerHTML = '';
    [...text].forEach(char => {
      const span = document.createElement('span');
      span.classList.add('letter');
      if (char === ' ') {
        span.classList.add('space');
      } else {
        span.textContent = char;
      }
      title.appendChild(span);
    });
  });

  function clearActiveAnimations() {
    activeAnimations.forEach(timeoutId => clearTimeout(timeoutId));
    activeAnimations = [];
  }

  function animateSlideContent(index) {
    clearActiveAnimations();
    const activeSlide = slides[index];
    const letters = activeSlide.querySelectorAll('.hero-title .letter');
    const subtitle = activeSlide.querySelector('.hero-subtitle');
    const btn = activeSlide.querySelector('.btn-gold');

    // Reset animated classes on all slides
    slides.forEach(slide => {
      slide.querySelectorAll('.hero-title .letter').forEach(l => l.classList.remove('visible'));
      const sub = slide.querySelector('.hero-subtitle');
      if (sub) sub.classList.remove('animate-in');
      const b = slide.querySelector('.btn-gold');
      if (b) b.classList.remove('animate-in');
    });

    // Animate letters one by one smoothly
    let delay = 100;
    letters.forEach(letter => {
      const tId = setTimeout(() => {
        letter.classList.add('visible');
      }, delay);
      activeAnimations.push(tId);
      delay += 50;
    });

    // Animate subtitle after heading completes
    const subtitleDelay = delay + 150;
    const subTId = setTimeout(() => {
      if (subtitle) subtitle.classList.add('animate-in');
    }, subtitleDelay);
    activeAnimations.push(subTId);

    // Animate button last with subtle scale animation
    const btnDelay = subtitleDelay + 300;
    const btnTId = setTimeout(() => {
      if (btn) btn.classList.add('animate-in');
    }, btnDelay);
    activeAnimations.push(btnTId);
  }

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('hero-dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.hero-dot');

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    animateSlideContent(currentSlide);
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5500);
  }

  // Initialize first slide animations
  animateSlideContent(0);
  startSlideshow();

  // Pause on hover
  const hero = document.querySelector('.hero');
  hero.addEventListener('mouseenter', () => clearInterval(slideInterval));
  hero.addEventListener('mouseleave', startSlideshow);

  // ─── Services Interactive ──────────────────
  const serviceItems = document.querySelectorAll('.service-item');
  const serviceImages = document.querySelectorAll('#serviceImageContainer img');

  serviceItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
      serviceItems.forEach(si => si.classList.remove('active'));
      serviceImages.forEach(img => img.classList.remove('active'));
      item.classList.add('active');
      if (serviceImages[index]) serviceImages[index].classList.add('active');
    });
    item.addEventListener('click', () => {
      serviceItems.forEach(si => si.classList.remove('active'));
      serviceImages.forEach(img => img.classList.remove('active'));
      item.classList.add('active');
      if (serviceImages[index]) serviceImages[index].classList.add('active');
    });
  });

  // ─── Portfolio Filter ─────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeInUp 0.6s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ─── Lightbox ─────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');

  portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img').src;
      lightboxImg.src = src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ─── Scroll Reveal ────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  function checkReveal() {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const triggerPoint = windowHeight * 0.88;
      if (rect.top < triggerPoint) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  window.addEventListener('load', checkReveal);
  // Initial check
  checkReveal();

  // ─── Stagger feature cards ────────────────
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
  });

  // ─── Counter animation for stats ─────────
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) return;
    const aboutSection = document.getElementById('about');
    if (!aboutSection) return;
    const rect = aboutSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.7) {
      statsAnimated = true;
      statNumbers.forEach(el => {
        const text = el.textContent;
        const match = text.match(/(\d+)/);
        if (!match) return;
        const target = parseInt(match[1]);
        const suffix = text.replace(match[1], '');
        let current = 0;
        const increment = Math.max(1, Math.floor(target / 60));
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + suffix;
        }, 25);
      });
    }
  }

  window.addEventListener('scroll', animateStats);

  // ─── Smooth scroll for anchor links ───────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = navbar.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});

// ─── Global Functions ───────────────────────
function closeMobile() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
  document.body.style.overflow = '';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.btn-submit');
  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.7';

  setTimeout(() => {
    btn.textContent = 'Message Sent ✓';
    btn.style.background = '#2d8f4e';
    btn.style.borderColor = '#2d8f4e';
    btn.style.opacity = '1';
    form.reset();

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 3000);
  }, 1200);
}

// CSS animation for portfolio filter
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);
