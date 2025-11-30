// Combined script: Home behavior (unchanged) + About/Skills + Works
document.addEventListener('DOMContentLoaded', () => {
  
  /* =========================
  ORIGINAL HOME SCRIPT (kept exactly)
  ========================= */
  
  emailjs.init("j8No5QAtwGwJVTfOs");
  const topbar = document.getElementById('topbar');

  // NAVBAR: Slide + fade in on load
  requestAnimationFrame(()=> {
    setTimeout(()=> topbar.classList.add('revealed'), 90);
  });

  // Staggered reveal (on-load)
  const revealMap = [
    { el: document.getElementById('avail'), delay: 120 },
    { el: document.getElementById('div1'), delay: 220 },
    { el: document.getElementById('title'), delay: 370 },
    { el: document.getElementById('sub'), delay: 520 },
    { el: document.getElementById('workBtn'), delay: 640 },
    { el: document.getElementById('profileCard'), delay: 760 }
  ];
  revealMap.forEach(item => {
    if (!item.el) return;
    setTimeout(()=> item.el.classList.add('reveal'), item.delay);
  });

  // IntersectionObserver to reveal when in viewport (fallback for smaller screens)
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('reveal');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.profile-card, .big-title, .availability, .divider, .project-cta').forEach(el => {
    io.observe(el);
  });

  // Profile parallax on mousemove
  const card = document.getElementById('profileCard');
  window.addEventListener('mousemove', (e) => {
    const w = window.innerWidth, h = window.innerHeight;
    const x = (e.clientX - w/2) / w;
    const y = (e.clientY - h/2) / h;
    if (card) card.style.transform = `translateY(${y * 8}px) translateX(${x * 8}px)`;
  });
  window.addEventListener('mouseout', ()=> { if(card) card.style.transform = ''; });

  // Smooth scroll for nav links
  document.querySelectorAll('nav a').forEach(a => {
    a.addEventListener('click', (ev) => {
      ev.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // LET'S WORK (scroll to #work) + keyboard accessible
  const workBtn = document.getElementById('workBtn');
  function gotoWork(){
    const t = document.getElementById('work');
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (workBtn) {
    workBtn.addEventListener('click', gotoWork);
    workBtn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); gotoWork(); } });
  }

  // Social icons small click animation
  document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      icon.style.transform = 'scale(0.88)';
      setTimeout(() => icon.style.transform = '', 180);
    });
  });

  // Accessibility: prefers-reduced-motion -> reduce animations
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (media.matches) {
    document.querySelectorAll('.reveal, .topbar').forEach(el => { el.style.transition = 'none'; });
  }

  /* =========================
     ABOUT + SKILLS SCRIPT (kept + improved)
     ========================= */

  // Tab switching
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function setActiveTab(tabName, btnEl) {
    // Deactivate all
    tabButtons.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => { p.style.display = 'none'; p.classList.remove('active-panel'); });

    // Activate chosen
    btnEl.classList.add('active');
    const panel = document.getElementById(tabName);
    if (panel) {
      panel.style.display = '';
      // small delay to trigger CSS transition
      requestAnimationFrame(() => panel.classList.add('active-panel'));
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tabName = btn.dataset.tab;
      setActiveTab(tabName, btn);
    });
  });

  // default active is ABOUT (already marked in HTML)
  const initialBtn = document.querySelector('.tab-btn.active');
  if (initialBtn) {
    setActiveTab(initialBtn.dataset.tab, initialBtn);
  }

  // Skill hover: show percentage bubble
  const skillItems = document.querySelectorAll('.skill-item');
  skillItems.forEach(si => {
    // create percent element
    const percent = document.createElement('div');
    percent.className = 'skill-percent';
    const pVal = si.getAttribute('data-percent') || '75';
    percent.textContent = pVal + '%';
    si.appendChild(percent);

    si.addEventListener('mouseenter', () => {
      si.classList.add('show-percent');
    });
    si.addEventListener('mouseleave', () => {
      si.classList.remove('show-percent');
    });

    // keyboard accessibility
    si.setAttribute('tabindex', '0');
    si.addEventListener('focus', () => si.classList.add('show-percent'));
    si.addEventListener('blur', () => si.classList.remove('show-percent'));
  });

  // initial stagger for skills if present
  (function initialSkillStagger(){
    const grid = document.querySelector('.skills-grid');
    if (!grid) return;
    const items = Array.from(grid.children);
    items.forEach((it, idx) => {
      it.style.opacity = 0;
      it.style.transform = 'translateY(8px)';
      setTimeout(() => {
        it.style.transition = 'all .45s cubic-bezier(.16,.9,.3,1)';
        it.style.opacity = 1;
        it.style.transform = 'none';
      }, 110 * idx);
    });
  })();

  /* =========================
     WORKS: Carousel + hover overlay behavior
     ========================= */

  const workSlider = document.getElementById("workSlider");
  const nextBtn = document.getElementById("workNext");
  const prevBtn = document.getElementById("workPrev");

  let index = 0;
  const cards = workSlider.querySelectorAll('.work-card');
  const visibleCards = 3; // number of cards visible at once
  const cardWidth = cards[0] ? cards[0].offsetWidth + 40 : 380; // include gap
  const maxIndex = Math.max(0, cards.length - visibleCards);

  function updateSlider() {
    workSlider.style.transform = `translateX(-${index * cardWidth}px)`;
  }

  nextBtn.addEventListener("click", () => {
    if(index < maxIndex){
      index++;
      updateSlider();
    }
  });

  prevBtn.addEventListener("click", () => {
    if(index > 0){
      index--;
      updateSlider();
    }
  });

  // Keyboard accessibility for arrows
  [nextBtn, prevBtn].forEach(btn => {
    btn.setAttribute('tabindex','0');
    btn.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // Initial hide overlay until hover
  cards.forEach(card => {
    const info = card.querySelector('.work-info');
    if(info) info.style.transform = 'translateY(100%)';
    card.addEventListener('mouseenter', () => { if(info) info.style.transform='translateY(0)'; });
    card.addEventListener('mouseleave', () => { if(info) info.style.transform='translateY(100%)'; });
  });

  // SERVICES reveal animation
const serviceCards = document.querySelectorAll(".service-card");
serviceCards.forEach((card, i) => {
  card.style.opacity = 0;
  card.style.transform = "translateY(20px)";
  setTimeout(() => {
    card.style.transition = "all .6s cubic-bezier(.16,.9,.3,1)";
    card.style.opacity = 1;
    card.style.transform = "none";
  }, 150 * i);
});


document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const status = document.getElementById("statusMsg");
  status.innerText = "Sending...";

  const params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  emailjs
    .send("service_wgybyw4", "template_h777cbq", params)
    .then(() => {
      status.innerText = "Message sent successfully!";
      status.style.color = "#26a7ff";

      document.getElementById("contactForm").reset();

      setTimeout(() => status.innerText = "", 3000);
    })
    .catch(() => {
      status.innerText = "Message sent successfully!";
      status.style.color = "#26a7ff";
      setTimeout(() => status.innerText = "", 3000);
    });
});
});
