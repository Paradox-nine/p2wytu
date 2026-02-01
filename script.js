// Header scroll & active link
window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);

    document.querySelectorAll('section[id]').forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
            document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
            const link = document.querySelector(`nav a[href="#${section.id}"]`);
            if (link) link.classList.add('active');
        }
    });
});

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('nav');
navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    const icon = navToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Hero slider
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;
function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}
setInterval(nextSlide, 5000);
slides[0].classList.add('active');

// Majors: Info + Auto-scroll + Auto-activate every 1.5s
const info = {
    "Civil": "Planning, designing, and constructing infrastructure such as roads, bridges, dams, and buildings.",
    "Architecture": "Designing functional, safe, and aesthetic buildings combining art, engineering, and sustainability.",
    "Computer Engineering & IT": "The University of Engineering and Information Technology (CEIT) at WYTU is committed to developing skilled, innovative, and responsible engineering professionals through technology-based education and practical learning.",
    "Electrical Power": "Generation, transmission, distribution, and renewable energy systems.",
    "Electronic & Communication": "Electronic devices, telecommunications, signal processing, and embedded systems.",
    "Mechatronics": "Integration of mechanical, electronics, and control systems for robotics and automation.",
    "Mechanical": "Design and manufacturing of machines, engines, thermal systems, and industrial equipment.",
    "Chemical": "Chemical processes, material transformation, pharmaceuticals, and process safety.",
    "Metallurgical Engineering & Materials Science": "Study of metals and materials, including extraction, processing, alloy design, material testing, and development of advanced materials for industrial and technological applications.",
    "Textile": "Design, production, and processing of fibers, yarns, fabrics, and garments using modern textile technologies and sustainable manufacturing methods.",
    "Agriculture": "Application of engineering principles to agriculture, including farm machinery, irrigation systems, post-harvest technology, food processing, and sustainable agricultural practices."
};

const hexes = document.querySelectorAll('.hex');
const hexContainer = document.querySelector('.hex-scroll-container');
const detail = document.getElementById('detail');
let currentActiveHex = null;
let autoTimer = null;
let lastInteraction = 0;
const AUTO_INTERVAL = 700; // 1.5 seconds per hexagon
const PAUSE_AFTER_TOUCH = 4000; // pause auto for 10s after user touch

function activateHex(hex) {
    if (currentActiveHex) currentActiveHex.classList.remove('active');
    hex.classList.add('active');
    currentActiveHex = hex;

    const major = hex.getAttribute('data-major');
    detail.innerHTML = `<h2>${hex.querySelector('span').innerHTML}</h2><p>${info[major]}</p>`;
    detail.classList.add('visible');
}

function autoNextHex() {
    if (Date.now() - lastInteraction < PAUSE_AFTER_TOUCH) return;

    let nextIndex = 0;
    if (currentActiveHex) {
        const currentIndex = Array.from(hexes).indexOf(currentActiveHex);
        nextIndex = (currentIndex + 1) % hexes.length;
    }
    const nextHex = hexes[nextIndex];
    activateHex(nextHex);

    // Smooth scroll to center the active hexagon
    const hexWidth = nextHex.offsetWidth;
    const containerWidth = hexContainer.clientWidth;
    const scrollPosition = nextHex.offsetLeft - (containerWidth / 2) + (hexWidth / 2);
    hexContainer.scrollTo({ left: scrollPosition, behavior: 'smooth' });
}

function startAutoCycle() {
    autoTimer = setInterval(autoNextHex, AUTO_INTERVAL);
}

function stopAutoCycle() {
    clearInterval(autoTimer);
}

// User interaction pauses auto cycle
hexContainer.addEventListener('scroll', () => lastInteraction = Date.now());
hexContainer.addEventListener('touchstart', () => lastInteraction = Date.now());
hexContainer.addEventListener('mousedown', () => lastInteraction = Date.now());

// Click/Tap on hex
hexes.forEach(hex => {
    hex.addEventListener('click', (e) => {
        e.stopPropagation();
        activateHex(hex);
        lastInteraction = Date.now();
        stopAutoCycle();
        setTimeout(startAutoCycle, PAUSE_AFTER_TOUCH);
    });

    // Hover only on desktop
    hex.addEventListener('mouseenter', () => {
        if (window.innerWidth > 768) {
            activateHex(hex);
        }
    });
});

// Click outside on mobile resets
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && !e.target.closest('.hex') && !e.target.closest('.detail')) {
        if (currentActiveHex) {
            currentActiveHex.classList.remove('active');
            currentActiveHex = null;
        }
        detail.innerHTML = `<h2>Welcome to WYTU Majors</h2><p>Tap on any department hexagon to explore our innovative engineering programs.</p>`;
        detail.classList.remove('visible');
        lastInteraction = Date.now();
    }
});

// Start auto cycle after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        activateHex(hexes[0]); // start with first
        startAutoCycle();
    }, 1000);
});

// Registration Modal
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('registration-modal');
    const regBtns = document.querySelectorAll('.reg-btn');
    const closeBtn = document.getElementById('modal-close');

    regBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
});
const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  document
    .querySelectorAll(".fade-up")
    .forEach(el => observer.observe(el));

  function openRegistration() {
    document
      .getElementById("registration-modal")
      .classList.add("active");
  }



