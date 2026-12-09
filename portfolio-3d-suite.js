(function () {
  // Inject 3D styles & perspective rules across the entire site
  const style = document.createElement("style");
  style.textContent = `
    body.mode-3d-active {
      perspective: 1400px;
    }
    #bg-3d-constellation {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 0;
      opacity: 0.42;
      transition: opacity 0.4s ease;
    }
    body:not(.mode-3d-active) #bg-3d-constellation {
      opacity: 0;
    }
    header, main, section, footer {
      position: relative;
      z-index: 1;
    }
    .tilt-3d-card {
      transform-style: preserve-3d;
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, border-color 0.25s ease;
      will-change: transform;
      position: relative;
    }
    .tilt-3d-card::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(183, 217, 104, 0.16), transparent 62%);
      opacity: 0;
      transition: opacity 0.25s ease;
    }
    body.mode-3d-active .tilt-3d-card:hover::after {
      opacity: 1;
    }
    body.mode-3d-active .tilt-3d-card:hover {
      box-shadow: 0 18px 36px rgba(18, 25, 18, 0.12);
    }
    .mini-3d-stage {
      width: 100%;
      height: 100%;
      min-height: 170px;
      border-radius: 10px;
      overflow: hidden;
      position: relative;
      cursor: grab;
      background: radial-gradient(circle at 30% 25%, #1f2e21 0%, #101711 100%);
      border: 1px solid rgba(183, 217, 104, 0.28);
      box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.45);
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
      color: #b7d968;
      pointer-events: none;
      font-weight: 700;
    }
    #toggle-3d-global {
      background: #141c15;
      color: #b7d968;
      border: 1px solid #2e3d30;
      border-radius: 999px;
      padding: 5px 12px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.05em;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    #toggle-3d-global:hover {
      background: #b7d968;
      color: #141c15;
    }
  `;
  document.head.appendChild(style);
  document.body.classList.add("mode-3d-active");

  // 1. Add floating "3D FX: ON" toggle button in header nav
  const nav = document.querySelector("header nav") || document.querySelector("header");
  if (nav && !document.getElementById("toggle-3d-global")) {
    const btn = document.createElement("button");
    btn.id = "toggle-3d-global";
    btn.type = "button";
    btn.textContent = "3D FX: ON";
    btn.title = "Toggle site-wide 3D animations and tilt";
    btn.addEventListener("click", () => {
      const on = document.body.classList.toggle("mode-3d-active");
      btn.textContent = on ? "3D FX: ON" : "3D FX: OFF";
    });
    nav.appendChild(btn);
  }

  // 2. Apply interactive 3D tilt + specular light to all cards, skill tiles, metrics, and contact rows
  const tiltSelectors = [
    ".project-card",
    ".project-visual",
    ".skill-card",
    ".toolkit-item",
    ".metric",
    ".stat",
    ".contact-link",
    ".edu-item",
    "[class*='grid'] > div"
  ];
  const seen = new Set();
  tiltSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      if (seen.has(el) || el.id === "data-observatory-3d" || el.closest("#data-observatory-3d")) return;
      if (el.offsetHeight < 36 || el.offsetHeight > 650) return;
      seen.add(el);
      el.classList.add("tilt-3d-card");

      el.addEventListener("pointermove", (e) => {
        if (!document.body.classList.contains("mode-3d-active")) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotY = (x - 0.5) * 10;
        const rotX = (0.5 - y) * 10;
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`;
      });

      el.addEventListener("pointerleave", () => {
        el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
      });
    });
  });

  if (typeof THREE === "undefined") return;

  // 3. Full-viewport subtle 3D Data Constellation background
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
    new THREE.OctahedronGeometry(0.85, 0),
    new THREE.IcosahedronGeometry(0.75, 0),
    new THREE.TetrahedronGeometry(0.8, 0),
    new THREE.BoxGeometry(0.95, 0.95, 0.95)
  ];
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x6b8e3d, wireframe: true, transparent: true, opacity: 0.32 });

  const nodes = [];
  for (let i = 0; i < 16; i++) {
    const mesh = new THREE.Mesh(shapes[i % shapes.length], wireMat);
    mesh.position.set(
      (Math.random() - 0.5) * 26,
      (Math.random() - 0.5) * 16,
      (Math.random() - 0.5) * 10 - 2
    );
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    floatGroup.add(mesh);
    nodes.push({
      mesh,
      rx: (Math.random() - 0.5) * 0.008,
      ry: (Math.random() - 0.5) * 0.01,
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

  // 4. Upgrade each of the 3 Project Visual Boxes into interactive mini 3D scenes
  const miniScenes = [];
  function createMini3D(el, type, badgeText) {
    el.innerHTML = `<div class="mini-3d-stage"><div class="mini-3d-label"><span>${badgeText}</span><span>3D · DRAG</span></div></div>`;
    const stage = el.querySelector(".mini-3d-stage");
    const w = stage.clientWidth || 260;
    const h = stage.clientHeight || 175;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 50);
    camera.position.set(0, 2.5, 4.6);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    stage.prepend(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const dLight = new THREE.DirectionalLight(0xd9f99d, 1.1);
    dLight.position.set(3, 5, 4);
    scene.add(dLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    if (type === "safety") {
      // 3D Speed-Limit Volume vs KSI Lethality Pillars
      const specs = [
        { x: -1.1, h: 1.6, c: 0x84cc16 }, // 30mph high volume
        { x: -0.35, h: 0.95, c: 0xb7d968 },
        { x: 0.4, h: 1.35, c: 0xf97316 },
        { x: 1.15, h: 2.05, c: 0xef4444 } // 60mph 36.4% KSI peak
      ];
      specs.forEach((s) => {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, s.h, 0.42),
          new THREE.MeshStandardMaterial({ color: s.c, emissive: s.c, emissiveIntensity: 0.25 })
        );
        bar.position.set(s.x, s.h / 2 - 0.8, 0);
        pivot.add(bar);
      });
      const base = new THREE.GridHelper(3.4, 8, 0x4d6b38, 0x243322);
      base.position.y = -0.8;
      pivot.add(base);
    } else if (type === "market") {
      // 3D Ascending Financial Trend Bars + Regression Beam
      const vals = [0.6, 0.85, 0.72, 1.15, 1.05, 1.48, 1.38, 1.85];
      vals.forEach((v, i) => {
        const x = (i - 3.5) * 0.42;
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, v, 0.24),
          new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xb7d968 : 0xfbbf24, emissive: 0x65a30d, emissiveIntensity: 0.2 })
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
      // 3D WasteWise YOLO Bounding Box + Rotating Core
      const cube = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.55, 1.55, 1.55)),
        new THREE.LineBasicMaterial({ color: 0x5eead4 })
      );
      pivot.add(cube);
      const core = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.45, 0.14, 64, 12),
        new THREE.MeshStandardMaterial({ color: 0xb7d968, wireframe: true })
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

    miniScenes.push({ renderer, scene, camera, pivot, stage, draggingRef: () => dragging });
  }

  // Locate the 3 project badge boxes ("DfT / STATS19", "MARKET / MODEL", "DETECT / CLASSIFY")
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

    floatGroup.rotation.y += (mouseX * 0.18 - floatGroup.rotation.y) * 0.04;
    floatGroup.rotation.x += (-mouseY * 0.12 - floatGroup.rotation.x) * 0.04;
    floatGroup.position.y = window.scrollY * 0.002;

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
