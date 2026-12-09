(function () {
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
      opacity: 0.48;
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
      background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.16), rgba(192, 132, 252, 0.09) 40%, transparent 70%);
      opacity: 0;
      transition: opacity 0.25s ease;
    }
    body.mode-3d-active .tilt-3d-card:hover::after {
      opacity: 1;
    }
    body.mode-3d-active .tilt-3d-card:hover {
      box-shadow: 0 18px 38px rgba(15, 23, 42, 0.14);
    }
    .mini-3d-stage {
      width: 100%;
      height: 100%;
      min-height: 175px;
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      cursor: grab;
      background: radial-gradient(circle at 25% 20%, #1e1b4b 0%, #0f172a 60%, #090d16 100%);
      border: 1px solid rgba(56, 189, 248, 0.4);
      box-shadow: 0 12px 28px rgba(15, 23, 42, 0.22), inset 0 0 24px rgba(56, 189, 248, 0.12);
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
    #toggle-3d-global {
      background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
      color: #38bdf8;
      border: 1px solid rgba(56, 189, 248, 0.45);
      border-radius: 999px;
      padding: 5px 13px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.05em;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    #toggle-3d-global:hover {
      background: linear-gradient(135deg, #38bdf8 0%, #34d399 100%);
      color: #090d16;
    }
  `;
  document.head.appendChild(style);
  document.body.classList.add("mode-3d-active");

  const nav = document.querySelector("header nav") || document.querySelector("header");
  if (nav && !document.getElementById("toggle-3d-global")) {
    const btn = document.createElement("button");
    btn.id = "toggle-3d-global";
    btn.type = "button";
    btn.textContent = "3D FX: ON";
    btn.addEventListener("click", () => {
      const on = document.body.classList.toggle("mode-3d-active");
      btn.textContent = on ? "3D FX: ON" : "3D FX: OFF";
    });
    nav.appendChild(btn);
  }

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

  // Vibrant multi-colour 3D background constellation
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
    new THREE.TorusGeometry(0.65, 0.18, 12, 24)
  ];
  const palette = [0x38bdf8, 0x2dd4bf, 0xc084fc, 0xfbbf24, 0xf472b6, 0x34d399];

  const nodes = [];
  for (let i = 0; i < 18; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length],
      wireframe: true,
      transparent: true,
      opacity: 0.36
    });
    const mesh = new THREE.Mesh(shapes[i % shapes.length], mat);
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

    scene.add(new THREE.AmbientLight(0xe0e7ff, 0.75));
    const p1 = new THREE.PointLight(0x38bdf8, 2.0, 15);
    p1.position.set(3, 4, 4);
    scene.add(p1);
    const p2 = new THREE.PointLight(0xf472b6, 1.6, 15);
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
          new THREE.MeshStandardMaterial({ color: s.c, emissive: s.c, emissiveIntensity: 0.45, roughness: 0.25 })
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
          new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.4, roughness: 0.25 })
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
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x8b5cf6, emissiveIntensity: 0.45, wireframe: true })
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
