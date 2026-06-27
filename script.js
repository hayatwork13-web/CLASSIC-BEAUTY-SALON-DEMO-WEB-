/*
 * Classic Beauty Salon - Premium Interactivity Script
 * Timeless Luxury & Conversion-Focused Design
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- 1. Sticky Navigation Bar & Progress Bar ---
  const header = document.getElementById('main-header');
  const scrollProgress = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;

    // Update progress bar
    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    // Shrink header on scroll
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('py-3', 'shadow-md', 'bg-white/95');
        header.classList.remove('py-5', 'bg-glass');
      } else {
        header.classList.add('py-5', 'bg-glass');
        header.classList.remove('py-3', 'shadow-md', 'bg-white/95');
      }
    }
  });

  // --- 2. Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        if (mobileMenu.classList.contains('hidden')) {
          icon.setAttribute('data-lucide', 'menu');
        } else {
          icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons();
      }
    });

    // Close menu on link click
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // --- 3. Active Nav Link Highlight (Intersection Observer) ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserverOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove('active', 'text-accentRose');
          link.classList.add('text-textDark');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active', 'text-accentRose');
            link.classList.remove('text-textDark');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // --- 4. Service Categories Tabs ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const serviceCategories = document.querySelectorAll('.service-category');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCategory = btn.getAttribute('data-tab');

      // Update button state
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update visible service groups
      serviceCategories.forEach(category => {
        if (targetCategory === 'all' || category.id === `cat-${targetCategory}`) {
          category.style.display = 'block';
          // Force reflow and re-reveal items
          const items = category.querySelectorAll('.scroll-reveal');
          items.forEach(item => item.classList.add('show'));
        } else {
          category.style.display = 'none';
        }
      });
    });
  });

  // --- 5. Testimonial Slider / Carousel ---
  const sliderTrack = document.getElementById('testimonial-track');
  const testimonials = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  
  let currentSlide = 0;
  const slideCount = testimonials.length;
  let autoplayInterval;

  function updateSlider() {
    if (!sliderTrack || testimonials.length === 0) return;
    
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update dots
    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('active', 'bg-accentRose');
        dot.classList.remove('bg-borders');
      } else {
        dot.classList.remove('active', 'bg-accentRose');
        dot.classList.add('bg-borders');
      }
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    updateSlider();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    updateSlider();
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      currentSlide = parseInt(e.target.getAttribute('data-slide'));
      updateSlider();
      resetAutoplay();
    });
  });

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 6000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  if (sliderTrack) {
    startAutoplay();
    
    // Pause autoplay on mouse enter
    const container = sliderTrack.parentElement;
    if (container) {
      container.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
      container.addEventListener('mouseleave', startAutoplay);
    }
  }

  // --- 6. Smooth Scroll Reveal ---
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.05
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        // Unobserve once revealed to keep animations clean
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- 7. Back To Top Button ---
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (backToTopBtn) {
      if (window.scrollY > 500) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 8. Appointment Form to WhatsApp Integration ---
  const appointmentForm = document.getElementById('appointment-form');
  const phoneInput = document.getElementById('client-phone');

  // Input formatting for phone number
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      // Allow only numbers and leading +
      let clean = e.target.value.replace(/[^0-9+]/g, '');
      e.target.value = clean;
    });
  }

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect values
      const name = document.getElementById('client-name').value.trim();
      const phone = document.getElementById('client-phone').value.trim();
      const service = document.getElementById('client-service').value;
      const date = document.getElementById('client-date').value;
      const notes = document.getElementById('client-notes').value.trim() || 'No special requests';

      // Validation
      if (!name || !phone || !service || !date) {
        alert('Please fill in all required fields.');
        return;
      }

      // Format WhatsApp Message
      const businessNumber = '923154812990';
      const greeting = `Hello Classic Beauty Salon! I would like to book an appointment for a luxury beauty session.`;
      const messageBody = `
✨ *APPOINTMENT BOOKING REQUEST* ✨
-----------------------------------------
👤 *Name:* ${name}
📞 *Phone/WhatsApp:* ${phone}
💅 *Service Desired:* ${service}
📅 *Preferred Date:* ${date}
💬 *Special Notes:* ${notes}
-----------------------------------------
Please confirm if this slot is available. Thank you!`;

      // Encode for URL
      const encodedMessage = encodeURIComponent(greeting + '\n' + messageBody);
      const whatsappURL = `https://wa.me/${businessNumber}?text=${encodedMessage}`;

      // Open in a new tab
      window.open(whatsappURL, '_blank');

      // Optional: Reset form or show success message
      appointmentForm.reset();
      
      // Show elegant success notification overlay
      showToastNotification('Your booking request was generated! Opening WhatsApp...');
    });
  }

  // Quick helper to show a toast message instead of annoying alert boxes
  function showToastNotification(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 bg-glass border border-borders text-textDark px-6 py-3 rounded-full shadow-lg z-[9999] text-sm font-medium transition-all duration-500 opacity-0 translate-y-4 flex items-center gap-2';
    toast.innerHTML = `<i data-lucide="check-circle-2" class="text-accentRose w-4 h-4"></i> <span>${message}</span>`;
    
    document.body.appendChild(toast);
    if (typeof lucide !== 'undefined') {
      lucide.createIcons({ attrs: { class: 'text-accentRose w-4 h-4' } });
    }

    // Trigger transition
    setTimeout(() => {
      toast.classList.remove('opacity-0', 'translate-y-4');
      toast.classList.add('opacity-100', 'translate-y-0');
    }, 50);

    // Fade out and remove
    setTimeout(() => {
      toast.classList.remove('opacity-100', 'translate-y-0');
      toast.classList.add('opacity-0', 'translate-y-4');
      setTimeout(() => {
        toast.remove();
      }, 500);
    }, 4000);
  }
});
