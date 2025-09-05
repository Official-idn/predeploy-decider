document.addEventListener('DOMContentLoaded', () => {
  // Fungsi untuk inisialisasi particles dengan error handling
  const initParticles = () => {
    // Check if particles container exists (using class selector)
    const particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) {
      console.log('Particles container not found, skipping particles animation');
      return;
    }

    // Add ID to the container if it doesn't have one
    if (!particlesContainer.id) {
      particlesContainer.id = 'hero-particles';
    }

    if (typeof particlesJS !== 'undefined') {
      particlesJS('hero-particles', {
        "particles": {
          "number": {
            "value": 80, // Jumlah titik
            "density": {
              "enable": true,
              "value_area": 800
            }
          },
          "color": {
            "value": "#ffffff" // Warna titik
          },
          "shape": {
            "type": "circle"
          },
          "opacity": {
            "value": 0.5,
            "random": false
          },
          "size": {
            "value": 3,
            "random": true
          },
          "line_linked": {
            "enable": true,
            "distance": 150, // Jarak maksimal untuk garis menyambung
            "color": "#ffffff", // Warna garis
            "opacity": 0.2, // Transparansi garis
            "width": 1
          },
          "move": {
            "enable": true,
            "speed": 2, // Kecepatan gerak titik
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false
          }
        },
        "interactivity": {
          "detect_on": "canvas",
          "events": {
            "onhover": {
              "enable": true,
              "mode": "grab" // Efek saat kursor mendekat
            },
            "onclick": {
              "enable": true,
              "mode": "push" // Efek saat diklik
            },
            "resize": true
          },
          "modes": {
            "grab": {
              "distance": 140,
              "line_linked": {
                "opacity": 0.5
              }
            },
            "push": {
              "particles_nb": 4
            }
          }
        },
        "retina_detect": true
      });
    } else {
      console.log('Particles.js not loaded, skipping particles animation');
    }
  };

  // Coba inisialisasi particles
  if (typeof particlesJS !== 'undefined') {
    initParticles();
  } else {
    // Tunggu library dimuat (untuk defer)
    window.addEventListener('load', () => {
      setTimeout(initParticles, 100);
    });
  }

    // 1. STICKY HEADER
    const header = document.getElementById('main-header');
    if (header) {
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            // Clear previous timeout
            clearTimeout(scrollTimeout);

            // Use timeout to improve performance
            scrollTimeout = setTimeout(() => {
                const scrollY = window.scrollY;
                if (scrollY > 50) {
                    if (!header.classList.contains('scrolled')) {
                        header.classList.add('scrolled');
                    }
                } else {
                    if (header.classList.contains('scrolled')) {
                        header.classList.remove('scrolled');
                    }
                }
            }, 10);
        });

        // Also trigger on page load in case user refreshes while scrolled
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        }
    }

    // 2. HAMBURGER MENU (MOBILE)
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Ganti ikon hamburger ke 'X' saat menu aktif
            const icon = hamburger.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. FAQ ACCORDION
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const answer = item.querySelector('.faq-answer');
            const isOpen = item.classList.contains('active');

            // Tutup semua item lain
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Buka/tutup item yang diklik
            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            }
        });
    });

    // 4. GSAP ANIMATIONS (jika GSAP di-load)
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Section Animation on Load - Check for different hero sections
        const heroH1 = document.querySelector('#hero h1') || document.querySelector('#pricing-hero h1') || document.querySelector('#about-hero h1') || document.querySelector('#contact-hero h1');
        const heroP = document.querySelector('#hero p') || document.querySelector('#pricing-hero p') || document.querySelector('#about-hero p') || document.querySelector('#contact-hero p');
        const heroButton = document.querySelector('#hero .cta-button') || document.querySelector('#hero .btn') || document.querySelector('#pricing-hero .btn') || document.querySelector('#about-hero .btn') || document.querySelector('#contact-hero .btn');

        if (heroH1) gsap.from(heroH1, { duration: 1, y: 50, opacity: 0, ease: 'power3.out', delay: 0.2 });
        if (heroP) gsap.from(heroP, { duration: 1, y: 50, opacity: 0, ease: 'power3.out', delay: 0.5 });
        if (heroButton) gsap.from(heroButton, { duration: 1, y: 50, opacity: 0, ease: 'power3.out', delay: 0.8 });

        // Animate Elements on Scroll
        const sectionsToAnimate = ['.feature-card', '.pricing-card', '.team-member-card', '.faq-item'];
        sectionsToAnimate.forEach(selector => {
            gsap.utils.toArray(selector).forEach(elem => {
                gsap.from(elem, {
                    scrollTrigger: {
                        trigger: elem,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    },
                    opacity: 0,
                    y: 60,
                    duration: 0.8,
                    ease: 'power3.out'
                });
            });
        });
    }

});