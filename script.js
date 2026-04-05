// ---------------------------
// 1️⃣ Before/After slider
// ---------------------------
document.querySelectorAll('.slider').forEach(slider => {
  const after = slider.parentElement.querySelector('.after');
  slider.addEventListener('input', function() {
    after.style.width = this.value + '%';
  });
});

// ---------------------------
// 2️⃣ Filterknappar
// ---------------------------
const filterBtns = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.dataset.category;
    projects.forEach(p => {
      if (category === 'Alla' || p.dataset.category === category) {
        p.style.display = 'block';
      } else {
        p.style.display = 'none';
      }
    });
  });
});

// ---------------------------
// 3️⃣ Language Switcher
// ---------------------------
const langButtons = document.querySelectorAll('.lang-btn');
const textContent = {
  sv: {
    heroTitle: "Exklusivt marockanskt hantverk",
    btnHero: "Få offert",
    contactTitle: "Kontakt",
    contactForm: "Kontaktformulär",
    whatsapp: "WhatsApp",
    projectFilters: ["Alla","Zellij","Tadelakt","Badrum"]
  },
  en: {
    heroTitle: "Exclusive Moroccan Craftsmanship",
    btnHero: "Get Quote",
    contactTitle: "Contact",
    contactForm: "Contact Form",
    whatsapp: "WhatsApp",
    projectFilters: ["All","Zellij","Tadelakt","Bathroom"]
  },
  ar: {
    heroTitle: "الحرف المغربية الفاخرة",
    btnHero: "احصل على عرض سعر",
    contactTitle: "اتصل بي",
    contactForm: "نموذج الاتصال",
    whatsapp: "واتساب",
    projectFilters: ["الكل","زيليج","تادلاكت","حمام"]
  }
};

langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    langButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const lang = btn.dataset.lang;
    document.querySelector('.hero-content h1').textContent = textContent[lang].heroTitle;
    document.querySelector('.hero-content .btn').textContent = textContent[lang].btnHero;
    document.querySelector('#contact h2').textContent = textContent[lang].contactTitle;
    document.querySelector('#contact .btn').textContent = textContent[lang].contactForm;
    document.querySelector('#contact .whatsapp').textContent = textContent[lang].whatsapp;

    // Byt filterknappar
    const filterBtnsEls = document.querySelectorAll('.filter-btn');
    filterBtnsEls.forEach((btnEl, i) => {
      btnEl.textContent = textContent[lang].projectFilters[i];
    });

    // RTL för arabiska
    document.body.dir = (lang === "ar") ? "rtl" : "ltr";
  });
});

// ---------------------------
// 4️⃣ Scroll animation - fade in
// ---------------------------
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('appear');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});