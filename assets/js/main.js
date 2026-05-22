AOS.init({
  duration: 1000,
  once: true
});

new Typed('#typing', {

  strings: [
    'Mahasiswa Informatika',
    'Web Developer',
    'Android Developer',
    'UI Designer'
  ],
  typeSpeed: 80,
  backSpeed: 50,
  backDelay: 1500,
  loop: true
});
const darkModeToggle =
document.getElementById('darkModeToggle');
const body = document.body;
/* CEK LOCAL STORAGE */
if (localStorage.getItem('darkMode') === 'enabled') {
  body.classList.add('dark-mode');
  darkModeToggle.innerHTML =
  '<i class="bi bi-sun-fill"></i>';
}

/* TOGGLE DARK MODE */
darkModeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

  /* JIKA DARK MODE AKTIF */
  if (body.classList.contains('dark-mode')) {
    darkModeToggle.innerHTML =
    '<i class="bi bi-sun-fill"></i>';
    localStorage.setItem(
      'darkMode',
      'enabled'
    );
  }
  /* JIKA LIGHT MODE */
  else {
    darkModeToggle.innerHTML =
    '<i class="bi bi-moon-stars-fill"></i>';
    localStorage.setItem(
      'darkMode',
      'disabled'
    );
  }
});
/* NAVBAR SCROLL EFFECT */
window.addEventListener('scroll', () => {
  const navbar =
  document.querySelector('.navbar');
  navbar.classList.toggle(
    'scrolled',
    window.scrollY > 50
  );
});
/* ACTIVE NAVBAR MENU */
const sections =
document.querySelectorAll('section');
const navLinks =
document.querySelectorAll('.nav-scroll');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop =
    section.offsetTop - 150;
    const sectionHeight =
    section.clientHeight;
    if (scrollY >= sectionTop) {
      current =
      section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (
      link.getAttribute('href')
      === `#${current}`
    ) {
      link.classList.add('active');
    }
  });
});
/* LOADING SCREEN */
window.addEventListener('load', () => {
  const loader =
  document.getElementById('loader');
  loader.classList.add(
    'loader-hidden'
  );
});

/* SCROLL TO TOP */
const scrollTopBtn =
document.getElementById(
  'scrollTopBtn'
);

/* MUNCULKAN BUTTON */
window.addEventListener(
  'scroll',
  () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add(
        'show'
      );
    }
    else {
      scrollTopBtn.classList.remove(
        'show'
      );
    }
  }
);

/* KLIK BUTTON */
scrollTopBtn.addEventListener(
  'click',
  () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
);

/* AUTO CLOSE MOBILE MENU */
const navLinksMobile =
document.querySelectorAll(
  '.nav-link'
);

const navbarCollapse =
document.querySelector(
  '.navbar-collapse'
);

navLinksMobile.forEach(link => {
  link.addEventListener(
    'click',
    () => {
      const bsCollapse =
      new bootstrap.Collapse(
        navbarCollapse,
        {
          toggle: false
        }
      );
      bsCollapse.hide();

    }
  );
});