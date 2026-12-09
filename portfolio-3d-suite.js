(function () {
  if (!document.getElementById("mr-poluru-fonts")) {
    const fontLink = document.createElement("link");
    fontLink.id = "mr-poluru-fonts";
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@700;800&family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700;1,800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap";
    document.head.appendChild(fontLink);
  }

  const style = document.createElement("style");
  style.textContent = `
    :root {
      --font-heading: 'Playfair Display', 'Times New Roman', Times, Georgia, serif;
      --font-body: 'Plus Jakarta Sans', Arial, sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
      --page-bg: linear-gradient(155deg, #070d1f 0%, #0d1736 52%, #060a17 100%);
      --card-bg: #111b3a;
      --text-primary: #ffffff;
      --text-secondary: #e2e8f0;
    }

    body.font-modern {
      --font-heading: 'Plus Jakarta Sans', Arial, sans-serif;
    }

    body.theme-emerald {
      --page-bg: linear-gradient(155deg, #041714 0%, #092b24 52%, #030f0d 100%);
      --card-bg: #0c241f;
    }

    body.theme-royal {
      --page-bg: linear-gradient(155deg, #140826 0%, #230f42 52%, #0b0417 100%);
      --card-bg: #1c0e36;
    }

    body.mode-3d-active {
      background: var(--page-bg) !important;
      font-family: var(--font-body) !important;
      font-weight: 600 !important;
      color: var(--text-primary) !important;
      perspective: 1600px;
      overflow-x: hidden;
    }

    body.mode-3d-active h1,
    body.mode-3d-active h2,
    body.mode-3d-active h3,
    body.mode-3d-active h4 {
      font-family: var(--font-heading) !important;
      font-weight: 800 !important;
      color: #ffffff !important;
      letter-spacing: -0.02em !important;
      text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65) !important;
      -webkit-text-fill-color: #ffffff !important;
    }

    body.mode-3d-active h1 em,
    body.mode-3d-active h2 em {
      font-family: var(--font-heading) !important;
      font-weight: 900 !important;
      font-style: italic !important;
      color: #00e5ff !important;
      -webkit-text-fill-color: #00e5ff !important;
      text-shadow: 0 0 22px rgba(0, 229, 255, 0.5) !important;
    }

    body.mode-3d-active p,
    body.mode-3d-active li {
      font-family: var(--font-body) !important;
      font-weight: 600 !important;
      font-size: 16px !important;
      color: var(--text-secondary) !important;
      line-height: 1.65 !important;
    }

    body.mode-3d-active span,
    body.mode-3d-active small {
      font-family: var(--font-mono) !important;
      font-weight: 700 !important;
      color: #f8fafc !important;
    }

    body.mode-3d-active header {
      background: #080e24 !important;
      border-bottom: 3px solid #00e5ff !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7) !important;
    }

    body.mode-3d-active header a {
      font-family: var(--font-heading) !important;
      font-weight: 800 !important;
      font-size: 15px !important;
      color: #ffffff !important;
    }

    body.mode-3d-active header a:hover {
      color: #00e5ff !important;
    }

    body.mode-3d-active section,
    body.mode-3d-active footer {
      background: transparent !important;
      border-color: rgba(0, 229, 255, 0.35) !important;
    }

    #bg-3d-constellation {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.72;
    }

    header, main, section, footer {
      position: relative;
      z-index: 1;
    }

    /* Thick solid 3D cards across About, Skills, Projects, Education, CV, Contact */
    body.mode-3d-active .card-3d-vibrant {
      background: var(--card-bg) !important;
      border: 2.5px solid var(--thick-color, #00e5ff) !important;
      border-top: 7px solid var(--thick-color, #00e5ff) !important;
      border-radius: 16px !important;
      padding: 22px !important;
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.65), 0 0 20px var(--thick-glow, rgba(0, 229, 255, 0.25)) !important;
      transform-style: preserve-3d;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      will-change: transform;
      position: relative;
    }

    body.mode-3d-active .card-3d-vibrant:hover {
      box-shadow: 0 22px 44px rgba(0, 0, 0, 0.85), 0 0 32px var(--thick-glow, rgba(0, 229, 255, 0.55)) !important;
    }

    /* Thick bold buttons */
    body.mode-3d-active .button,
    body.mode-3d-active a[class*="btn"],
    body.mode-3d-active a[download] {
      font-family: var(--font-heading) !important;
      background: #00e5ff !important;
      color: #050a18 !important;
      font-weight: 900 !important;
      font-size: 15px !important;
      border: 2px solid #ffffff !important;
      border-radius: 10px !important;
      padding: 12px 20px !important;
      box-shadow: 0 8px 22px rgba(0, 229, 255, 0.45) !important;
    }

    body.mode-3d-active .button:hover,
    body.mode-3d-active a[download]:hover {
      background: #00f59b !important;
      transform: translateY(-3px) !important;
    }

    body.mode-3d-active a[href*="dashboard.html"],
    body.mode-3d-active a[href*="road-safety-analysis"],
    body.mode-3d-active a[href*="github.com"],
    body.mode-3d-active a[href*="linkedin.com"] {
      color: #00e5ff !important;
      font-weight: 800 !important;
      text-decoration: underline !important;
      text-underline-offset: 4px;
    }

    .mini-3d-stage {
      width: 100%;
      height: 100%;
      min-height: 190px;
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      cursor: grab;
      background: #070d1f;
      border: 2.5px solid #00e5ff;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.7);
    }

    .mini-3d-label {
      position: absolute;
      bottom: 8px;
      left: 10px;
      right: 10px;
      display: flex;
      justify-content: space-between;
      font-family: var(--font-mono) !important;
      font-size: 11px;
      font-weight: 800;
      color: #00e5ff !important;
      background: rgba(7, 13, 31, 0.85);
      padding: 4px 8px;
      border-radius: 6px;
      pointer-events: none;
    }

    .skill-orb-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 4px 12px;
      border-radius: 8px;
      margin-bottom: 10px;
      font-family: var(--font-mono) !important;
      font-size: 13px;
      font-weight: 800;
      color: #050a18 !important;
      background: var(--thick-color, #00e5ff);
    }

    .ctrl-pill {
      font-family: var(--font-mono) !important;
      background: #111b3a;
      color: #00e5ff;
      border: 2px solid #00e5ff;
      border-radius: 999px;
      padding: 5px 12px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
    }
    .ctrl-pill:hover {
      background: #00e5ff;
      color: #050a18;
    }
  `;
  document.head.appendChild(style);
  document.body.classList.add("mode-3d-active");

  // Add live Font & Color Theme Switcher buttons to header
  const nav = document.querySelector("header nav") || document.querySelector("header");
  if (nav && !document.getElementById("font-switcher-btn")) {
    const fontBtn = document.createElement("button");
    fontBtn.id = "font-switcher-btn";
    fontBtn.className = "ctrl-pill";
    fontBtn.type = "button";
    fontBtn.textContent = "FONT: TIMES BOLD";
    fontBtn.addEventListener("click", () => {
      const isModern = document.body.classList.toggle("font-modern");
      fontBtn.textContent = isModern ? "FONT: MODERN BOLD" : "FONT: TIMES BOLD";
    });
    nav.appendChild(fontBtn);

    const themes = ["", "theme-emerald", "theme-royal"];
    const labels = ["COLOR: NAVY", "COLOR: EMERALD", "COLOR: ROYAL"];
    let tIdx = 0;
    const colorBtn = document.createElement("button");
    colorBtn.id = "color-switcher-btn";
    colorBtn.className = "ctrl-pill";
    colorBtn.type = "button";
    colorBtn.textContent = labels[0];
    colorBtn.addEventListener("click", () => {
      if (themes[tIdx]) document.body.classList.remove(themes[tIdx]);
      tIdx = (tIdx + 1) % themes.length;
      if (themes[tIdx]) document.body.classList.add(themes[tIdx]);
      colorBtn.textContent = labels[tIdx];
    });
    nav.appendChild(colorBtn);
  }

  const thickPalette = [
    { color: "#00e5ff", glow: "rgba(0, 229, 255, 0.35)" },
    { color: "#00f59b", glow: "rgba(0, 245, 155, 0.35)" },
    { color: "#ffb703", glow: "rgba(255, 183, 3, 0.35)" },
    { color: "#ff4d6d", glow: "rgba(255, 77, 109, 0.35)" }
  ];

  let idx = 0;
  function styleAs3DCard(el, addBadge) {
    if (!el || el.dataset.styled3d === "1" || el.id === "data-observatory-3d" || el.closest("#data-observatory-3d")) return;
    el.dataset.styled3d = "1";
    const p = thickPalette[idx % thickPalette.length];
    idx++;

    el.classList.add("card-3d-vibrant");
    el.style.setProperty("--thick-color", p.color);
    el.style.setProperty("--thick-glow", p.glow);

    if (addBadge && !el.querySelector(".skill-orb-badge")) {
      const numMatch = (el.textContent || "").trim().match(/^(0\d)/);
      const badge = document.createElement("div");
      badge.className = "skill-orb-badge";
      badge.textContent = numMatch ? numMatch[1] : "SKILL";
      el.prepend(badge);
    }

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 10;
      const rotX = (0.5 - y) * 10;
      el.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(8px)`;
    });

    el.addEventListener("pointerleave", () => {
      el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  }

  document.querySelectorAll("#about [class*='stat'], #about [class*='metric'], #about [class*='grid'] > div").forEach((el) => styleAs3DCard(el, false));
  document.querySelectorAll("#skills [class*='grid'] > div, #skills .skill-card, #skills .toolkit-item").forEach((el) => styleAs3DCard(el, true));

  const skillNames = ["Python & SQL", "Pandas & NumPy", "Excel", "Power BI", "Tableau", "Machine Learning", "Computer Vision", "HTML & CSS"];
  document.querySelectorAll("div").forEach((div) => {
    if (div.children.length >= 2 && div.children.length <= 5 && div.offsetHeight < 280) {
      const txt = div.textContent || "";
      if (skillNames.some((s) => txt.includes(s)) && !txt.includes("Tools for asking")) {
        styleAs3DCard(div, true);
      }
    }
  });

  document.querySelectorAll("#projects article, #projects .project-card, #projects [class*='project']").forEach((el) => {
    if (el.offsetHeight > 140 && el.offsetHeight < 800) styleAs3DCard(el, false);
  });

  document.querySelectorAll("#education [class*='item'], #education [class*='row'], #education [class*='card'], #education [class*='grid'] > div").forEach((el) => styleAs3DCard(el, false));
  document.querySelectorAll("div").forEach((div) => {
    const txt = div.textContent || "";
    if ((txt.includes("Anglia Ruskin University") || txt.includes("Narasaraopet Institute")) && div.offsetHeight > 50 && div.offsetHeight < 240 && div.children.length <= 4) {
      styleAs3DCard(div, false);
    }
  });

  document.querySelectorAll("#cv > div, #contact .contact-link, #contact a, #contact [class*='grid'] > div").forEach((el) => {
    if (el.offsetHeight >= 36 && el.offsetHeight < 340) styleAs3DCard(el, false);
  });

  if (typeof THREE === "undefined") return;

  const bgCanvas = document.createElement("canvas");
  bgCanvas.id = "bg-3d-constellation";
  document.body.prepend(bgCanvas);

  const bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
  bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  bgRenderer.setSize(window.innerWidth, window.innerHeight);

  const bgScene = new THREE.Scene();
  const bgCamera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
  bgCamera.position.z = 16;

  const floatGroup = new THREE.Group();
  bgScene.add(floatGroup);

  const shapes = [
    new THREE.OctahedronGeometry(1.0, 0),
    new THREE.IcosahedronGeometry(0.9, 0),
    new THREE.TetrahedronGeometry(0.95, 0),
    new THREE.TorusGeometry(0.8, 0.22, 12, 28)
  ];
  const palette = [0x00e5ff, 0x00f59b, 0xffb703, 0xff4d6d, 0xc084fc];

  const nodes = [];
  for (let i = 0; i < 22; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length],
      wireframe: true,
      transparent: true,
      opacity: 0.5
    });
    const mesh = new THREE.Mesh(shapes[i % shapes.length], mat);
    mesh.position.set((Math.random() - 0.5) * 28, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 10 - 2);
    floatGroup.add(mesh);
    nodes.push({ mesh, rx: (Math.random() - 0.5) * 0.01, ry: (Math.random() - 0.5) * 0.012, baseY: mesh.position.y, phase: Math.random() * 6.28 });
  }

  const miniScenes = [];
  function createMini3D(el, type, badgeText) {
    el.innerHTML = `<div class="mini-3d-stage"><div class="mini-3d-label"><span>${badgeText}</span><span>3D · DRAG</span></div></div>`;
    const stage = el.querySelector(".mini-3d-stage");
    const w = stage.clientWidth || 260;
    const h = stage.clientHeight || 190;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 2.5, 4.6);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.prepend(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const p1 = new THREE.PointLight(0x00e5ff, 2.2, 15);
    p1.position.set(3, 4, 4);
    scene.add(p1);

    const pivot = new THREE.Group();
    scene.add(pivot);

    if (type === "safety") {
      [
        { x: -1.1, h: 1.6, c: 0x00e5ff },
        { x: -0.35, h: 0.95, c: 0x00f59b },
        { x: 0.4, h: 1.35, c: 0xffb703 },
        { x: 1.15, h: 2.05, c: 0xff4d6d }
      ].forEach((s) => {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, s.h, 0.45),
          new THREE.MeshStandardMaterial({ color: s.c, emissive: s.c, emissiveIntensity: 0.55 })
        );
        bar.position.set(s.x, s.h / 2 - 0.8, 0);
        pivot.add(bar);
      });
    } else if (type === "market") {
      const vals = [0.6, 0.85, 0.72, 1.15, 1.05, 1.48, 1.38, 1.85];
      const barCols = [0x00e5ff, 0x00f59b, 0xffb703, 0xff4d6d];
      vals.forEach((v, i) => {
        const x = (i - 3.5) * 0.42;
        const c = barCols[i % barCols.length];
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, v, 0.28),
          new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.5 })
        );
        bar.position.set(x, v / 2 - 0.85, 0);
        pivot.add(bar);
      });
    } else {
      const cube = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.6, 1.6, 1.6)),
        new THREE.LineBasicMaterial({ color: 0x00f59b })
      );
      pivot.add(cube);
      const core = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.48, 0.16, 64, 12),
        new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0xff4d6d, emissiveIntensity: 0.45, wireframe: true })
      );
      pivot.add(core);
    }

    let dragging = false;
    let px = 0;
    stage.addEventListener("pointerdown", (e) => { dragging = true; px = e.clientX; });
    window.addEventListener("pointerup", () => { dragging = false; });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      pivot.rotation.y += (e.clientX - px) * 0.015;
      px = e.clientX;
    });
    miniScenes.push({ renderer, scene, camera, pivot, draggingRef: () => dragging });
  }

  document.querySelectorAll("div").forEach((div) => {
    const txt = (div.textContent || "").trim();
    if (div.children.length <= 2 && div.offsetHeight >= 110 && div.offsetHeight <= 260) {
      if (txt === "DfT / STATS19") createMini3D(div, "safety", "DfT / STATS19");
      else if (txt === "MARKET / MODEL") createMini3D(div, "market", "MARKET / MODEL");
      else if (txt === "DETECT / CLASSIFY") createMini3D(div, "wastewise", "DETECT / CLASSIFY");
    }
  });

  let t = 0;
  function loop() {
    requestAnimationFrame(loop);
    t += 0.015;
    nodes.forEach((n) => {
      n.mesh.rotation.x += n.rx;
      n.mesh.rotation.y += n.ry;
      n.mesh.position.y = n.baseY + Math.sin(t + n.phase) * 0.25;
    });
    bgRenderer.render(bgScene, bgCamera);
    miniScenes.forEach((m) => {
      if (!m.draggingRef()) m.pivot.rotation.y += 0.012;
      m.renderer.render(m.scene, m.camera);
    });
  }
  loop();
})();
