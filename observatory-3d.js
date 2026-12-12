(function () {
  const container = document.getElementById("data-observatory-3d");
  if (!container || typeof THREE === "undefined") return;

  const modes = {
    safety: {
      badge: "PROJECT 01 · DfT STATS19 (2025)",
      title: "UK Road Safety & KSI Risk Terrain",
      stat1: "101,525 Collisions Audited",
      stat2: "36.4% KSI Rate on 60 mph · 3.47× Rural Lethality",
      link: "projects/road-safety-analysis/dashboard.html",
      linkText: "Open Full Dashboard ↗",
      badgeColor: "#38bdf8",
      ctaBg: "linear-gradient(135deg, #38bdf8 0%, #34d399 100%)"
    },
    wastewise: {
      badge: "PROJECT 02 · YOLO26n + EXECUTORCH",
      title: "Cambridge Vision & Recycling Grid",
      stat1: "0.737 mAP@50 · ~15k Image Dataset",
      stat2: "On-Device Android Inference + Offline OSM Routing",
      link: "#projects",
      linkText: "Inspect Project Details ↓",
      badgeColor: "#2dd4bf",
      ctaBg: "linear-gradient(135deg, #2dd4bf 0%, #a78bfa 100%)"
    },
    market: {
      badge: "PROJECT 03 · SUPERVISED ML",
      title: "Equity Trend & Regression Plane",
      stat1: "Historical Time-Series Feature Pipeline",
      stat2: "Linear Regression Trend Surface & Residual Fit",
      link: "#projects",
      linkText: "Inspect Project Details ↓",
      badgeColor: "#fbbf24",
      ctaBg: "linear-gradient(135deg, #fbbf24 0%, #fb7185 100%)"
    },
    chronotrace: {
      badge: "PROJECT 04 · PYTHON SDK v0.4 · SHA-256 + SQLITE",
      title: "ChronoTrace AI · Deterministic Replay Engine",
      stat1: "SHA-256 Hash Chain + SQLite Event Store",
      stat2: "@traced_step SDK · Memoized Replay · 23 CI Tests",
      link: "https://github.com/naveenpoluru999-design/chronotrace-ai",
      linkText: "Open GitHub Repository ↗",
      badgeColor: "#00f59b",
      ctaBg: "linear-gradient(135deg, #00e5ff 0%, #00f59b 100%)"
    }
  };

  let autoRotate = true;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let targetRotY = -0.35;
  let targetRotX = 0.28;

  const canvasWrap = container.querySelector(".obs-canvas");
  canvasWrap.style.background = "radial-gradient(circle at 25% 20%, #1e1b4b 0%, #0f172a 55%, #090d16 100%)";
  const width = canvasWrap.clientWidth || 520;
  const height = canvasWrap.clientHeight || 310;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 4.4, 7.6);
  camera.lookAt(0, 0.2, 0);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    canvasWrap.innerHTML = '<div style="padding:2rem;color:#e5e7eb;font-size:0.9rem;">3D WebGL preview unavailable in this browser.</div>';
    return;
  }
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  canvasWrap.appendChild(renderer.domElement);

  // Multi-colour studio lighting
  scene.add(new THREE.AmbientLight(0xe0e7ff, 0.65));

  const cyanLight = new THREE.PointLight(0x38bdf8, 2.2, 20);
  cyanLight.position.set(-4.5, 4.5, 4.5);
  scene.add(cyanLight);

  const magentaLight = new THREE.PointLight(0xf472b6, 1.8, 20);
  magentaLight.position.set(4.5, 3.5, -3.5);
  scene.add(magentaLight);

  const emeraldLight = new THREE.PointLight(0x34d399, 1.8, 20);
  emeraldLight.position.set(1.5, 5.5, 4.0);
  scene.add(emeraldLight);

  const rootGroup = new THREE.Group();
  rootGroup.rotation.set(targetRotX, targetRotY, 0);
  scene.add(rootGroup);

  // Dual-tone glowing grid
  const grid = new THREE.GridHelper(6.8, 18, 0x38bdf8, 0x1e293b);
  grid.position.y = -0.65;
  rootGroup.add(grid);

  // --- GROUP 1: GB & CAMBRIDGE ROAD SAFETY TERRAIN ---
  const safetyGroup = new THREE.Group();
  rootGroup.add(safetyGroup);

  const gbShape = new THREE.Shape();
  const gbPts = [
    [-0.9, -2.1], [-0.2, -2.0], [0.55, -1.75], [0.95, -1.2], [0.85, -0.6],
    [0.45, -0.15], [0.35, 0.45], [0.1, 1.05], [-0.15, 1.65], [-0.45, 2.05],
    [-0.75, 1.85], [-0.65, 1.25], [-0.85, 0.85], [-0.55, 0.35], [-0.95, -0.15],
    [-1.1, -0.75], [-0.75, -1.25], [-1.25, -1.75]
  ];
  gbShape.moveTo(gbPts[0][0], gbPts[0][1]);
  for (let i = 1; i < gbPts.length; i++) gbShape.lineTo(gbPts[i][0], gbPts[i][1]);
  gbShape.closePath();

  const gbGeo = new THREE.ExtrudeGeometry(gbShape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 });
  gbGeo.rotateX(-Math.PI / 2);
  const gbMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    emissive: 0x0f172a,
    roughness: 0.3,
    metalness: 0.65,
    transparent: true,
    opacity: 0.94
  });
  const gbMesh = new THREE.Mesh(gbGeo, gbMat);
  gbMesh.position.y = -0.55;
  safetyGroup.add(gbMesh);

  const gbWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(gbGeo),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
  );
  gbWire.position.copy(gbMesh.position);
  safetyGroup.add(gbWire);

  // Vibrant multi-colour KSI Risk Pillars
  const pillarsData = [
    { x: 0.52, z: 0.92, h: 1.55, color: 0x2dd4bf, cambridge: true }, // Cambridge Turquoise Beacon
    { x: 0.18, z: 1.28, h: 1.20, color: 0x38bdf8 },                  // London Electric Blue
    { x: -0.25, z: 0.45, h: 1.95, color: 0xfbbf24 },                 // Midlands Solar Gold
    { x: -0.35, z: -0.35, h: 2.30, color: 0xf43f5e },                // Northern Rural Coral-Crimson (3.47x)
    { x: -0.52, z: -1.25, h: 1.90, color: 0xc084fc },                // Scottish Highlands Violet (3.90x unlit)
    { x: -0.68, z: 1.05, h: 1.60, color: 0xfb923c }                  // South West Amber
  ];

  const pulseRings = [];
  pillarsData.forEach((d) => {
    const barGeo = new THREE.CylinderGeometry(0.085, 0.12, d.h, 20);
    const barMat = new THREE.MeshStandardMaterial({
      color: d.color,
      emissive: d.color,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.3
    });
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.set(d.x, -0.4 + d.h / 2, d.z);
    safetyGroup.add(bar);

    // Glowing cap orb
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    orb.position.set(d.x, -0.4 + d.h + 0.08, d.z);
    safetyGroup.add(orb);

    const ringGeo = new THREE.RingGeometry(0.15, 0.23, 28);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: d.color, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(d.x, -0.38, d.z);
    safetyGroup.add(ring);
    pulseRings.push({ ring, baseScale: d.cambridge ? 1.45 : 1.05, phase: Math.random() * 6.28 });
  });

  // --- GROUP 2: WASTEWISE 3D VISION & CAMBRIDGE OSM ROUTING ---
  const wasteGroup = new THREE.Group();
  wasteGroup.visible = false;
  rootGroup.add(wasteGroup);

  const boxGeo = new THREE.BoxGeometry(1.75, 1.75, 1.75);
  const boxEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(boxGeo),
    new THREE.LineBasicMaterial({ color: 0x2dd4bf })
  );
  boxEdges.position.y = 0.55;
  wasteGroup.add(boxEdges);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.03, 16, 48),
    new THREE.MeshBasicMaterial({ color: 0xc084fc })
  );
  innerRing.position.y = 0.55;
  innerRing.rotation.x = Math.PI / 3;
  wasteGroup.add(innerRing);

  const corePoly = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.62, 1),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5, wireframe: true })
  );
  corePoly.position.y = 0.55;
  wasteGroup.add(corePoly);

  const routePts = [
    new THREE.Vector3(-2.1, -0.5, 1.4),
    new THREE.Vector3(-0.9, -0.5, 0.6),
    new THREE.Vector3(0.0, -0.5, 0.9),
    new THREE.Vector3(1.1, -0.5, -0.2),
    new THREE.Vector3(2.0, -0.5, -1.3)
  ];
  const routeColors = [0x38bdf8, 0x2dd4bf, 0xfbbf24, 0xf472b6, 0xa78bfa];
  const routeLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(routePts),
    new THREE.LineBasicMaterial({ color: 0x2dd4bf })
  );
  wasteGroup.add(routeLine);

  routePts.forEach((pt, idx) => {
    const col = routeColors[idx % routeColors.length];
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(idx === 2 ? 0.17 : 0.11, 16, 16),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.65 })
    );
    node.position.copy(pt);
    wasteGroup.add(node);
  });

  // --- GROUP 3: STOCK MARKET 3D SURFACE & REGRESSION PLANE ---
  const marketGroup = new THREE.Group();
  marketGroup.visible = false;
  rootGroup.add(marketGroup);

  const surfGeo = new THREE.PlaneGeometry(4.4, 3.2, 24, 18);
  surfGeo.rotateX(-Math.PI / 2);
  const posAttr = surfGeo.attributes.position;
  const colArr = [];
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = 0.38 * x + Math.sin(x * 2.1) * 0.35 + Math.cos(z * 2.4) * 0.25;
    posAttr.setY(i, y);
    const t = Math.max(0, Math.min(1, (y + 1.1) / 2.2));
    // Gradient from electric cyan -> emerald -> solar gold
    colArr.push(0.2 + t * 0.8, 0.75 + t * 0.15, 0.95 - t * 0.7);
  }
  surfGeo.setAttribute("color", new THREE.Float32BufferAttribute(colArr, 3));
  surfGeo.computeVertexNormals();

  const surfMesh = new THREE.Mesh(
    surfGeo,
    new THREE.MeshBasicMaterial({ vertexColors: true, wireframe: true })
  );
  surfMesh.position.y = 0.35;
  marketGroup.add(surfMesh);

  const regGeo = new THREE.PlaneGeometry(4.4, 3.2);
  regGeo.rotateX(-Math.PI / 2);
  regGeo.rotateZ(0.35);
  const regMesh = new THREE.Mesh(
    regGeo,
    new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.26, side: THREE.DoubleSide })
  );
  regMesh.position.y = 0.35;
  marketGroup.add(regMesh);

  const chronoGroup = new THREE.Group();
  chronoGroup.visible = false;
  rootGroup.add(chronoGroup);
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.95;
    const isErr = i >= 3;
    const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), new THREE.MeshStandardMaterial({ color: isErr ? 0xff4d6d : 0x00e5ff, emissive: isErr ? 0xff4d6d : 0x00e5ff, emissiveIntensity: 0.65 }));
    node.position.set(x, 0.25, -0.45);
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), new THREE.MeshStandardMaterial({ color: 0x00f59b, emissive: 0x00f59b, emissiveIntensity: 0.65 }));
    fork.position.set(x, 0.85, 0.55);
    chronoGroup.add(node, fork);
  }
  chronoGroup.add(
    new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.9, 0.25, -0.45), new THREE.Vector3(1.9, 0.25, -0.45)]), new THREE.LineBasicMaterial({ color: 0x00e5ff })),
    new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-1.9, 0.25, -0.45), new THREE.Vector3(-0.95, 0.85, 0.55), new THREE.Vector3(1.9, 0.85, 0.55)]), new THREE.LineBasicMaterial({ color: 0x00f59b }))
  );
  function setMode(key) {
    const cfg = modes[key];
    safetyGroup.visible = key === "safety";
    wasteGroup.visible = key === "wastewise";
    marketGroup.visible = key === "market";
    chronoGroup.visible = key === "chronotrace";

    const badge = container.querySelector(".obs-badge");
    badge.textContent = cfg.badge;
    badge.style.color = cfg.badgeColor;

    container.querySelector(".obs-title").textContent = cfg.title;
    const stat1 = container.querySelector(".obs-stat-1");
    stat1.textContent = cfg.stat1;
    stat1.style.color = cfg.badgeColor;
    container.querySelector(".obs-stat-2").textContent = cfg.stat2;

    const cta = container.querySelector(".obs-cta");
    cta.href = cfg.link;
    cta.textContent = cfg.linkText;
    cta.style.background = cfg.ctaBg;

    container.querySelectorAll(".obs-tab").forEach((btn) => {
      const isAct = btn.dataset.mode === key;
      btn.style.background = isAct ? cfg.ctaBg : "rgba(255,255,255,0.08)";
      btn.style.color = isAct ? "#090d16" : "#e2e8f0";
      btn.style.fontWeight = isAct ? "700" : "500";
    });
  }

  container.querySelectorAll(".obs-tab").forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });

  const toggleBtn = container.querySelector(".obs-rotate-btn");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      autoRotate = !autoRotate;
      toggleBtn.textContent = autoRotate ? "Pause Spin" : "Auto Spin";
    });
  }

  const dom = renderer.domElement;
  dom.style.cursor = "grab";
  dom.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    dom.style.cursor = "grabbing";
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
    dom.style.cursor = "grab";
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    targetRotY += dx * 0.008;
    targetRotX = Math.max(-0.4, Math.min(0.85, targetRotX + dy * 0.006));
  });

  window.addEventListener("resize", () => {
    const w = canvasWrap.clientWidth || 520;
    const h = canvasWrap.clientHeight || 310;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  setMode("safety");

  let clock = 0;
  function animate() {
    requestAnimationFrame(animate);
    clock += 0.025;
    if (autoRotate && !isDragging) {
      targetRotY += 0.0045;
    }
    rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
    rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

    pulseRings.forEach((p) => {
      const s = p.baseScale + Math.sin(clock * 2.2 + p.phase) * 0.28;
      p.ring.scale.set(s, s, 1);
    });
    if (wasteGroup.visible) {
      corePoly.rotation.y += 0.016;
      corePoly.rotation.x += 0.009;
      innerRing.rotation.z -= 0.014;
    }
    renderer.render(scene, camera);
  }
  animate();
})();
