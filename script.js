// =================================
// SARAN R - PORTFOLIO JAVASCRIPT
// =================================

// Reveal animation when sections enter the screen

const revealElements = document.querySelectorAll(
  '.section-heading, .about-card, .info-card, .project-card, .hero-content, .hero-image'
);

revealElements.forEach(element => {
  element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});


// Active navigation link

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, {
  rootMargin: '-30% 0px -60% 0px'
});

sections.forEach(section => {
  navObserver.observe(section);
});


// Footer current year

const footerText = document.querySelector('.footer p');

if (footerText) {
  footerText.textContent =
    `Designed with passion by Saran R © ${new Date().getFullYear()}`;
}


// Console welcome message

console.log(
  '%cWelcome to Saran R Portfolio!',
  'color: #a855f7; font-size: 20px; font-weight: bold;'
);
console.log('Built with HTML, CSS and JavaScript.');
