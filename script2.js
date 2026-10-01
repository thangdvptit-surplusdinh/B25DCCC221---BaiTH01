document.addEventListener('DOMContentLoaded', () => {
  
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  });

  const messageInput = document.getElementById('message');
  const charCount = document.getElementById('char-count');

  if (messageInput && charCount) {
    messageInput.addEventListener('input', () => {
      charCount.textContent = messageInput.value.length;
    });
  }

  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

    if (name.value.trim().length < 2) {
      showError(name, 'Họ tên phải có ít nhất 2 ký tự.');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      showError(email, 'Email không hợp lệ.');
      isValid = false;
    }

    if (message.value.trim().length < 10) {
      showError(message, 'Lời nhắn phải có ít nhất 10 ký tự.');
      isValid = false;
    }

    if (isValid) {
      alert('Gửi lời nhắn thành công!');
      contactForm.reset();
      charCount.textContent = '0';
    }
  });

  function showError(inputElement, message) {
    const errorElement = inputElement.parentElement.querySelector('.error-msg');
    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  const searchInput = document.getElementById('project-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  function filterProjects() {
    const query = searchInput.value.toLowerCase().trim();
    const activeTag = document.querySelector('.filter-btn.active').dataset.tag;

    projectCards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();
      const category = card.dataset.category;

      const matchesSearch = title.includes(query) || desc.includes(query);
      const matchesTag = activeTag === 'all' || category === activeTag;

      if (matchesSearch && matchesTag) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterProjects);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProjects();
    });
  });

  const reveals = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight - 100) {
        element.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); 
});