(function () {
  // 1. Load attractive Google Fonts: Space Grotesk (Display), Plus Jakarta Sans (Body), JetBrains Mono (Metrics/Tags)
  if (!document.getElementById("mr-poluru-fonts")) {
    const fontLink = document.createElement("link");
    fontLink.id = "mr-poluru-fonts";
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap";
    document.head.appendChild(fontLink);
  }

  const style = document.createElement("style");
  style.textContent = `
    :root {
      --font-display: 'Space Grotesk', sans-serif;
      --font-body: 'Plus Jakarta Sans', sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
      --bg-deep: #050814;
      --text-main: #f8fafc;
      --text-muted: #cbd5e1;
    }

    body.mode-3d-active {
      background:
        radial-gradient(circle at 12% 12%, rgba(99, 102, 241, 0.28) 0%, transparent 42%),
        radial-gradient(circle at 88% 18%, rgba(16, 185, 129, 0.22) 0%, transparent 40%),
        radial-gradient(circle at 50% 85%, rgba(236, 72, 153, 0.18) 0%, transparent 48%),
        linear-gradient(160deg, #070b19 0%, #0b1126 50%, #050711 100%) !important;
      font-family: var(--font-body) !important;
      color: var(--text-main) !important;
      perspective: 1600px;
      overflow-x: hidden;
      letter-spacing: -0.01em;
    }

    body.mode-3d-active h1,
    body.mode-3d-active h2,
    body.mode-3d-active h3,
    body.mode-3d-active h4 {
      font-family: var(--font-display) !important;
      font-weight: 700 !important;
      letter-spacing: -0.03em !important;
      background: linear-gradient(135deg, #ffffff 0%, #e0f2fe 55%, #a5f3fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 6px 22px rgba(56, 189, 248, 0.25));
    }

    body.mode-3d-active h1 em,
    body.mode-3d-active h2 em {
      font-family: var(--font-display) !important;
      font-style: normal !important;
      background: linear-gradient(90deg, #38bdf8 0%, #34d399 35%, #fbbf24 70%, #f472b6 100%) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
    }

    body.mode-3d-active p,
    body.mode-3d-active li {
      font-family: var(--font-body) !important;
      color: #cbd5e1 !important;
      line-height: 1.65 !important;
    }

    body.mode-3d-active span,
    body.mode-3d-active small,
    body.mode-3d-active .obs-badge,
    body.mode-3d-active .mini-3d-label {
      font-family: var(--font-mono) !important;
    }

    body.mode-3d-active header {
      background: rgba(7, 11, 25, 0.76) !important;
      backdrop-filter: blur(18px);
      border-bottom: 1px solid rgba(56, 189, 248, 0.3) !important;
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.5);
    }

    body.mode-3d-active header a {
      font-family: var(--font-display) !important;
      font-weight: 600 !important;
      color: #e2e8f0 !important;
      transition: color 0.2s ease, text-shadow 0.2s ease;
    }

    body.mode-3d-active header a:hover {
      color: #34d399 !important;
      text-shadow: 0 0 14px rgba(52, 211, 153, 0.65);
    }

    body.mode-3d-active section,
    body.mode-3d-active footer {
      background: transparent !important;
      border-color: rgba(129, 140, 248, 0.22) !important;
    }

    #bg-3d-constellation {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.78;
      transition: opacity 0.4s ease;
    }

    body:not(.mode-3d-active) #bg-3d-constellation {
      opacity: 0;
    }

    header, main, section, footer {
      position: relative;
      z-index: 1;
    }

    /* 3D Glassmorphic Cards with Rich Aurora Borders & Typography */
    body.mode-3d-active .card-3d-vibrant {
      background: linear-gradient(155deg, rgba(22, 33, 62, 0.76) 0%, rgba(11, 17, 38, 0.92) 100%) !important;
      backdrop-filter: blur(16px);
      border: 1px solid var(--accent-border, rgba(56, 189, 248, 0.42)) !important;
      border-radius: 18px !important;
      padding: 22px !important;
      box-shadow:
        0 16px 36px rgba(0, 0, 0, 0.52),
        inset 0 1px 0 rgba(255, 255, 255, 0.14),
        0 0 26px var(--accent-glow, rgba(56, 189, 248, 0.16)) !important;
      transform-style: preserve-3d;
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, border-color 0.25s ease;
      will-change: transform;
      position: relative;
      overflow: hidden;
    }

    body.mode-3d-active .card-3d-vibrant::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3.5px;
      background: var(--accent-gradient, linear-gradient(90deg, #38bdf8, #34d399, #fbbf24));
    }

    body.mode-3d-active .card-3d-vibrant::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), var(--accent-spot, rgba(56, 189, 248, 0.28)), transparent 65%);
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    body.mode-3d-active .card-3d-vibrant:hover::after {
      opacity: 1;
    }

    body.mode-3d-active .card-3d-vibrant:hover {
      box-shadow:
        0 26px 52px rgba(0, 0, 0, 0.7),
        0 0 36px var(--accent-glow, rgba(56, 189, 248, 0.38)) !important;
    }

    /* Vibrant CTA & CV Download Buttons */
    body.mode-3d-active .button,
    body.mode-3d-active a[class*="btn"],
    body.mode-3d-active a[download] {
      font-family: var(--font-display) !important;
      background: linear-gradient(135deg, #38bdf8 0%, #34d399 55%, #fbbf24 100%) !important;
      color: #050814 !important;
      font-weight: 700 !important;
      letter-spacing: -0.01em !important;
      border: none !important;
      border-radius: 12px !important;
      box-shadow: 0 10px 28px rgba(56, 189, 248, 0.38) !important;
      transition: transform 0.2s ease, box-shadow 0.2s ease !important;
    }

    body.mode-3d-active .button:hover,
    body.mode-3d-active a[download]:hover {
      transform: translateY(-3px) scale(1.03) !important;
      box-shadow: 0 16px 34px rgba(52, 211, 153, 0.5) !important;
    }

    body.mode-3d-active a[href*="dashboard.html"],
    body.mode-3d-active a[href*="road-safety-analysis"],
    body.mode-3d-active a[href*="github.com"],
    body.mode-3d-active a[href*="linkedin.com"] {
      font-family: var(--font-display) !important;
      color: #38bdf8 !important;
      font-weight: 700 !important;
    }

    .mini-3d-stage {
      width: 100%;
      height: 100%;
      min-height: 185px;
      border-radius: 14px;
      overflow: hidden;
      position: relative;
      cursor: grab;
      background: radial-gradient(circle at 25% 20%, #1e1b4b 0%, #0f172a 60%, #050814 100%);
      border: 1px solid rgba(56, 189, 248, 0.45);
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55), inset 0 0 24px rgba(56, 189, 248, 0.18);
    }

    .mini-3d-stage:active {
      cursor: grabbing;
    }

    .mini-3d-label {
      position: absolute;
      bottom: 8px;
      left: 10px;
      right: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      background: linear-gradient(90deg, #38bdf8, #34d399, #fbbf24);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      pointer-events: none;
      font-weight: 800;
    }

    .skill-orb-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      margin-bottom: 10px;
      font-family: var(--font-mono) !important;
      font-size: 13px;
      font-weight: 800;
      color: #050814 !important;
      background: var(--accent-gradient, linear-gradient(135deg, #38bdf8, #34d399));
      box-shadow: 0 6px 20px var(--accent-glow, rgba(56, 189, 248, 0.45));
      transform: translateZ(18px);
    }

    #toggle-3d-global {
      font-family: var(--font-mono) !important;
      background: linear-gradient(135deg, #38bdf8 0%, #c084fc 50%, #f472b6 100%);
      color: #050814;
      border: none;
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.05em;
      cursor: pointer;
      box-shadow: 0 4px 18px rgba(192, 132, 252, 0.45);
      transition: transform 0.2s ease;
    }

    #toggle-3d-global:hover {
      transform: scale(1.06);
    }
  `;
  document.head.appendChild(style);
  document.body.classList.add("mode-3d-active");

  const nav = document.querySelector("header nav") || document.querySelector("header");
  if (nav && !document.getElementById("toggle-3d-global")) {
    const btn = document.createElement("button");
    btn.id = "toggle-3d-global";
    btn.type = "button";
    btn.textContent = "3D WORLD: ON";
    btn.addEventListener("click", () => {
      const on = document.body.classList.toggle("mode-3d-active");
      btn.textContent = on ? "3D WORLD: ON" : "3D WORLD: OFF";
    });
    nav.appendChild(btn);
  }

  const cardThemes = [
    {
      border: "rgba(56, 189, 248, 0.48)",
      glow: "rgba(56, 189, 248, 0.24)",
      spot: "rgba(56, 189, 248, 0.3)",
      grad: "linear-gradient(90deg, #38bdf8, #2dd4bf)"
    },
    {
      border: "rgba(52, 211, 153, 0.48)",
      glow: "rgba(52, 211, 153, 0.24)",
      spot: "rgba(52, 211, 153, 0.3)",
      grad: "linear-gradient(90deg, #34d399, #fbbf24)"
    },
    {
      border: "rgba(192, 132, 252, 0.48)",
      glow: "rgba(192, 132, 252, 0.24)",
      spot: "rgba(192, 132, 252, 0.3)",
      grad: "linear-gradient(90deg, #c084fc, #f472b6)"
    },
    {
      border: "rgba(251, 191, 36, 0.48)",
      glow: "rgba(251, 191, 36, 0.24)",
      spot: "rgba(251, 191, 36, 0.3)",
      grad: "linear-gradient(90deg, #fbbf24, #fb7185)"
    }
  ];

  let themeIdx = 0;
  function styleAs3DCard(el, addSkillOrb) {
    if (!el || el.dataset.styled3d === "1" || el.id === "data-observatory-3d" || el.closest("#data-observatory-3d")) return;
    el.dataset.styled3d = "1";
    const t = cardThemes[themeIdx % cardThemes.length];
    themeIdx++;

    el.classList.add("card-3d-vibrant");
    el.style.setProperty("--accent-border", t.border);
    el.style.setProperty("--accent-glow", t.glow);
    el.style.setProperty("--accent-spot", t.spot);
    el.style.setProperty("--accent-gradient", t.grad);

    if (addSkillOrb && !el.querySelector(".skill-orb-badge")) {
      const numMatch = (el.textContent || "").trim().match(/^(0\d)/);
      const badge = document.createElement("div");
      badge.className = "skill-orb-badge";
      badge.textContent = numMatch ? numMatch[1] : "3D";
      el.prepend(badge);
    }

    el.addEventListener("pointermove", (e) => {
      if (!document.body.classList.contains("mode-3d-active")) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 12;
      const rotX = (0.5 - y) * 12;
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      el.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(10px)`;
    });

    el.addEventListener("pointerleave", () => {
      el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  }

  document.querySelectorAll("#about [class*='stat'], #about [class*='metric'], #about [class*='grid'] > div").forEach((el) => {
    styleAs3DCard(el, false);
  });

  document.querySelectorAll("#skills [class*='grid'] > div, #skills .skill-card, #skills .toolkit-item").forEach((el) => {
    styleAs3DCard(el, true);
  });

  const skillNames = ["Python & SQL", "Pandas & NumPy", "Excel", "Power BI", "Tableau", "Machine Learning", "Computer Vision", "HTML & CSS"];
  document.querySelectorAll("div").forEach((div) => {
    if (div.children.length >= 2 && div.children.length <= 5 && div.offsetHeight < 260) {
      const txt = div.textContent || "";
      if (skillNames.some((s) => txt.includes(s)) && !txt.includes("Tools for asking")) {
        styleAs3DCard(div, true);
      }
    }
  });

  document.querySelectorAll("#projects article, #projects .project-card, #projects [class*='project']").forEach((el) => {
    if (el.offsetHeight > 140 && el.offsetHeight < 750) styleAs3DCard(el, false);
  });

  document.querySelectorAll("#education [class*='item'], #education [class*='row'], #education [class*='card'], #education [class*='grid'] > div").forEach((el) => {
    styleAs3DCard(el, false);
  });
  document.querySelectorAll("div").forEach((div) => {
    const txt = div.textContent || "";
    if ((txt.includes("Anglia Ruskin University") || txt.includes("Narasaraopet Institute")) && div.offsetHeight > 50 && div.offsetHeight < 220 && div.children.length <= 4) {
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
    new THREE.OctahedronGeometry(0.95, 0),
    new THREE.IcosahedronGeometry(0.85, 0),
    new THREE.TetrahedronGeometry(0.9, 0),
    new THREE.TorusGeometry(0.75, 0.2, 12, 28)
  ];
  const palette = [0x38bdf8, 0x2dd4bf, 0xc084fc, 0xfbbf24, 0xf472b6, 0x34d399];

  const nodes = [];
  for (let i = 0; i < 24; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length],
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const mesh = new THREE.Mesh(shapes[i % shapes.length], mat);
    mesh.position.set(
      (Math.random() - 0.5) * 28,
      (Math.random() - 0.5) * 18,
      (Math.random() - 0.5) * 10 - 2
    );
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    floatGroup.add(mesh);
    nodes.push({
      mesh,
      rx: (Math.random() - 0.5) * 0.009,
      ry: (Math.random() - 0.5) * 0.011,
      baseY: mesh.position.y,
      phase: Math.random() * 6.28
    });
  }

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("pointermove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    bgCamera.aspect = window.innerWidth / window.innerHeight;
    bgCamera.updateProjectionMatrix();
    bgRenderer.setSize(window.innerWidth, window.innerHeight);
  });

  const miniScenes = [];
  function createMini3D(el, type, badgeText) {
    el.innerHTML = `<div class="mini-3d-stage"><div class="mini-3d-label"><span>${badgeText}</span><span>3D · DRAG</span></div></div>`;
    const stage = el.querySelector(".mini-3d-stage");
    const w = stage.clientWidth || 260;
    const h = stage.clientHeight || 185;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 2.5, 4.6);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.prepend(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xe0e7ff, 0.75));
    const p1 = new THREE.PointLight(0x38bdf8, 2.2, 15);
    p1.position.set(3, 4, 4);
    scene.add(p1);
    const p2 = new THREE.PointLight(0xf472b6, 1.8, 15);
    p2.position.set(-3, 3, -3);
    scene.add(p2);

    const pivot = new THREE.Group();
    scene.add(pivot);

    if (type === "safety") {
      const specs = [
        { x: -1.1, h: 1.6, c: 0x38bdf8 },
        { x: -0.35, h: 0.95, c: 0x2dd4bf },
        { x: 0.4, h: 1.35, c: 0xfbbf24 },
        { x: 1.15, h: 2.05, c: 0xf43f5e }
      ];
      specs.forEach((s) => {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, s.h, 0.42),
          new THREE.MeshStandardMaterial({ color: s.c, emissive: s.c, emissiveIntensity: 0.5, roughness: 0.25 })
        );
        bar.position.set(s.x, s.h / 2 - 0.8, 0);
        pivot.add(bar);
      });
      const base = new THREE.GridHelper(3.4, 8, 0x38bdf8, 0x1e293b);
      base.position.y = -0.8;
      pivot.add(base);
    } else if (type === "market") {
      const vals = [0.6, 0.85, 0.72, 1.15, 1.05, 1.48, 1.38, 1.85];
      const barCols = [0x38bdf8, 0x2dd4bf, 0x34d399, 0xa3e635, 0xfbbf24, 0xfb923c, 0xf472b6, 0xc084fc];
      vals.forEach((v, i) => {
        const x = (i - 3.5) * 0.42;
        const c = barCols[i % barCols.length];
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, v, 0.24),
          new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.45, roughness: 0.25 })
        );
        bar.position.set(x, v / 2 - 0.85, 0);
        pivot.add(bar);
      });
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-1.6, -0.35, 0.25),
        new THREE.Vector3(1.6, 0.95, 0.25)
      ]);
      pivot.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xfef08a })));
    } else {
      const cube = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.55, 1.55, 1.55)),
        new THREE.LineBasicMaterial({ color: 0x2dd4bf })
      );
      pivot.add(cube);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.88, 0.03, 12, 36),
        new THREE.MeshBasicMaterial({ color: 0xf472b6 })
      );
      ring.rotation.x = Math.PI / 3;
      pivot.add(ring);
      const core = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.45, 0.14, 64, 12),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x8b5cf6, emissiveIntensity: 0.5, wireframe: true })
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
    if (!document.body.classList.contains("mode-3d-active")) return;
    t += 0.015;

    floatGroup.rotation.y += (mouseX * 0.22 - floatGroup.rotation.y) * 0.04;
    floatGroup.rotation.x += (-mouseY * 0.14 - floatGroup.rotation.x) * 0.04;
    floatGroup.position.y = window.scrollY * 0.0025;

    nodes.forEach((n) => {
      n.mesh.rotation.x += n.rx;
      n.mesh.rotation.y += n.ry;
      n.mesh.position.y = n.baseY + Math.sin(t + n.phase) * 0.28;
    });
    bgRenderer.render(bgScene, bgCamera);

    miniScenes.forEach((m) => {
      if (!m.draggingRef()) m.pivot.rotation.y += 0.012;
      m.renderer.render(m.scene, m.camera);
    });
  }
  loop();
})();
