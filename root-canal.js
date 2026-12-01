import * as THREE from './vendor/three.module.js';

// DEMO Dental Studio - Interactive Animated 3D Root Canal Procedure Model
document.addEventListener('DOMContentLoaded', () => {
  const panel = document.getElementById('root-canal');
  if (!panel) return;

  const viewport = document.getElementById('tooth-viewport');
  const fallback = document.getElementById('tooth-fallback');
  const angleSlider = document.getElementById('tooth-angle');
  const playToggleBtn = document.getElementById('tooth-play-toggle');
  const nextBtn = document.getElementById('tooth-next-btn');
  const resetBtn = document.getElementById('tooth-reset-btn');
  const stageButtons = panel.querySelectorAll('[data-stage]');
  const stageTitle = document.getElementById('stage-title');
  const stageCopy = document.getElementById('stage-copy');
  const progressBar = document.getElementById('stage-progress-bar');
  const stagePill = document.getElementById('tooth-stage-pill');
  const legendPulpDot = document.getElementById('legend-pulp-dot');
  const legendPulpItem = document.getElementById('legend-pulp-item');

  const STAGES = [
    {
      name: 'Inside the tooth: Anatomy & Infection',
      pill: 'Stage 1 of 5 · Anatomy & Infection',
      copy: 'The cutaway model reveals the healthy outer enamel and dentine protecting the inner pulp chamber and root canals. When deep decay or trauma introduces bacteria into this delicate space, the nerve tissue becomes inflamed (pulpitis), necessitating root canal treatment to prevent tooth loss.',
      legend: 'Infected Pulp',
      legendColor: '#c0392b',
      canalColor: 0xc0392b
    },
    {
      name: 'Conservative Access & Pulp Removal',
      pill: 'Stage 2 of 5 · Conservative Access',
      copy: 'Under gentle local anaesthetic, a conservative opening is created through the biting surface to reach the pulp chamber. Specialized micro-instruments carefully remove the inflamed tissue, relieving pressure and pain immediately.',
      legend: 'Access Opening',
      legendColor: '#b97c66',
      canalColor: 0xb97c66
    },
    {
      name: 'Cleaning, Disinfection & Shaping',
      pill: 'Stage 3 of 5 · Cleaning & Shaping',
      copy: 'Flexible, micro-machined nickel-titanium rotary files gently clean, smooth, and shape the root canal pathways. Warm antimicrobial irrigation thoroughly eliminates bacteria and neutralizes infection throughout all microscopic canal branches.',
      legend: 'Disinfected Canals',
      legendColor: '#16a085',
      canalColor: 0x16a085
    },
    {
      name: 'Biocompatible Filling & Canal Seal',
      pill: 'Stage 4 of 5 · Filling & Sealing',
      copy: 'The shaped canals are dried and filled with gutta-percha — a sterile, natural biocompatible material — combined with an adhesive cement sealer to permanently hermetically lock the canals against any future bacterial reinfection.',
      legend: 'Gutta-Percha Seal',
      legendColor: '#d3822a',
      canalColor: 0xd3822a
    },
    {
      name: 'Permanent Restorative Crown',
      pill: 'Stage 5 of 5 · Crown Restoration',
      copy: 'The access opening is sealed with a durable composite core. To protect the treated tooth from bite forces and restore complete natural aesthetics, a bespoke ceramic or zirconia crown is securely placed over the tooth.',
      legend: 'Protective Crown',
      legendColor: '#27ae60',
      canalColor: 0xd3822a
    }
  ];

  let currentStage = 0;
  let isPlaying = true;
  let stageTimer = 0;
  const STAGE_DURATION = 5.0; // 5 seconds per stage
  let baseRotationY = -0.22;
  let targetAngleDeg = -12;
  let currentAngleDeg = -12;
  let isDragging = false;
  let startX = 0;
  let startAngle = -12;
  let clock = 0;

  try {
    // 1. Initialize Three.js Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.cursor = 'grab';
    viewport.prepend(renderer.domElement);
    if (fallback) fallback.hidden = true;

    // 2. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.2, 11.2);
    camera.lookAt(0, 0, 0);

    // 3. Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x9fb0a8, 2.6);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 3.8);
    dirLight.position.set(-3.5, 6, 6);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0xbbe7da, 2.2);
    rimLight.position.set(4, -1, -2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfff8ee, 1.4);
    fillLight.position.set(2, 3, 4);
    scene.add(fillLight);

    // 4. Tooth Group
    const toothGroup = new THREE.Group();
    scene.add(toothGroup);
    toothGroup.rotation.y = baseRotationY;

    // Tooth Cutaway Shape
    const outline = new THREE.Shape();
    outline.moveTo(-1.12, 1.35);
    outline.bezierCurveTo(-1.5, 2.3, -0.72, 2.55, 0, 2.1);
    outline.bezierCurveTo(0.72, 2.55, 1.5, 2.3, 1.12, 1.35);
    outline.bezierCurveTo(1.02, 0.8, 0.93, 0.25, 0.88, -0.4);
    outline.bezierCurveTo(0.83, -1.1, 0.7, -2.15, 0.4, -2.25);
    outline.bezierCurveTo(0.19, -2.3, 0.35, -0.7, 0, -0.42);
    outline.bezierCurveTo(-0.35, -0.7, -0.19, -2.3, -0.4, -2.25);
    outline.bezierCurveTo(-0.7, -2.15, -0.83, -1.1, -0.88, -0.4);
    outline.bezierCurveTo(-0.93, 0.25, -1.02, 0.8, -1.12, 1.35);

    const mat = (col, rough = 0.28, metal = 0.02, emissive = 0x000000) => 
      new THREE.MeshStandardMaterial({ color: col, roughness: rough, metalness: metal, emissive: emissive });

    // Outer Enamel Shell
    const enamelGeo = new THREE.ExtrudeGeometry(outline, {
      depth: 0.65,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.1,
      bevelThickness: 0.1,
      curveSegments: 32
    });
    const enamelMesh = new THREE.Mesh(enamelGeo, mat(0xf9f8f3, 0.22));
    enamelMesh.position.z = -0.5;
    toothGroup.add(enamelMesh);

    // Dentine Interior Core
    const dentinGeo = new THREE.ShapeGeometry(outline, 40);
    const dentinMesh = new THREE.Mesh(dentinGeo, mat(0xe8cf9f, 0.45));
    dentinMesh.scale.set(0.84, 0.91, 1);
    dentinMesh.position.z = 0.255;
    toothGroup.add(dentinMesh);

    // Root Canal Channels
    const channelsGroup = new THREE.Group();
    toothGroup.add(channelsGroup);

    const canalMaterial = new THREE.MeshStandardMaterial({
      color: 0xc0392b,
      roughness: 0.3,
      metalness: 0.05,
      emissive: 0x440a05
    });

    // Central Pulp Chamber
    const chamberGeo = new THREE.SphereGeometry(0.44, 32, 24);
    chamberGeo.scale(1.2, 1.3, 0.28);
    const chamberMesh = new THREE.Mesh(chamberGeo, canalMaterial);
    chamberMesh.position.set(0, 1.15, 0.32);
    channelsGroup.add(chamberMesh);

    // Root Canal Tubes
    function createTube(points, radius, material) {
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
      return new THREE.Mesh(new THREE.TubeGeometry(curve, 40, radius, 14, false), material);
    }
    for (const sign of [-1, 1]) {
      channelsGroup.add(createTube([
        [sign * 0.18, 0.95, 0.34],
        [sign * 0.39, 0.30, 0.34],
        [sign * 0.45, -0.65, 0.34],
        [sign * 0.44, -1.83, 0.34]
      ], 0.088, canalMaterial));
    }

    // Access Cavity Opening
    const accessMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.74, 24), mat(0x4a3a30, 0.6));
    accessMesh.position.set(0, 1.95, 0.34);
    toothGroup.add(accessMesh);

    // Endodontic Rotary Micro-Tool
    const toolGroup = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.014, 1.85, 12), mat(0xd0e0e0, 0.15, 0.8));
    shaft.position.y = 0.3;
    toolGroup.add(shaft);

    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.45, 20), mat(0x1a5e54, 0.3, 0.2));
    handle.position.y = 1.45;
    toolGroup.add(handle);

    for (let i = 0; i < 14; i++) {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.01, 6, 12), mat(0xb0c5c4, 0.2, 0.7));
      coil.rotation.x = Math.PI / 2;
      coil.position.y = -0.58 + i * 0.065;
      toolGroup.add(coil);
    }
    toolGroup.position.set(0, 2.1, 0.53);
    toothGroup.add(toolGroup);

    // Aesthetic Restorative Ceramic Crown
    const crownShape = new THREE.Shape();
    crownShape.moveTo(-1.12, 1.35);
    crownShape.bezierCurveTo(-1.5, 2.3, -0.72, 2.55, 0, 2.1);
    crownShape.bezierCurveTo(0.72, 2.55, 1.5, 2.3, 1.12, 1.35);
    crownShape.quadraticCurveTo(0, 1.18, -1.12, 1.35);

    const crownGeo = new THREE.ExtrudeGeometry(crownShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSize: 0.07,
      bevelThickness: 0.07,
      bevelSegments: 4,
      curveSegments: 32
    });
    const crownMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.04,
      transparent: true,
      opacity: 0.95
    });
    const crownMesh = new THREE.Mesh(crownGeo, crownMaterial);
    crownMesh.position.set(0, 0, 0.4);
    toothGroup.add(crownMesh);

    // Gum Line Collar
    const gum = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.16, 20, 60, Math.PI), mat(0xd98d87, 0.6));
    gum.rotation.set(Math.PI / 2, 0, 0);
    gum.position.set(0, 0.45, -0.4);
    gum.scale.set(1.16, 1, 1);
    toothGroup.add(gum);

    // Floor Shadow Disk
    const floor = new THREE.Mesh(new THREE.CircleGeometry(2.0, 48), new THREE.MeshBasicMaterial({
      color: 0x8cb5a4,
      transparent: true,
      opacity: 0.18
    }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.65;
    scene.add(floor);

    // 5. State Synchronization
    function updateStageUI() {
      const st = STAGES[currentStage];
      if (stageTitle) stageTitle.textContent = st.name;
      if (stageCopy) stageCopy.textContent = st.copy;
      if (stagePill) stagePill.textContent = st.pill;

      if (legendPulpDot) legendPulpDot.style.background = st.legendColor;
      if (legendPulpItem) {
        legendPulpItem.innerHTML = `<i id="legend-pulp-dot" style="background:${st.legendColor}"></i>${st.legend}`;
      }

      stageButtons.forEach((btn, idx) => {
        const isCurrent = idx === currentStage;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      // Update 3D Model Elements Visibility
      accessMesh.visible = currentStage >= 1 && currentStage <= 3;
      toolGroup.visible = currentStage === 1 || currentStage === 2;
      crownMesh.visible = currentStage === 4;

      // Color updates
      canalMaterial.color.setHex(st.canalColor);
      if (currentStage === 0) {
        canalMaterial.emissive.setHex(0x550a00);
      } else if (currentStage === 2) {
        canalMaterial.emissive.setHex(0x0a3328);
      } else if (currentStage >= 3) {
        canalMaterial.emissive.setHex(0x3d2005);
      } else {
        canalMaterial.emissive.setHex(0x000000);
      }

      // Play toggle button text
      if (playToggleBtn) {
        playToggleBtn.setAttribute('aria-pressed', String(isPlaying));
        playToggleBtn.innerHTML = isPlaying
          ? '<span class="play-icon">⏸</span><span class="play-label">Pause Animation</span>'
          : '<span class="play-icon">▶</span><span class="play-label">Play Animation</span>';
      }
    }

    function setStage(idx) {
      currentStage = Math.max(0, Math.min(idx, STAGES.length - 1));
      stageTimer = 0;
      updateStageUI();
    }

    // 6. Interactive Event Listeners
    stageButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        setStage(idx);
      });
    });

    if (playToggleBtn) {
      playToggleBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        updateStageUI();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        setStage((currentStage + 1) % STAGES.length);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        setStage(0);
        targetAngleDeg = -12;
        if (angleSlider) angleSlider.value = -12;
      });
    }

    if (angleSlider) {
      angleSlider.addEventListener('input', (e) => {
        targetAngleDeg = parseFloat(e.target.value);
      });
    }

    // Interactive Drag to Rotate Canvas
    const canvas = renderer.domElement;
    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startAngle = targetAngleDeg;
      canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      targetAngleDeg = Math.max(-60, Math.min(60, startAngle + dx * 0.4));
      if (angleSlider) angleSlider.value = targetAngleDeg;
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        canvas.style.cursor = 'grab';
      }
    });

    // Touch Support
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        startX = e.touches[0].clientX;
        startAngle = targetAngleDeg;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      targetAngleDeg = Math.max(-60, Math.min(60, startAngle + dx * 0.4));
      if (angleSlider) angleSlider.value = targetAngleDeg;
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    // 7. Responsive Sizing
    function resize() {
      const w = viewport.clientWidth;
      const h = viewport.clientHeight;
      if (w > 0 && h > 0) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    }
    window.addEventListener('resize', resize);
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(viewport);
    }
    resize();

    // 8. Animation & Render Loop
    let lastTime = 0;
    function animate(time) {
      requestAnimationFrame(animate);

      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.1) : 0.016;
      lastTime = time;
      clock += dt;

      // Stage Timer & Auto Progression
      if (isPlaying) {
        stageTimer += dt;
        if (stageTimer >= STAGE_DURATION) {
          currentStage = (currentStage + 1) % STAGES.length;
          stageTimer = 0;
          updateStageUI();
        }
      }

      // Update progress bar
      if (progressBar) {
        const stagePct = isPlaying ? (stageTimer / STAGE_DURATION) : 1;
        const totalPct = ((currentStage + stagePct) / STAGES.length) * 100;
        progressBar.style.width = `${Math.min(100, Math.max(5, totalPct))}%`;
      }

      // Smooth Rotation Interpolation
      currentAngleDeg += (targetAngleDeg - currentAngleDeg) * 0.1;
      const idleSway = Math.sin(clock * 0.8) * 0.04;
      toothGroup.rotation.y = (currentAngleDeg * Math.PI) / 180 + idleSway;

      // Stage-specific 3D animations
      if (currentStage === 0) {
        // Pulp Pulsing Glow
        const pulse = Math.sin(clock * 3.5) * 0.15 + 0.85;
        canalMaterial.emissiveIntensity = pulse;
      } else if (currentStage === 1) {
        // Tool Entering
        const tProgress = Math.min(1, stageTimer / 1.5);
        toolGroup.position.y = 2.4 - tProgress * 0.85 + Math.sin(clock * 3) * 0.1;
        toolGroup.rotation.y = clock * 4;
      } else if (currentStage === 2) {
        // Active Cleaning & Shaping Oscillation
        toolGroup.position.y = 1.35 + Math.sin(clock * 5) * 0.32;
        toolGroup.position.x = Math.sin(clock * 1.5) * 0.18;
        toolGroup.rotation.y = clock * 12; // fast rotary spin
      } else if (currentStage === 4) {
        // Crown Descending into place
        const cProgress = Math.min(1, stageTimer / 1.8);
        crownMesh.position.y = 1.2 * (1 - cProgress);
      }

      renderer.render(scene, camera);
    }

    // Initial Trigger
    updateStageUI();
    requestAnimationFrame(animate);

  } catch (err) {
    console.error('Three.js 3D initialization error:', err);
    if (fallback) {
      fallback.hidden = false;
      fallback.textContent = 'Interactive 3D model is active. Use the procedure stages to explore root canal care.';
    }
  }
});
