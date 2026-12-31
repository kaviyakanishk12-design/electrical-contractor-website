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

/* ---------- 3D effects ---------- */
document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* Tilt toward the mouse */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card, .team-card, .stat-box, .masonry figure').forEach(el => {
      const max = 12;
      el.classList.add('tilt');
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(6px)`;
      });
      el.addEventListener('mouseleave', () => el.style.transform = '');
    });
  }

  /* 3D wiring behind the home page hero */
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const lib = document.createElement('script');
  lib.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  lib.onload = () => {
    buildRoom();
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); }
    catch (err) { return; }

    const canvas = renderer.domElement;
    canvas.className = 'hero-3d';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 14;
    const group = new THREE.Group();
    scene.add(group);

    const wires = [];
    for (let i = 0; i < 14; i++) {
      const y = (Math.random() - 0.5) * 12;
      const z = (Math.random() - 0.5) * 8;
      const bend = (Math.random() - 0.5) * 8;
      const y2 = y + (Math.random() - 0.5) * 5;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-16, y, z),
        new THREE.Vector3(bend - 3, y, z),
        new THREE.Vector3(bend + 3, y2, z),
        new THREE.Vector3(16, y2, z)
      ]);
      group.add(new THREE.Mesh(
        new THREE.TubeGeometry(curve, 80, 0.025, 6),
        new THREE.MeshBasicMaterial({ color: 0xC97D3B, transparent: true, opacity: 0.6 })
      ));
      const spark = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xFFB627 })
      );
      group.add(spark);
      wires.push({ curve, spark, t: Math.random() });
    }

    function resize() {
      const w = hero.clientWidth, h = hero.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    let mx = 0, my = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    });

    (function frame() {
      wires.forEach(w => {
        w.t = (w.t + 0.002) % 1;
        w.spark.position.copy(w.curve.getPointAt(w.t));
      });
      group.rotation.y += (mx * 0.5 - group.rotation.y) * 0.05;
      group.rotation.x += (my * 0.3 - group.rotation.x) * 0.05;
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    })();
  };
  document.body.appendChild(lib);
});

/* ---------- Interactive 3D room (replaces the flat switch demo) ---------- */
function buildRoom() {
  const box = document.querySelector('.demo-room');
  if (!box) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
  catch (err) { return; }   // keeps the flat drawing if 3D isn't supported

  const w = box.clientWidth || 400, h = Math.round(w * 0.7);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h);
  const canvas = renderer.domElement;
  canvas.style.cssText = 'width:100%;height:auto;display:block;cursor:grab;touch-action:pan-y;';
  canvas.setAttribute('aria-label', '3D room. Drag to rotate, use the switches to turn lights on.');
  box.replaceChildren(canvas);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x14171D);
  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
  camera.position.set(0, 5, 13);
  camera.lookAt(0, 1.5, 0);
  const room = new THREE.Group();
  scene.add(room, new THREE.AmbientLight(0xffffff, 0.25));

  function block(sx, sy, sz, x, y, z, color) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz),
      new THREE.MeshStandardMaterial({ color }));
    m.position.set(x, y, z);
    room.add(m);
  }
  block(8, 0.2, 6, 0, -0.1, 0, 0x5a4a3c);      // floor
  block(8, 4, 0.2, 0, 2, -3, 0x8a8f99);        // back wall
  block(0.2, 4, 6, -4, 2, 0, 0x767c87);        // side wall
  block(3, 0.6, 1.2, -0.5, 0.4, -2, 0x3d5a6c); // sofa seat
  block(3, 0.9, 0.3, -0.5, 1, -2.6, 0x3d5a6c); // sofa back
  block(1.6, 0.15, 0.9, -0.5, 0.6, 0, 0xC97D3B); // table top
  block(0.2, 0.5, 0.2, -0.5, 0.28, 0, 0x2b3038); // table leg

  const specs = {
    'bulb-1': [[0.5, 0.15, 0.5], [-2, 3.6, 0]],
    'bulb-2': [[0.5, 0.15, 0.5], [2, 3.6, 0]],
    'bulb-3': [[0.15, 0.6, 0.4], [-3.8, 2.3, -1]],
    'bulb-4': [[5, 0.08, 0.1], [0, 3.7, -2.8]]
  };
  const lamps = Object.entries(specs).map(([id, [size, pos]]) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size),
      new THREE.MeshBasicMaterial({ color: 0x3a3f48 }));
    mesh.position.set(...pos);
    const light = new THREE.PointLight(0xffc457, 0, 9, 2);
    light.position.set(pos[0] + (id === 'bulb-3' ? 0.4 : 0), pos[1] - 0.3, pos[2] + 0.3);
    room.add(mesh, light);
    return { mesh, light, sw: document.querySelector(`.switch[data-light="${id}"]`) };
  });

  let angle = -0.25, startX = null;
  canvas.addEventListener('pointerdown', e => { startX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (startX === null) return;
    angle = Math.max(-0.6, Math.min(0.9, angle + (e.clientX - startX) * 0.008));
    startX = e.clientX;
  });
  ['pointerup', 'pointercancel'].forEach(t => canvas.addEventListener(t, () => startX = null));

  (function frame() {
    lamps.forEach(l => {
      const on = l.sw && l.sw.classList.contains('on');
      l.light.intensity += ((on ? 1.3 : 0) - l.light.intensity) * 0.12;
      l.mesh.material.color.set(on ? 0xffd27a : 0x3a3f48);
    });
    room.rotation.y = angle;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  })();
}

/* ---------- X-ray wall (services page, wiring section) ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const photo = document.querySelector('#wiring .grid-2 img');
  if (!photo) return;

  const lib = document.createElement('script');
  lib.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  lib.onload = () => {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
    catch (err) { return; }   // keeps the photo if 3D isn't supported

    const box = document.createElement('div');
    box.innerHTML = '<label style="display:block;margin-top:12px">Slide to see inside the wall' +
      '<input type="range" min="0" max="100" value="30" style="width:100%;accent-color:#FFB627"></label>';
    photo.replaceWith(box);
    const canvas = renderer.domElement;
    canvas.style.cssText = 'width:100%;height:auto;display:block;border-radius:6px';
    canvas.setAttribute('aria-label', 'Wall showing concealed conduits and switch boxes');
    box.prepend(canvas);

    const w = box.clientWidth || 500, h = Math.round(w * 0.75);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x14171D);
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.z = 10;
    const wall = new THREE.Group();
    scene.add(wall, new THREE.AmbientLight(0xffffff, 0.6));
    const sun = new THREE.DirectionalLight(0xffffff, 0.6);
    sun.position.set(3, 4, 6);
    scene.add(sun);

    function block(sx, sy, sz, x, y, z, material) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), material);
      m.position.set(x, y, z);
      wall.add(m);
      return m;
    }
    const solid = color => new THREE.MeshStandardMaterial({ color });

    block(7, 5, 0.2, 0, 0, -0.4, solid(0x7a4b3a));   // brick backing

    // Conduit runs: [start x, start y, end x, end y]
    const runs = [
      [-3, 2.2, 2.6, 2.2], [-3, 2.2, -3, -1], [-1, 2.2, -1, -0.3],
      [1.2, 2.2, 1.2, -1.6], [2.6, 2.2, 2.6, 0.6]
    ];
    const sparks = runs.map(([x1, y1, x2, y2]) => {
      const a = new THREE.Vector3(x1, y1, -0.15), b = new THREE.Vector3(x2, y2, -0.15);
      wall.add(new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 1, 0.07, 10),
        solid(0xC97D3B)));
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xFFB627 }));
      wall.add(dot);
      return { a, b, dot };
    });

    block(0.9, 1.2, 0.3, -3, -1.5, -0.15, solid(0x2b3038)); // distribution board

    const plaster = new THREE.MeshStandardMaterial({ color: 0xd8d2c8, transparent: true });
    block(7, 5, 0.12, 0, 0, 0.1, plaster);

    // Switch plates stay visible on the surface
    [[-1, -0.6], [1.2, -1.9], [2.6, 0.3]].forEach(([x, y]) =>
      block(0.8, 0.55, 0.1, x, y, 0.22, solid(0xf5f3ef)));

    const slider = box.querySelector('input');
    let turn = 0;
    canvas.addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect();
      turn = ((e.clientX - r.left) / r.width - 0.5) * 0.7;
    });
    canvas.addEventListener('pointerleave', () => turn = 0);

    let t = 0;
    (function frame() {
      t = (t + 0.006) % 1;
      plaster.opacity = 1 - slider.value / 100;
      plaster.depthWrite = plaster.opacity > 0.98;
      sparks.forEach(s => s.dot.position.lerpVectors(s.a, s.b, t));
      wall.rotation.y += (turn - wall.rotation.y) * 0.08;
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    })();
  };
  document.body.appendChild(lib);
});

/* ---------- 3D portfolio ring and team photos ---------- */
document.addEventListener('DOMContentLoaded', () => {
  /* Tap support for phones */
  document.querySelectorAll('.team-card').forEach(card =>
    card.addEventListener('click', () => card.classList.toggle('pop')));

  const grid = document.querySelector('.masonry');
  if (!grid) return;
  const photos = [...grid.querySelectorAll('img')]
    .filter(img => !img.getAttribute('src').includes(':\\')).slice(0, 9);
  if (photos.length < 3) return;

  const stage = document.createElement('div');
  stage.className = 'ring-stage';
  const ring = document.createElement('div');
  ring.className = 'ring';
  stage.appendChild(ring);
  const step = 360 / photos.length;
  const radius = Math.round(125 / Math.tan(Math.PI / photos.length));
  photos.forEach((img, i) => {
    const copy = img.cloneNode();
    copy.draggable = false;
    copy.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
    ring.appendChild(copy);
  });
  grid.parentElement.insertBefore(stage, grid.parentElement.firstChild);

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0, startX = null;
  stage.addEventListener('pointerdown', e => { startX = e.clientX; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', e => {
    if (startX === null) return;
    angle += (e.clientX - startX) * 0.3;
    startX = e.clientX;
  });
  ['pointerup', 'pointercancel'].forEach(t => stage.addEventListener(t, () => startX = null));

  (function frame() {
    if (startX === null && !still) angle += 0.15;
    ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
    requestAnimationFrame(frame);
  })();
});

/* ---------- CSS 3D room, used only when WebGL is unavailable ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const box = document.querySelector('.demo-room');
  if (!box) return;
  const test = document.createElement('canvas');
  if (test.getContext('webgl') || test.getContext('experimental-webgl')) return;

  box.innerHTML = `<div class="room3d" role="img" aria-label="3D room with four lights">
    <div class="cube">
      <div class="face back"></div><div class="face left"></div>
      <div class="face right"></div><div class="face floor"></div>
      <i class="lamp l1"></i><i class="lamp l2"></i><i class="lamp l3"></i><i class="lamp l4"></i>
      <b class="sofa"></b><b class="table"></b>
    </div></div>`;

  const stage = box.firstElementChild;
  const cube = stage.firstElementChild;
  ['bulb-1', 'bulb-2', 'bulb-3', 'bulb-4'].forEach((id, i) => {
    const sw = document.querySelector(`.switch[data-light="${id}"]`);
    if (!sw) return;
    const lamp = cube.querySelector('.l' + (i + 1));
    const sync = () => lamp.classList.toggle('lit', sw.classList.contains('on'));
    new MutationObserver(sync).observe(sw, { attributes: true, attributeFilter: ['class'] });
    sync();
  });

  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    cube.style.transform = `rotateX(-8deg) rotateY(${x * 30}deg)`;
  });
});