/* ============================================
   MedhaSkill - Main JavaScript (Direct Access)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  function getLang() {
    return (window.MedhaI18n && window.MedhaI18n.getLang()) || localStorage.getItem('medhaskill_lang') || 'hi';
  }

  // --- Navbar Scroll ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // --- Mobile Navigation ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Tabs ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.remove('active'));
      tabContents.forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      const targetEl = document.getElementById(target);
      if (targetEl) targetEl.classList.add('active');
    });
  });

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach((i) => {
          i.classList.remove('active');
          const ans = i.querySelector('.faq-answer');
          if (ans) ans.style.maxHeight = '0';
        });
        if (!isActive) {
          item.classList.add('active');
          const answer = item.querySelector('.faq-answer');
          if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // --- Scroll Reveal ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  // --- Counter Animation ---
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          const prefix = el.dataset.prefix || '';
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;

          const updateCounter = () => {
            current += step;
            if (current >= target) {
              el.textContent = prefix + target.toLocaleString() + suffix;
            } else {
              el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
              requestAnimationFrame(updateCounter);
            }
          };
          updateCounter();
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Course Filtering & Direct Interactive Module Modal (courses.html) ---
  const filterChips = document.querySelectorAll('.course-filter-chip');
  const courseSearch = document.getElementById('course-search');
  const courseCards = document.querySelectorAll('.course-card[data-category]');

  function filterCourses() {
    const activeChip = document.querySelector('.course-filter-chip.active');
    const category = activeChip ? activeChip.dataset.filter : 'all';
    const query = courseSearch ? courseSearch.value.trim().toLowerCase() : '';

    courseCards.forEach((card) => {
      const cardCat = card.dataset.category || '';
      const text = card.textContent.toLowerCase();
      const catMatch = category === 'all' || cardCat === category;
      const searchMatch = !query || text.includes(query);
      card.style.display = catMatch && searchMatch ? '' : 'none';
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      filterCourses();
    });
  });

  if (courseSearch) {
    courseSearch.addEventListener('input', filterCourses);
  }

  // Interactive Module Modal (Direct Access, No Login Required)
  const modalOverlay = document.getElementById('module-modal-overlay');
  const modalClose = document.getElementById('module-modal-close');
  const modalTitle = document.getElementById('module-modal-title');
  const modalDesc = document.getElementById('module-modal-desc');
  const modalLessons = document.getElementById('module-modal-lessons');

  document.querySelectorAll('.open-module-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = getLang();
      const card = btn.closest('.course-card');
      const titleEl = card ? card.querySelector('.course-title') : null;
      const descEl = card ? card.querySelector('.course-desc') : null;
      if (modalTitle && titleEl) modalTitle.textContent = titleEl.textContent;
      if (modalDesc && descEl) modalDesc.textContent = descEl.textContent;
      if (modalLessons) {
        modalLessons.innerHTML = lang === 'en'
          ? `<div class="module-lesson-item"><span>1. Concept Foundation &amp; Story</span><span class="badge badge-success">Open ✓</span></div>
             <div class="module-lesson-item"><span>2. Interactive Simulation Lab</span><span class="badge badge-success">Open ✓</span></div>
             <div class="module-lesson-item"><span>3. AI Guided Practice &amp; Quiz</span><span class="badge badge-success">Open ✓</span></div>
             <div class="module-lesson-item"><span>4. Mastery Assessment &amp; Certificate</span><span class="badge badge-primary">Ready</span></div>`
          : `<div class="module-lesson-item"><span>1. मूल अवधारणा और कहानी</span><span class="badge badge-success">खुला है ✓</span></div>
             <div class="module-lesson-item"><span>2. इंटरैक्टिव सिमुलेशन लैब</span><span class="badge badge-success">खुला है ✓</span></div>
             <div class="module-lesson-item"><span>3. AI अभ्यास और क्विज़</span><span class="badge badge-success">खुला है ✓</span></div>
             <div class="module-lesson-item"><span>4. दक्षता मूल्यांकन और प्रमाणपत्र</span><span class="badge badge-primary">तैयार</span></div>`;
      }
      if (modalOverlay) modalOverlay.classList.add('open');
    });
  });

  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', () => modalOverlay.classList.remove('open'));
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) modalOverlay.classList.remove('open');
    });
  }

  // --- Progress Bars Animation ---
  const progressBars = document.querySelectorAll('.progress-fill[data-width]');
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width + '%';
          progressObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  progressBars.forEach((bar) => {
    bar.style.width = '0%';
    progressObserver.observe(bar);
  });

  // --- Interactive 5-Step Methodology (index.html) ---
  const stepCards = document.querySelectorAll('.step-interactive-card');
  const stepTitle = document.getElementById('step-detail-title');
  const stepDesc = document.getElementById('step-detail-desc');
  const stepImg = document.getElementById('step-detail-img');
  if (stepCards.length && stepTitle && stepDesc) {
    function activateStep(card) {
      stepCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      const lang = (window.MedhaI18n && window.MedhaI18n.getLang()) || 'hi';
      stepTitle.textContent = lang === 'en' ? (card.dataset.detailEnTitle || '') : (card.dataset.detailHiTitle || '');
      stepDesc.textContent = lang === 'en' ? (card.dataset.detailEnDesc || '') : (card.dataset.detailHiDesc || '');
      if (stepImg && card.dataset.img) {
        stepImg.src = card.dataset.img;
      }
    }

    stepCards.forEach((card) => {
      card.addEventListener('click', () => activateStep(card));
    });

    window.addEventListener('medha:langchange', () => {
      const activeCard = document.querySelector('.step-interactive-card.active');
      if (activeCard) activateStep(activeCard);
    });
  }

  // --- Hero Image Slideshow (index.html) ---
  const slideCard = document.getElementById('hero-slideshow-card');
  const slideImg = document.getElementById('hero-slide-img');
  const slideIcon = document.getElementById('hero-slide-icon');
  const slideTitle = document.getElementById('hero-slide-title');
  const slideSub = document.getElementById('hero-slide-sub');
  const slidePct = document.getElementById('hero-slide-pct');
  const slideBar = document.getElementById('hero-slide-bar');
  const slidePrev = document.getElementById('hero-slide-prev');
  const slideNext = document.getElementById('hero-slide-next');
  const slideDotsWrap = document.getElementById('hero-slide-dots');

  if (slideCard && slideImg && slideTitle && slideDotsWrap) {
    const slides = [
      { img: 'assets/images/module-electrician-1.jpg', icon: '⚡', hiT: 'इलेक्ट्रीशियन स्किल लैब (भाग-1)', enT: 'Electrician Skill Lab (Part 1)', hiS: 'विद्युत परिपथ, वायरिंग और सुरक्षा उपकरण', enS: 'Electrical Circuits, Wiring & Safety Tools', pct: 88 },
      { img: 'assets/images/module-electrician-2.jpg', icon: '🔌', hiT: 'इलेक्ट्रीशियन स्किल लैब (भाग-2)', enT: 'Electrician Skill Lab (Part 2)', hiS: 'मोटर नियंत्रण, ट्रांसफार्मर और अर्थिंग', enS: 'Motor Control, Transformers & Earthing', pct: 91 },
      { img: 'assets/images/module-diesel-1.jpg', icon: '🔧', hiT: 'डीजल मैकेनिक (भाग-1)', enT: 'Diesel Mechanic (Part 1)', hiS: 'डीजल इंजन सिद्धांत और दहन चक्र', enS: 'Diesel Engine Principles & Combustion', pct: 84 },
      { img: 'assets/images/module-diesel-2.jpg', icon: '⚙️', hiT: 'डीजल मैकेनिक (भाग-2)', enT: 'Diesel Mechanic (Part 2)', hiS: 'ईंधन इंजेक्शन और टर्बोचार्जर निवारण', enS: 'Fuel Injection & Turbocharger Diagnostics', pct: 86 },
      { img: 'assets/images/module-food-1.jpg', icon: '🍽️', hiT: 'खाद्य उत्पादन (ग्रेड-2)', enT: 'Food Production (Grade 2)', hiS: 'खाद्य प्रसंस्करण, स्वच्छता और पाक विज्ञान', enS: 'Food Processing, Hygiene & Culinary Science', pct: 92 },
      { img: 'assets/images/module-food-2.jpg', icon: '🥗', hiT: 'खाद्य उत्पादन (भाग-2)', enT: 'Food Production (Part 2)', hiS: 'खाद्य संरक्षण, पोषण और बेकिंग तकनीक', enS: 'Food Preservation, Nutrition & Baking', pct: 89 },
      { img: 'assets/images/collage-cert.jpg', icon: '🛠️', hiT: 'फिटर स्किल लैब (ITI)', enT: 'Fitter Skill Lab (ITI)', hiS: 'सटीक मापन, बेंच फिटिंग और असेंबली', enS: 'Precision Measurement, Fitting & Assembly', pct: 85 },
      { img: 'assets/images/step-explore.jpg', icon: '🔩', hiT: 'टर्नर स्किल लैब (ITI)', enT: 'Turner Skill Lab (ITI)', hiS: 'लेथ मशीन संचालन और सटीक मशीनिंग', enS: 'Lathe Operations & Precision Machining', pct: 87 }
    ];

    let idx = 0;
    let timer = null;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero-slide-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => {
        showSlide(i);
        restartAuto();
      });
      slideDotsWrap.appendChild(dot);
    });

    function showSlide(n) {
      idx = (n + slides.length) % slides.length;
      const s = slides[idx];
      const lang = (window.MedhaI18n && window.MedhaI18n.getLang()) || 'hi';
      slideImg.style.opacity = '0.35';
      setTimeout(() => {
        slideImg.src = s.img;
        slideImg.style.opacity = '1';
      }, 150);
      if (slideIcon) slideIcon.textContent = s.icon;
      slideTitle.textContent = lang === 'en' ? s.enT : s.hiT;
      if (slideSub) slideSub.textContent = lang === 'en' ? s.enS : s.hiS;
      if (slidePct && slideBar) {
        slidePct.textContent = `${s.pct}%`;
        slideBar.style.width = `${s.pct}%`;
      }
      slideDotsWrap.querySelectorAll('.hero-slide-dot').forEach((d, i) => {
        d.classList.toggle('active', i === idx);
      });
    }

    function restartAuto() {
      if (timer) clearInterval(timer);
      timer = setInterval(() => showSlide(idx + 1), 3500);
    }

    if (slidePrev) slidePrev.addEventListener('click', () => { showSlide(idx - 1); restartAuto(); });
    if (slideNext) slideNext.addEventListener('click', () => { showSlide(idx + 1); restartAuto(); });
    slideCard.addEventListener('mouseenter', () => { if (timer) clearInterval(timer); });
    slideCard.addEventListener('mouseleave', restartAuto);
    window.addEventListener('medha:langchange', () => showSlide(idx));

    restartAuto();
  }
});

/* ============================================
   Interactive Gamification & Analytics Panels
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Interactive XP Simulator (features.html)
  const xpDisplay = document.getElementById('sim-xp-value');
  const levelDisplay = document.getElementById('sim-level-badge');
  const xpBar = document.getElementById('sim-xp-bar');
  const xpBtns = document.querySelectorAll('.sim-xp-btn');
  let currentXp = 350;

  if (xpDisplay && levelDisplay && xpBar && xpBtns.length) {
    function updateXpUI() {
      const lang = (window.MedhaI18n && window.MedhaI18n.getLang()) || 'hi';
      const level = Math.floor(currentXp / 250) + 1;
      const pct = Math.min(100, Math.round(((currentXp % 250) / 250) * 100));
      xpDisplay.textContent = `${currentXp} XP`;
      levelDisplay.textContent = lang === 'en' ? `Level ${level} 🏆` : `लेवल ${level} 🏆`;
      xpBar.style.width = `${pct === 0 ? 100 : pct}%`;
    }

    xpBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const add = parseInt(btn.dataset.xp || '100', 10);
        currentXp += add;
        updateXpUI();
        btn.classList.add('active');
        setTimeout(() => btn.classList.remove('active'), 350);
      });
    });

    window.addEventListener('medha:langchange', updateXpUI);
  }

  // Interactive Analytics Trade Switcher (features.html)
  const tradeBtns = document.querySelectorAll('.analytics-trade-btn');
  const bar1Label = document.getElementById('an-bar1-label');
  const bar1Val = document.getElementById('an-bar1-val');
  const bar1Fill = document.getElementById('an-bar1-fill');
  const bar2Label = document.getElementById('an-bar2-label');
  const bar2Val = document.getElementById('an-bar2-val');
  const bar2Fill = document.getElementById('an-bar2-fill');

  if (tradeBtns.length && bar1Val && bar1Fill && bar2Val && bar2Fill) {
    function applyTradeStats(btn) {
      tradeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const v1 = btn.dataset.v1 || '84';
      const v2 = btn.dataset.v2 || '91';
      bar1Val.textContent = `${v1}%`;
      bar1Fill.style.width = `${v1}%`;
      bar2Val.textContent = `${v2}%`;
      bar2Fill.style.width = `${v2}%`;
      if (bar1Label && bar2Label) {
        const lang = (window.MedhaI18n && window.MedhaI18n.getLang()) || 'hi';
        bar1Label.textContent = lang === 'en' ? (btn.dataset.enL1 || 'Module Completion') : (btn.dataset.hiL1 || 'मॉड्यूल पूर्णता');
        bar2Label.textContent = lang === 'en' ? (btn.dataset.enL2 || 'Practical Lab Accuracy') : (btn.dataset.hiL2 || 'प्रैक्टिकल लैब सटीकता');
      }
    }

    tradeBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyTradeStats(btn));
    });

    window.addEventListener('medha:langchange', () => {
      const active = document.querySelector('.analytics-trade-btn.active');
      if (active) applyTradeStats(active);
    });
  }
});
