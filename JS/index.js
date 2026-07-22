const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-links a');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle?.querySelector('i');

const applyTheme = (theme) => {
  document.body.classList.toggle('dark-theme', theme === 'dark');
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
};

const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
applyTheme(initialTheme);

themeToggle?.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
}

navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
    }
  });
});

const tabButtons = document.querySelectorAll('.tab-btn');
const skillsColumn = document.querySelector('.skills-column');
const educationPanel = document.querySelector('#education-panel');

if (tabButtons.length && skillsColumn && educationPanel) {
  const switchTab = (tab) => {
    const showEducation = tab === 'education';

    educationPanel.classList.toggle('show', showEducation);

    tabButtons.forEach(button => {
      const isActive = button.dataset.tab === tab;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      button.setAttribute('aria-selected', String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });

    const targetPanel = showEducation ? educationPanel : skillsColumn;
    targetPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    targetPanel.focus({ preventScroll: true });
  };

  tabButtons.forEach(button => {
    button.addEventListener('click', () => switchTab(button.dataset.tab));
  });

  switchTab('skills');
}

const rotatingWords = document.querySelectorAll('.cd-words-wrapper b');

if (rotatingWords.length > 1) {
  let currentWord = 0;

  const rotateWords = () => {
    rotatingWords.forEach((word, index) => {
      word.classList.remove('is-visible');
      word.classList.add('is-hidden');

      if (index === currentWord) {
        word.classList.remove('is-hidden');
        word.classList.add('is-visible');
      }
    });

    currentWord = (currentWord + 1) % rotatingWords.length;
  };

  rotateWords();
  setInterval(rotateWords, 2200);
}

ScrollReveal().reveal('.hero-text', {
  distance: '60px',
  duration: 1500,
  origin: 'left'
});

ScrollReveal().reveal('.hero-image', {
  origin: 'right',
  duration: 1500,
  distance: '80px'
});

ScrollReveal().reveal('section h2, section p, .about-grid div, .skill, .cards article, .project-grid article, form', {
  interval: 180,
  duration: 1200,
  origin: 'bottom',
  distance: '35px'
});


emailjs.init("X3c6F-N5Aj6Rl3nQF");

document.querySelector("form").addEventListener("submit", function(e){

    e.preventDefault();

    emailjs.sendForm(
        "service_t1pabpx",
        "template_rnni6gm",
        this
    ).then(() => {

        alert("Message sent successfully!");

    }).catch(() => {

        alert("Failed to send message.");

    });

});
