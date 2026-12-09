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
      --card-bg: rgba(13, 22, 48, 0.88);
      --text-primary: #ffffff;
      --text-secondary: #f1f5f9;
    }

    body.font-modern {
      --font-heading: 'Plus Jakarta Sans', Arial, sans-serif;
    }

    body.mode-3d-active {
      --theme-bg: linear-gradient(155deg, rgba(6, 12, 32, 0.82) 0%, rgba(12, 23, 56, 0.86) 52%, rgba(4, 8, 22, 0.92) 100%);
      --theme-accent: #00e5ff;
      --card-bg: rgba(13, 22, 48, 0.88);
      background-color: #050917 !important;
      background-image: var(--theme-bg), url('assets/bg-3d-data.svg') !important;
      background-size: cover !important;
      background-position: center top !important;
      background-attachment: fixed !important;
      font-family: var(--font-body) !important;
      font-weight: 700 !important;
      color: var(--text-primary) !important;
      perspective: 1600px;
      overflow-x: hidden;
    }

    body.mode-3d-active h1,
    body.mode-3d-active h2,
    body.mode-3d-active h3,
    body.mode-3d-active h4 {
      font-family: var(--font-heading) !important;
      font-weight: 900 !important;
      color: #ffffff !important;
      letter-spacing: -0.02em !important;
      text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85) !important;
      -webkit-text-fill-color: #ffffff !important;
    }

    body.mode-3d-active h1 em,
    body.mode-3d-active h2 em {
      font-family: var(--font-heading) !important;
      font-weight: 900 !important;
      font-style: italic !important;
      color: #00e5ff !important;
      -webkit-text-fill-color: #00e5ff !important;
      text-shadow: 0 0 24px rgba(0, 229, 255, 0.6) !important;
    }

    body.mode-3d-active p,
    body.mode-3d-active li {
      font-family: var(--font-body) !important;
      font-weight: 600 !important;
      font-size: 16.5px !important;
      color: #f1f5f9 !important;
      line-height: 1.7 !important;
    }

    /* Thick, high-visibility keyword pills for Python, SQL, Power BI, Tableau, etc. */
    .tech-pill-thick {
      display: inline-block;
      font-family: var(--font-mono) !important;
      font-weight: 800 !important;
      font-size: 13px !important;
      letter-spacing: 0.04em !important;
      padding: 3px 10px !important;
      margin: 2px 3px !important;
      border-radius: 7px !important;
      border: 2px solid currentColor !important;
      background: rgba(6, 12, 30, 0.92) !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55) !important;
      vertical-align: middle;
    }

    body.mode-3d-active header {
      background: rgba(6, 11, 28, 0.92) !important;
      backdrop-filter: blur(14px);
      border-bottom: 3px solid #00e5ff !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.75) !important;
    }

    body.mode-3d-active header a {
      font-family: var(--font-heading) !important;
      font-weight: 800 !important;
      font-size: 15.5px !important;
      color: #ffffff !important;
    }

    body.mode-3d-active header a:hover {
      color: #00e5ff !important;
    }

    body.mode-3d-active section,
    body.mode-3d-active footer {
      background: transparent !important;
      border-color: rgba(0, 229, 255, 0.4) !important;
    }

    #bg-3d-constellation {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.78;
    }

    header, main, section, footer {
      position: relative;
      z-index: 1;
    }

    /* Thick solid 3D cards across every section */
    body.mode-3d-active .card-3d-vibrant {
      background: var(--card-bg) !important;
      backdrop-filter: blur(12px);
      border: 3px solid var(--thick-color, #00e5ff) !important;
      border-top: 8px solid var(--thick-color, #00e5ff) !important;
      border-radius: 16px !important;
      padding: 22px !important;
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.75), 0 0 24px var(--thick-glow, rgba(0, 229, 255, 0.3)) !important;
      transform-style: preserve-3d;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      will-change: transform;
      position: relative;
    }

    body.mode-3d-active .card-3d-vibrant:hover {
      box-shadow: 0 24px 48px rgba(0, 0, 0, 0.9), 0 0 36px var(--thick-glow, rgba(0, 229, 255, 0.6)) !important;
    }

    body.mode-3d-active .button,
    body.mode-3d-active a[class*="btn"],
    body.mode-3d-active a[download] {
      font-family: var(--font-heading) !important;
      background: #00e5ff !important;
      color: #050a18 !important;
      font-weight: 900 !important;
      font-size: 15.5px !important;
      border: 2.5px solid #ffffff !important;
      border-radius: 10px !important;
      padding: 12px 22px !important;
      box-shadow: 0 8px 24px rgba(0, 229, 255, 0.5) !important;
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
      font-size: 15px !important;
      text-decoration: underline !important;
      text-underline-offset: 4px;
    }

    .mini-3d-stage {
      width: 100%;
      height: 100%;
      min-height: 195px;
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      cursor: grab;
      background: #060c1f;
      border: 3px solid #00e5ff;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.8);
    }

    .mini-3d-label {
      position: absolute;
      bottom: 8px;
      left: 10px;
      right: 10px;
      display: flex;
      justify-content: space-between;
      font-family: var(--font-mono) !important;
      font-size: 11.5px;
      font-weight: 800;
      color: #00e5ff !important;
      background: rgba(5, 10, 24, 0.92);
      border: 1px solid #00e5ff;
      padding: 4px 9px;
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
      background: #0d1630;
      color: #00e5ff;
      border: 2.5px solid #00e5ff;
      border-radius: 999px;
      padding: 5px 13px;
      font-size: 11.5px;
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

  // Highlight key technical words across text nodes with thick vibrant colors
  const keywordColors = [
    { re: /\b(PYTHON|Python)\b/g, color: "#00e5ff" },
    { re: /\b(SQL)\b/g, color: "#00f59b" },
    { re: /\b(POWER BI|Power BI)\b/g, color: "#ffb703" },
    { re: /\b(TABLEAU|Tableau)\b/g, color: "#ff4d6d" },
    { re: /\b(Pandas|NumPy|Excel)\b/g, color: "#38bdf8" },
    { re: /\b(YOLO26n|ExecuTorch|Computer Vision)\b/g, color: "#c084fc" },
    { re: /\b(Android|Kotlin|OpenStreetMap)\b/g, color: "#2dd4bf" },
    { re: /\b(Machine Learning|Linear Regression|Supervised Learning)\b/g, color: "#fb923c" },
    { re: /\b(HTML5?|CSS3?|BI DASHBOARD|UK PUBLIC SECTOR DATA)\b/g, color: "#f472b6" }
  ];

  function highlightKeywords() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      const tag = parent.tagName;
      if (["SCRIPT", "STYLE", "BUTTON", "A", "H1", "H2"].includes(tag)) continue;
      if (parent.closest(".tech-pill-thick") || parent.closest("#data-observatory-3d")) continue;
      if (keywordColors.some((k) => k.re.test(node.nodeValue))) {
        textNodes.push(node);
      }
    }

    textNodes.forEach((txtNode) => {
      let html = txtNode.nodeValue
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      keywordColors.forEach((k) => {
        html = html.replace(k.re, `<span class="tech-pill-thick" style="color:${k.color};">$1</span>`);
      });
      const wrapper = document.createElement("span");
      wrapper.innerHTML = html;
      txtNode.parentNode.replaceChild(wrapper, txtNode);
    });
  }
  highlightKeywords();

  // Header font switcher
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
  }

  // Working Color Theme Switcher (Navy -> Emerald -> Royal -> Crimson)
  const themeStyle = document.createElement("style");
  themeStyle.textContent = `
    body.theme-emerald {
      --theme-bg: linear-gradient(155deg, rgba(3, 26, 22, 0.84) 0%, rgba(8, 48, 40, 0.88) 52%, rgba(2, 16, 14, 0.94) 100%) !important;
      --theme-accent: #00f59b !important;
      --card-bg: rgba(8, 36, 30, 0.90) !important;
    }
    body.theme-royal {
      --theme-bg: linear-gradient(155deg, rgba(22, 8, 44, 0.84) 0%, rgba(40, 14, 78, 0.88) 52%, rgba(12, 4, 26, 0.94) 100%) !important;
      --theme-accent: #c084fc !important;
      --card-bg: rgba(28, 12, 56, 0.90) !important;
    }
    body.theme-crimson {
      --theme-bg: linear-gradient(155deg, rgba(36, 7, 18, 0.84) 0%, rgba(64, 12, 32, 0.88) 52%, rgba(20, 4, 10, 0.94) 100%) !important;
      --theme-accent: #ff4d6d !important;
      --card-bg: rgba(44, 10, 24, 0.90) !important;
    }
    body.mode-3d-active header {
      border-bottom-color: var(--theme-accent, #00e5ff) !important;
    }
    body.mode-3d-active h1 em,
    body.mode-3d-active h2 em {
      color: var(--theme-accent, #00e5ff) !important;
      -webkit-text-fill-color: var(--theme-accent, #00e5ff) !important;
    }
  `;
  document.head.appendChild(themeStyle);

  const navBar = document.querySelector("header nav") || document.querySelector("header");
  if (navBar && !document.getElementById("color-switcher-btn")) {
    const themes = ["", "theme-emerald", "theme-royal", "theme-crimson"];
    const labels = ["COLOR: NAVY", "COLOR: EMERALD", "COLOR: ROYAL", "COLOR: CRIMSON"];
    const btnColors = ["#00e5ff", "#00f59b", "#c084fc", "#ff4d6d"];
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
      colorBtn.style.borderColor = btnColors[tIdx];
      colorBtn.style.color = btnColors[tIdx];
    });
    navBar.appendChild(colorBtn);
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

  const skillNames = ["Python", "Pandas", "Excel", "Power BI", "Tableau", "Machine Learning", "Computer Vision", "HTML"];
  document.querySelectorAll("div").forEach((div) => {
    if (div.children.length >= 2 && div.children.length <= 6 && div.offsetHeight < 290) {
      const txt = div.textContent || "";
      if (skillNames.some((s) => txt.includes(s)) && !txt.includes("Tools for asking") && !txt.includes("Projects with")) {
        styleAs3DCard(div, true);
      }
    }
  });

  document.querySelectorAll("#projects article, #projects .project-card, #projects [class*='project']").forEach((el) => {
    if (el.offsetHeight > 140 && el.offsetHeight < 850) styleAs3DCard(el, false);
  });

  document.querySelectorAll("#education [class*='item'], #education [class*='row'], #education [class*='card'], #education [class*='grid'] > div").forEach((el) => styleAs3DCard(el, false));
  document.querySelectorAll("div").forEach((div) => {
    const txt = div.textContent || "";
    if ((txt.includes("Anglia Ruskin University") || txt.includes("Narasaraopet Institute")) && div.offsetHeight > 50 && div.offsetHeight < 240 && div.children.length <= 5) {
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
      opacity: 0.55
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
    const h = stage.clientHeight || 195;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 2.5, 4.6);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.prepend(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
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

// === WORKING MULTI-THEME SWITCHER (NAVY / EMERALD / ROYAL / CRIMSON) ===
(function () {
  const s = document.createElement("style");
  s.textContent = `
    body.mode-3d-active {
      --theme-bg: linear-gradient(155deg, rgba(6, 12, 32, 0.82) 0%, rgba(12, 23, 56, 0.86) 52%, rgba(4, 8, 22, 0.92) 100%);
      --theme-accent: #00e5ff;
      --card-bg: rgba(13, 22, 48, 0.90);
      background-image: var(--theme-bg), url('assets/bg-3d-data.svg') !important;
    }
    body.theme-emerald {
      --theme-bg: linear-gradient(155deg, rgba(3, 28, 23, 0.85) 0%, rgba(7, 52, 42, 0.88) 52%, rgba(2, 16, 14, 0.94) 100%) !important;
      --theme-accent: #00f59b !important;
      --card-bg: rgba(8, 38, 31, 0.92) !important;
    }
    body.theme-royal {
      --theme-bg: linear-gradient(155deg, rgba(24, 8, 48, 0.85) 0%, rgba(44, 14, 84, 0.88) 52%, rgba(12, 4, 26, 0.94) 100%) !important;
      --theme-accent: #c084fc !important;
      --card-bg: rgba(30, 12, 60, 0.92) !important;
    }
    body.theme-crimson {
      --theme-bg: linear-gradient(155deg, rgba(40, 7, 20, 0.85) 0%, rgba(70, 12, 35, 0.88) 52%, rgba(20, 4, 10, 0.94) 100%) !important;
      --theme-accent: #ff4d6d !important;
      --card-bg: rgba(48, 10, 26, 0.92) !important;
    }
    body.mode-3d-active header {
      border-bottom-color: var(--theme-accent, #00e5ff) !important;
    }
    body.mode-3d-active h1 em,
    body.mode-3d-active h2 em {
      color: var(--theme-accent, #00e5ff) !important;
      -webkit-text-fill-color: var(--theme-accent, #00e5ff) !important;
    }
  `;
  document.head.appendChild(s);

  const navBar = document.querySelector("header nav") || document.querySelector("header");
  if (!navBar) return;

  const oldBtn = document.getElementById("color-switcher-btn");
  if (oldBtn) oldBtn.remove();

  const themes = ["", "theme-emerald", "theme-royal", "theme-crimson"];
  const labels = ["COLOR: NAVY", "COLOR: EMERALD", "COLOR: ROYAL", "COLOR: CRIMSON"];
  const btnColors = ["#00e5ff", "#00f59b", "#c084fc", "#ff4d6d"];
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
    colorBtn.style.borderColor = btnColors[tIdx];
    colorBtn.style.color = btnColors[tIdx];
  });
  navBar.appendChild(colorBtn);
})();

// === DIRECT-STYLE COLOR THEME SWITCHER (NAVY / EMERALD / ROYAL / CRIMSON) ===
(function () {
  const navBar = document.querySelector("header nav") || document.querySelector("header");
  if (!navBar) return;

  // Remove any earlier duplicate COLOR buttons
  document.querySelectorAll("#color-switcher-btn").forEach((b) => b.remove());

  const palettes = [
    {
      label: "COLOR: NAVY",
      accent: "#00e5ff",
      bg: "linear-gradient(155deg, rgba(6, 12, 32, 0.82) 0%, rgba(12, 23, 56, 0.86) 52%, rgba(4, 8, 22, 0.92) 100%), url('assets/bg-3d-data.svg')",
      card: "rgba(13, 22, 48, 0.92)"
    },
    {
      label: "COLOR: EMERALD",
      accent: "#00f59b",
      bg: "linear-gradient(155deg, rgba(3, 32, 26, 0.85) 0%, rgba(8, 58, 46, 0.88) 52%, rgba(2, 18, 15, 0.94) 100%), url('assets/bg-3d-data.svg')",
      card: "rgba(8, 42, 34, 0.92)"
    },
    {
      label: "COLOR: ROYAL",
      accent: "#c084fc",
      bg: "linear-gradient(155deg, rgba(28, 10, 56, 0.85) 0%, rgba(50, 16, 94, 0.88) 52%, rgba(14, 5, 30, 0.94) 100%), url('assets/bg-3d-data.svg')",
      card: "rgba(34, 14, 68, 0.92)"
    },
    {
      label: "COLOR: CRIMSON",
      accent: "#ff4d6d",
      bg: "linear-gradient(155deg, rgba(46, 8, 22, 0.85) 0%, rgba(78, 14, 38, 0.88) 52%, rgba(22, 4, 11, 0.94) 100%), url('assets/bg-3d-data.svg')",
      card: "rgba(54, 12, 28, 0.92)"
    }
  ];

  let idx = 0;
  const colorBtn = document.createElement("button");
  colorBtn.id = "color-switcher-btn";
  colorBtn.className = "ctrl-pill";
  colorBtn.type = "button";
  colorBtn.textContent = palettes[0].label;

  function applyTheme(p) {
    document.body.style.setProperty("background-image", p.bg, "important");
    document.body.style.setProperty("--card-bg", p.card, "important");
    document.body.style.setProperty("--theme-accent", p.accent, "important");

    const header = document.querySelector("header");
    if (header) header.style.setProperty("border-bottom-color", p.accent, "important");

    document.querySelectorAll("h1 em, h2 em").forEach((el) => {
      el.style.setProperty("color", p.accent, "important");
      el.style.setProperty("-webkit-text-fill-color", p.accent, "important");
    });

    colorBtn.textContent = p.label;
    colorBtn.style.borderColor = p.accent;
    colorBtn.style.color = p.accent;
  }

  colorBtn.addEventListener("click", () => {
    idx = (idx + 1) % palettes.length;
    applyTheme(palettes[idx]);
  });

  navBar.appendChild(colorBtn);
})();
