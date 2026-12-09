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
      accent: 0xb7d968
    },
    wastewise: {
      badge: "PROJECT 02 · YOLO26n + EXECUTORCH",
      title: "Cambridge Vision & Recycling Grid",
      stat1: "0.737 mAP@50 · ~15k Image Dataset",
      stat2: "On-Device Android Inference + Offline OSM Routing",
      link: "#projects",
      linkText: "Inspect Project Details ↓",
      accent: 0x5eead4
    },
    market: {
      badge: "PROJECT 03 · SUPERVISED ML",
      title: "Equity Trend & Regression Plane",
      stat1: "Historical Time-Series Feature Pipeline",
      stat2: "Linear Regression Trend Surface & Residual Fit",
      link: "#projects",
      linkText: "Inspect Project Details ↓",
      accent: 0xfbbf24
    }
  };

  let activeMode = "safety";
  let autoRotate = true;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let targetRotY = -0.35;
  let targetRotX = 0.28;

  const canvasWrap = container.querySelector(".obs-canvas");
  const width = canvasWrap.clientWidth || 520;
  const height = canvasWrap.clientHeight || 400;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 4.4, 7.6);
  camera.lookAt(0, 0.2, 0);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    canvasWrap.innerHTML = '<div style="padding:2rem;color:#e5e7eb;font-size:0.9rem;">3D WebGL preview unavailable in this browser. Use the links below to explore the live dashboards.</div>';
    return;
  }
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  canvasWrap.appendChild(renderer.domElement);

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.75);
  scene.add(ambient);
  const dirLight = new THREE.DirectionalLight(0xd9f99d, 1.1);
  dirLight.position.set(5, 8, 6);
  scene.add(dirLight);

  const rootGroup = new THREE.Group();
  rootGroup.rotation.set(targetRotX, targetRotY, 0);
  scene.add(rootGroup);

  // Base coordinate grid
  const grid = new THREE.GridHelper(6.6, 18, 0x3b4d3b, 0x233025);
  grid.position.y = -0.65;
  rootGroup.add(grid);

  // --- GROUP 1: GB & CAMBRIDGE ROAD SAFETY TERRAIN ---
  const safetyGroup = new THREE.Group();
  rootGroup.add(safetyGroup);

  // Stylized Great Britain silhouette polygon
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

  const gbGeo = new THREE.ExtrudeGeometry(gbShape, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
  gbGeo.rotateX(-Math.PI / 2);
  const gbMat = new THREE.MeshStandardMaterial({ color: 0x1d2b21, roughness: 0.5, metalness: 0.25, transparent: true, opacity: 0.92 });
  const gbMesh = new THREE.Mesh(gbGeo, gbMat);
  gbMesh.position.y = -0.55;
  safetyGroup.add(gbMesh);

  const gbWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(gbGeo),
    new THREE.LineBasicMaterial({ color: 0x9ec654, transparent: true, opacity: 0.65 })
  );
  gbWire.position.copy(gbMesh.position);
  safetyGroup.add(gbWire);

  // KSI Risk Pillars across UK corridors + Cambridge highlight
  const pillarsData = [
    { x: 0.52, z: 0.92, h: 1.45, color: 0xb7d968, cambridge: true },  // Cambridge / East Anglia
    { x: 0.18, z: 1.28, h: 1.15, color: 0x84cc16 },                    // London 30mph high volume
    { x: -0.25, z: 0.45, h: 1.95, color: 0xf97316 },                   // Midlands 60mph high KSI
    { x: -0.35, z: -0.35, h: 2.25, color: 0xef4444 },                  // Northern Rural 3.47x lethality
    { x: -0.52, z: -1.25, h: 1.85, color: 0xf97316 },                  // Scottish Highlands unlit 3.90x
    { x: -0.68, z: 1.05, h: 1.55, color: 0xeab308 }                    // South West rural A-roads
  ];

  const pulseRings = [];
  pillarsData.forEach((d) => {
    const barGeo = new THREE.CylinderGeometry(0.08, 0.11, d.h, 16);
    const barMat = new THREE.MeshStandardMaterial({ color: d.color, emissive: d.color, emissiveIntensity: 0.35 });
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.set(d.x, -0.4 + d.h / 2, d.z);
    safetyGroup.add(bar);

    const ringGeo = new THREE.RingGeometry(0.14, 0.21, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: d.color, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(d.x, -0.38, d.z);
    safetyGroup.add(ring);
    pulseRings.push({ ring, baseScale: d.cambridge ? 1.35 : 1.0, phase: Math.random() * 6.28 });
  });

  // --- GROUP 2: WASTEWISE 3D VISION & CAMBRIDGE OSM ROUTING ---
  const wasteGroup = new THREE.Group();
  wasteGroup.visible = false;
  rootGroup.add(wasteGroup);

  // 3D YOLO Detection Bounding Cube
  const boxGeo = new THREE.BoxGeometry(1.7, 1.7, 1.7);
  const boxEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(boxGeo),
    new THREE.LineBasicMaterial({ color: 0x5eead4 })
  );
  boxEdges.position.y = 0.55;
  wasteGroup.add(boxEdges);

  const corePoly = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.62, 1),
    new THREE.MeshStandardMaterial({ color: 0x14b8a6, wireframe: true })
  );
  corePoly.position.y = 0.55;
  wasteGroup.add(corePoly);

  // OpenStreetMap routing nodes around Cambridge
  const routePts = [
    new THREE.Vector3(-2.1, -0.5, 1.4),
    new THREE.Vector3(-0.9, -0.5, 0.6),
    new THREE.Vector3(0.0, -0.5, 0.9),
    new THREE.Vector3(1.1, -0.5, -0.2),
    new THREE.Vector3(2.0, -0.5, -1.3)
  ];
  const routeGeo = new THREE.BufferGeometry().setFromPoints(routePts);
  const routeLine = new THREE.Line(routeGeo, new THREE.LineBasicMaterial({ color: 0x5eead4 }));
  wasteGroup.add(routeLine);

  routePts.forEach((pt, idx) => {
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(idx === 2 ? 0.16 : 0.1, 16, 16),
      new THREE.MeshStandardMaterial({ color: idx === 2 ? 0xb7d968 : 0x5eead4, emissive: 0x14b8a6, emissiveIntensity: 0.4 })
    );
    node.position.copy(pt);
    wasteGroup.add(node);
  });

  // --- GROUP 3: STOCK MARKET 3D SURFACE & REGRESSION PLANE ---
  const marketGroup = new THREE.Group();
  marketGroup.visible = false;
  rootGroup.add(marketGroup);

  const surfGeo = new THREE.PlaneGeometry(4.4, 3.2, 22, 16);
  surfGeo.rotateX(-Math.PI / 2);
  const posAttr = surfGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = 0.38 * x + Math.sin(x * 2.1) * 0.35 + Math.cos(z * 2.4) * 0.25;
    posAttr.setY(i, y);
  }
  surfGeo.computeVertexNormals();
  const surfMesh = new THREE.Mesh(
    surfGeo,
    new THREE.MeshStandardMaterial({ color: 0x293529, wireframe: true })
  );
  surfMesh.position.y = 0.35;
  marketGroup.add(surfMesh);

  // Linear Regression Trend Plane
  const regGeo = new THREE.PlaneGeometry(4.4, 3.2);
  regGeo.rotateX(-Math.PI / 2);
  regGeo.rotateZ(0.35);
  const regMesh = new THREE.Mesh(
    regGeo,
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
  );
  regMesh.position.y = 0.35;
  marketGroup.add(regMesh);

  // --- HUD UPDATES & INTERACTION ---
  function setMode(key) {
    activeMode = key;
    const cfg = modes[key];
    safetyGroup.visible = key === "safety";
    wasteGroup.visible = key === "wastewise";
    marketGroup.visible = key === "market";

    container.querySelector(".obs-badge").textContent = cfg.badge;
    container.querySelector(".obs-title").textContent = cfg.title;
    container.querySelector(".obs-stat-1").textContent = cfg.stat1;
    container.querySelector(".obs-stat-2").textContent = cfg.stat2;
    const cta = container.querySelector(".obs-cta");
    cta.href = cfg.link;
    cta.textContent = cfg.linkText;

    container.querySelectorAll(".obs-tab").forEach((btn) => {
      const isAct = btn.dataset.mode === key;
      btn.style.background = isAct ? "#b7d968" : "rgba(255,255,255,0.08)";
      btn.style.color = isAct ? "#121912" : "#e5e7eb";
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

  // Pointer drag rotation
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
    const h = canvasWrap.clientHeight || 400;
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
      targetRotY += 0.004;
    }
    rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.08;
    rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.08;

    pulseRings.forEach((p) => {
      const s = p.baseScale + Math.sin(clock * 2 + p.phase) * 0.25;
      p.ring.scale.set(s, s, 1);
    });
    if (wasteGroup.visible) {
      corePoly.rotation.y += 0.015;
      corePoly.rotation.x += 0.008;
    }
    renderer.render(scene, camera);
  }
  animate();
})();
