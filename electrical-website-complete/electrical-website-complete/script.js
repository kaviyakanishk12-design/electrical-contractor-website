/* =========================================================
   WATT & WIRE — shared interactions
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    revealEls.forEach(el => io.observe(el));
  }


  document.querySelectorAll('.circuit-rail .pulse').forEach((pulse, i) => {

    const path = pulse.closest('svg')?.querySelector('.trace');

    if (!path) return;

    const len = path.getTotalLength();

    let t = (i * 137) % 1000 / 1000;

    function animate() {

      t += 0.0018;

      if (t > 1) t = 0;

      const pt = path.getPointAtLength(t * len);

      pulse.setAttribute('cx', pt.x);
      pulse.setAttribute('cy', pt.y);

      requestAnimationFrame(animate);
    }

    animate();

  });


  const switches = document.querySelectorAll('.switch[data-light]');

  if (switches.length) {

    switches.forEach(sw => {

      sw.addEventListener('click', () => {

        sw.classList.toggle('on');

        const lightId = sw.getAttribute('data-light');

        const bulb = document.getElementById(lightId);

        if (bulb) {
          bulb.classList.toggle('lit', sw.classList.contains('on'));
        }

      });

      sw.addEventListener('keydown', (e) => {

        if (e.key === 'Enter' || e.key === ' ') {

          e.preventDefault();

          sw.click();

        }

      });

    });

  }

  /* ---------- Mobile Dropdown ---------- */

  document.querySelectorAll('.nav-item-drop > span').forEach(span => {

    span.addEventListener('click', (e) => {

      if (window.innerWidth > 720) return;

      e.preventDefault();

      span.parentElement.classList.toggle('open');

    });

  });

  /* =====================================================
      CUSTOMER REVIEW SECTION
      (No JavaScript needed)
  ===================================================== */

  /* ---------- Gallery Filter ---------- */

  const filterBtns = document.querySelectorAll('.gal-filters button');

  const galItems = document.querySelectorAll('.masonry figure');

  if (filterBtns.length) {

    filterBtns.forEach(btn => {

      btn.addEventListener('click', () => {

        filterBtns.forEach(b => b.classList.remove('active'));

        btn.classList.add('active');

        const cat = btn.dataset.filter;

        galItems.forEach(fig => {

          const show = cat === "all" || fig.dataset.cat === cat;

          fig.style.display = show ? "" : "none";

        });

      });

    });

  }

  /* ---------- Gallery Lightbox ---------- */

  const lightbox = document.querySelector('.lightbox');

  if (lightbox) {

    const lbImg = lightbox.querySelector('img');

    const closeBtn = lightbox.querySelector('.lightbox-close');

    const prevBtn = lightbox.querySelector('.prev');

    const nextBtn = lightbox.querySelector('.next');

    let visibleFigures = [];

    let current = 0;

    function refresh() {

      visibleFigures = [...document.querySelectorAll('.masonry figure')]

        .filter(f => f.style.display !== 'none');

    }

    function show(index) {

      const img = visibleFigures[index].querySelector('img');

      lbImg.src = img.src;

      lbImg.alt = img.alt;

    }

    document.querySelectorAll('.masonry figure').forEach(fig => {

      fig.addEventListener('click', () => {

        refresh();

        current = visibleFigures.indexOf(fig);

        show(current);

        lightbox.classList.add('open');

      });

    });

    closeBtn?.addEventListener('click', () => {

      lightbox.classList.remove('open');

    });

    lightbox.addEventListener('click', (e) => {

      if (e.target === lightbox) {

        lightbox.classList.remove('open');

      }

    });

    prevBtn?.addEventListener('click', () => {

      current = (current - 1 + visibleFigures.length) % visibleFigures.length;

      show(current);

    });

    nextBtn?.addEventListener('click', () => {

      current = (current + 1) % visibleFigures.length;

      show(current);

    });

    document.addEventListener('keydown', (e) => {

      if (!lightbox.classList.contains('open')) return;

      if (e.key === "Escape") lightbox.classList.remove('open');

      if (e.key === "ArrowLeft") prevBtn.click();

      if (e.key === "ArrowRight") nextBtn.click();

    });

  }

  /* ---------- FAQ Accordion ---------- */

  document.querySelectorAll('.accordion-item').forEach(item => {

    const btn = item.querySelector('button');

    const panel = item.querySelector('.panel');

    if (!btn || !panel) return;

    btn.addEventListener('click', () => {

      const open = item.classList.contains('open');

      document.querySelectorAll('.accordion-item.open').forEach(other => {

        other.classList.remove('open');

        other.querySelector('.panel').style.maxHeight = null;

      });

      item.classList.toggle('open', !open);

      panel.style.maxHeight = !open ? panel.scrollHeight + "px" : null;

    });

  });

  /* ---------- Contact Form ---------- */

  const form = document.getElementById('quote-form');

  if (form) {

    const success = document.querySelector('.form-success');

    form.addEventListener('submit', e => {

      e.preventDefault();

      let valid = true;

      form.querySelectorAll('[data-required]').forEach(input => {

        const field = input.closest('.field');

        let ok = input.value.trim() !== "";

        if (input.type === "email" && ok) {

          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);

        }

        if (input.type === "tel" && ok) {

          ok = /^[0-9+\-\s()]{7,}$/.test(input.value);

        }

        field.classList.toggle('error', !ok);

        if (!ok) valid = false;

      });

      if (valid) {

        form.reset();

        success.classList.add('show');

        setTimeout(() => success.classList.remove('show'), 5000);

      }

    });

  }

  /* ---------- Active Navigation ---------- */

  const currentPage = window.location.pathname.split('/').pop() || "index.html";

  document.querySelectorAll('.nav-links a').forEach(link => {

    if (link.getAttribute('href') === currentPage) {

      link.classList.add('active');

    }

  });

});