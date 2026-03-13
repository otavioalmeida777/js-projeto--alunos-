// ================= CONTROLE DO MENU MOBILE =================
const menuIcon = document.querySelector('#menu-icon');
const navList = document.querySelector('.navlist');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('bx-x');
  navList.classList.toggle('open');

  document.body.style.overflow =
    navList.classList.contains('open') ? 'hidden' : 'auto';
});

// Fechar menu ao clicar em links
document.querySelectorAll('.navlist a').forEach(link => {
  link.addEventListener('click', () => {
    menuIcon.classList.remove('bx-x');
    navList.classList.remove('open');
    document.body.style.overflow = 'auto';
  });
});

// Fechar menu ao rolar
window.addEventListener('scroll', () => {
  if (navList.classList.contains('open')) {
    menuIcon.classList.remove('bx-x');
    navList.classList.remove('open');
    document.body.style.overflow = 'auto';
  }
});

// ================= NAVEGAÇÃO ATIVA =================
const navLinks = document.querySelectorAll('.navlist a');

function activeLink() {
  navLinks.forEach(item => item.classList.remove('active'));
  this.classList.add('active');
}

navLinks.forEach(link => link.addEventListener('click', activeLink));

// ================= MODO CLARO / ESCURO =================
function toggleMode() {
  const html = document.documentElement;
  html.classList.toggle('light');

  const mode = html.classList.contains('light') ? 'light' : 'dark';
  localStorage.setItem('theme', mode);

  updateTextColor();
}

const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  document.documentElement.classList.toggle('light', savedTheme === 'light');
}

// ================= ANIMAÇÃO DO TÍTULO =================
const titleElement = document.querySelector('#name');
const text = "otavio almeida";

let index = 0;
let isTyping = true;
let currentColor =
  document.documentElement.classList.contains('light') ? 'black' : '#fff';

function animateText() {
  if (!titleElement) return;

  if (isTyping) {
    if (index < text.length) {
      titleElement.textContent = text.slice(0, index + 1);
      index++;
    } else {
      isTyping = false;
    }
  } else {
    if (index > 1) {
      titleElement.textContent = text.slice(0, index - 1);
      index--;
    } else {
      isTyping = true;

      currentColor =
        currentColor ===
        (document.documentElement.classList.contains('light')
          ? 'black'
          : '#fff')
          ? '#C94C16'
          : document.documentElement.classList.contains('light')
          ? 'black'
          : '#fff';

      titleElement.style.color = currentColor;
    }
  }

  setTimeout(animateText, 150);
}

function updateTextColor() {
  currentColor =
    document.documentElement.classList.contains('light') ? 'black' : '#fff';

  if (titleElement) titleElement.style.color = currentColor;
}

document.addEventListener('DOMContentLoaded', animateText);
updateTextColor();

// ================= ANIMAÇÃO DA HOME =================
const homeSection = document.querySelector('#home');

if (homeSection) {
  homeSection.style.opacity = '0';
  homeSection.style.transform = 'translateY(20px)';
  homeSection.style.transition = 'opacity 1s ease, transform 1s ease';

  setTimeout(() => {
    homeSection.style.opacity = '1';
    homeSection.style.transform = 'translateY(0)';
  }, 100);
}

// ================= ANIMAÇÃO DAS SEÇÕES =================
const sections = document.querySelectorAll('section');

sections.forEach((section, index) => {
  section.style.opacity = '0';
  section.style.transition = 'opacity 1s, transform 1s';

  if (index !== 0) {
    if (index === 1) section.style.transform = 'translateY(100px)';
    if (index === 2) section.style.transform = 'scale(0.8)';
    if (index === 3) section.style.transform = 'rotateY(90deg)';
  }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
    }
  });
});

sections.forEach(section => observer.observe(section));

// ================= BOTÃO VOLTAR AO TOPO =================
const topBtn = document.querySelector('.top a');

if (topBtn) {
  topBtn.addEventListener('click', e => {
    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ================= CARROSSEL =================
const carouselSlides = document.querySelector('.carousel-slides');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.querySelector('.carousel-button.prev');
const nextButton = document.querySelector('.carousel-button.next');

let currentSlide = 0;
let autoSlideInterval;

function showSlide(index) {
  if (!slides.length) return;

  slides.forEach(slide => {
    slide.classList.remove('active');
    slide.style.display = 'none';
  });

  if (index < 0) currentSlide = slides.length - 1;
  else if (index >= slides.length) currentSlide = 0;
  else currentSlide = index;

  slides[currentSlide].classList.add('active');
  slides[currentSlide].style.display = 'flex';
}

function nextSlide() {
  showSlide(currentSlide + 1);
  resetAutoSlide();
}

function prevSlide() {
  showSlide(currentSlide - 1);
  resetAutoSlide();
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

if (nextButton) nextButton.addEventListener('click', nextSlide);
if (prevButton) prevButton.addEventListener('click', prevSlide);

window.addEventListener('load', () => {
  showSlide(currentSlide);
  startAutoSlide();
});

// ================= FORMULÁRIO =================
const contactForm = document.getElementById('contactForm');
const thankYouMessage = document.getElementById('thankYouMessage');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    thankYouMessage.style.display = 'block';

    const formData = new FormData(contactForm);

    fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    })
      .then(response => {
        if (response.ok) {
          setTimeout(() => window.location.reload(), 2000);
        } else {
          alert('Erro ao enviar formulário.');
        }
      })
      .catch(() => alert('Erro na conexão.'));
  });
}

// ================= ANIMAÇÃO SOBRE =================
const aboutSection = document.querySelector('.about');

function checkAboutVisibility() {
  if (!aboutSection) return;

  const rect = aboutSection.getBoundingClientRect();
  const windowHeight =
    window.innerHeight || document.documentElement.clientHeight;

  if (rect.top <= windowHeight * 0.75 && rect.bottom >= 0) {
    aboutSection.classList.add('visible');
    window.removeEventListener('scroll', checkAboutVisibility);
  }
}

window.addEventListener('scroll', checkAboutVisibility);
checkAboutVisibility();
