/* ============================================================
   HARSHINI PORTFOLIO — INTERACTIONS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- AOS ---------- */
  if (window.AOS) AOS.init({ duration: 700, once: true, offset: 60 });

  /* ---------- NAV ---------- */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  });

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---------- TYPED ROTATOR ---------- */
  if (window.Typed) {
    new Typed('#typedRotator', {
      strings: ROTATOR_WORDS,
      typeSpeed: 45,
      backSpeed: 28,
      backDelay: 1400,
      loop: true,
      showCursor: false
    });
  }

  /* ---------- SCROLL REVEAL (fallback / general) ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('inview');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));
  // Show hero immediately on first load
document.querySelectorAll('.hero [data-reveal]').forEach(el => {
  el.classList.add('inview');
});

  /* ---------- TIMELINE STEP REVEAL ---------- */
  const steps = document.querySelectorAll('.t-step');
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('inview');
    });
  }, { threshold: 0.4 });
  steps.forEach(s => stepObserver.observe(s));

  /* ---------- HERO SIGNATURE: LIVE EDIT TOGGLE ---------- */
  const editLine = document.getElementById('editLine');
  const editToggle = document.getElementById('editToggle');
  let editIndex = 0;
  let showingGood = false;

  function renderEdit() {
    const pair = EDIT_PAIRS[editIndex];
    if (!showingGood) {
      editLine.innerHTML = `<span class="bad">${pair.bad}</span>`;
    } else {
      editLine.innerHTML = `<span class="good">${pair.good}</span>`;
    }
  }
  renderEdit();

  editToggle.addEventListener('click', () => {
    if (!showingGood) {
      showingGood = true;
    } else {
      showingGood = false;
      editIndex = (editIndex + 1) % EDIT_PAIRS.length;
    }
    if (window.gsap) {
      gsap.to(editLine, {
        opacity: 0, y: -6, duration: 0.18, onComplete: () => {
          renderEdit();
          gsap.fromTo(editLine, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.28 });
        }
      });
    } else {
      renderEdit();
    }
  });

  // Auto-advance the edit demo every 4.5s
  setInterval(() => { editToggle.click(); }, 4500);

  /* ---------- RENDER PROJECT CARDS ---------- */
  const grid = document.getElementById('projectsGrid');

  function projectCardHTML(p) {
    const featClass = p.featured ? ' featured' : '';
    return `
    <article class="pcard${featClass}" data-tag="${p.tag}" data-id="${p.id}">
      <div class="pcard-top">
        <span class="pcard-cat">${p.category}</span>
        <span class="pcard-arrow"><i class="fa-solid fa-arrow-up-right"></i></span>
      </div>
      <h3>${p.title}</h3>
      <p class="desc">${p.desc}</p>
      <div class="pcard-meta">
        <div><div class="m-label">Goal</div><div class="m-val">${p.goal}</div></div>
        <div><div class="m-label">Framework</div><div class="m-val">${p.framework}</div></div>
      </div>
    </article>`;
  }

  function renderProjects(filter) {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.tag === filter);
    grid.innerHTML = list.map(projectCardHTML).join('');
    attachCardEvents();
  }
  renderProjects('all');

  /* ---------- FILTER BUTTONS ---------- */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  /* ---------- MODAL ---------- */
  const overlay = document.getElementById('modalOverlay');
  const modalContent = document.getElementById('modalContent');

  function galleryHTML(kind) {
    if (kind === 'headlines') {
      return `
      <div class="swipe-wrap">
        <div class="swipe-track" id="headlineTrack">
          ${HEADLINES.map(h => `
            <div class="swipe-card">
              <span class="badge-best">Rewritten</span>
              <div class="bad-line">${h.bad}</div>
              <div class="good-line">${h.good}</div>
            </div>`).join('')}
        </div>
        <div class="swipe-nav">
          <button id="hlPrev" aria-label="Previous"><i class="fa-solid fa-arrow-left"></i></button>
          <button id="hlNext" aria-label="Next"><i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>`;
    }
    if (kind === 'hooks') {
      let html = '';
      Object.keys(HOOKS).forEach(product => {
        html += `<div class="modal-block"><h5>${product}</h5><div class="swipe-wrap"><div class="swipe-track">`;
        HOOKS[product].forEach(h => {
          html += `<div class="swipe-card">
            ${h.best ? '<span class="badge-best">Top 5</span>' : ''}
            <div class="good-line">${h.text}</div>
          </div>`;
        });
        html += `</div></div></div>`;
      });
      return html;
    }
    if (kind === 'ctas') {
      return `
      <div class="cta-toggle-wrap">
        <div class="cta-toggle">
          <button class="active" data-cta="soft">Soft CTA</button>
          <button data-cta="direct">Direct CTA</button>
        </div>
      </div>
      <div class="cta-list" id="ctaList"></div>`;
    }
    return '';
  }

  function renderCtaList(kind) {
    const list = document.getElementById('ctaList');
    if (!list) return;
    list.innerHTML = CTAS[kind].map((c, i) => `
      <div class="cta-pill"><span class="idx">${String(i + 1).padStart(2, '0')}</span>${c}</div>
    `).join('');
  }

  function openModal(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;

    let body = `
      <button class="modal-close" id="modalClose" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      <span class="pcard-cat modal-cat">${p.category}</span>
      <h3>${p.title}</h3>
      <div class="modal-grid">
        <div><div class="m-label">Goal</div><div class="m-val">${p.goal}</div></div>
        <div><div class="m-label">Audience</div><div class="m-val">${p.audience}</div></div>
        <div><div class="m-label">Framework</div><div class="m-val">${p.framework}</div></div>
        <div><div class="m-label">Skills</div><div class="m-val">${p.skills.join(', ')}</div></div>
      </div>
      <div class="modal-block"><h5>Challenge</h5><p>${p.challenge}</p></div>
      <div class="modal-block"><h5>Solution</h5><p>${p.solution}</p></div>
    `;

    if (p.isGallery) {
      body += `<div class="modal-block"><h5>The Work</h5>${galleryHTML(p.isGallery)}</div>`;
    } else if (p.sample) {
      body += `<div class="modal-block"><h5>Copy Sample</h5><div class="copy-sample">${p.sample}</div></div>`;
    }

    modalContent.innerHTML = body;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    document.getElementById('modalClose').addEventListener('click', closeModal);

    // gallery-specific wiring
    if (p.isGallery === 'headlines') {
      const track = document.getElementById('headlineTrack');
      document.getElementById('hlNext').addEventListener('click', () => track.scrollBy({ left: 340, behavior: 'smooth' }));
      document.getElementById('hlPrev').addEventListener('click', () => track.scrollBy({ left: -340, behavior: 'smooth' }));
    }
    if (p.isGallery === 'ctas') {
      renderCtaList('soft');
      modalContent.querySelectorAll('.cta-toggle button').forEach(btn => {
        btn.addEventListener('click', () => {
          modalContent.querySelectorAll('.cta-toggle button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderCtaList(btn.dataset.cta);
        });
      });
    }
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function attachCardEvents() {
    document.querySelectorAll('.pcard').forEach(card => {
      card.addEventListener('click', () => openModal(card.dataset.id));
    });
  }

  /* ---------- GSAP hero entrance ---------- */
  if (window.gsap) {
    gsap.from('.hero [data-reveal]', {
      y: 24, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15
    });
  }
});
