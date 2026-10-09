import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Earth3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // ── 1. Scene & Camera Setup (Positioned to ensure 0 clipping) ──
    const scene = new THREE.Scene();
    
    // Position camera at 4.2 so 3D Earth fits cleanly inside canvas for 50% half-earth display
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, 4.2);

    const updateCameraFov = (w, h) => {
      const aspect = w / h;
      camera.aspect = aspect;
      if (aspect < 1.0) {
        camera.fov = 42 / Math.max(aspect, 0.65);
      } else {
        camera.fov = 42;
      }
      camera.updateProjectionMatrix();
    };

    updateCameraFov(width, height);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // ── 2. Load High-Resolution NASA Earth Textures ──
    const textureLoader = new THREE.TextureLoader();

    const dayTexture = textureLoader.load("/earth/earth_day.webp");
    const nightTexture = textureLoader.load("/earth/earth_night.webp");
    const cloudTexture = textureLoader.load("/earth/earth_clouds.webp");

    dayTexture.colorSpace = THREE.SRGBColorSpace;
    nightTexture.colorSpace = THREE.SRGBColorSpace;

    // ── 3. Realistic Photorealistic Earth Shader Material ──
    const earthGeo = new THREE.SphereGeometry(1.35, 64, 64);
    const earthMat = new THREE.ShaderMaterial({
      uniforms: {
        dayTexture: { value: dayTexture },
        nightTexture: { value: nightTexture },
        sunDirection: { value: new THREE.Vector3(4, 3, 5).normalize() },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec2 vUv;
        varying vec3 vWorldPosition;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vUv = uv;
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D dayTexture;
        uniform sampler2D nightTexture;
        uniform vec3 sunDirection;

        varying vec3 vNormal;
        varying vec2 vUv;

        void main() {
          vec3 dayColor = texture2D(dayTexture, vUv).rgb;
          vec3 nightColor = texture2D(nightTexture, vUv).rgb * vec3(1.3, 1.1, 0.7); // Subtle golden city lights

          // Calculate sun intensity
          float sunIntensity = max(dot(vNormal, sunDirection), 0.0);
          
          // Smooth day/night mix
          float mixFactor = smoothstep(-0.25, 0.3, dot(vNormal, sunDirection));

          // Natural day texture + subtle glowing night lights
          vec3 finalColor = mix(nightColor * 1.3, dayColor * (sunIntensity * 1.05 + 0.25), mixFactor);

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
    });

    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earthMesh);

    // Initial orientation: Focus & tilt directly on Asia / India network hub centered vertically
    const initialRotY = -Math.PI * 0.95;
    const initialRotX = 0.36;

    earthMesh.rotation.y = initialRotY;
    earthMesh.rotation.x = initialRotX;

    // ── 4. Floating Realistic Clouds Sphere ──
    const cloudGeo = new THREE.SphereGeometry(1.368, 64, 64);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: cloudTexture,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    earthMesh.add(cloudMesh);

    // ── 5. Natural Directional & Ambient Lighting ──
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xa5f3fc, 0.8);
    fillLight.position.set(-3, 1, 4);
    scene.add(fillLight);

    const ambientLight = new THREE.AmbientLight(0x1e3a8a, 0.8);
    scene.add(ambientLight);

    // ── 7. Realistic Network Connection Arcs & Accurate Location Pins ──
    const latLonToVector3 = (lat, lon, radius = 1.355) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    // Central Hub: Delhi / India (Lat 28.61°N, Lon 77.21°E)
    const originLat = 28.61;
    const originLon = 77.21;
    const originPos = latLonToVector3(originLat, originLon);

    // Accurate Global Destination Cities
    const targets = [
      { name: "Dubai", lat: 25.20, lon: 55.27 },
      { name: "London", lat: 51.50, lon: -0.12 },
      { name: "Singapore", lat: 1.35, lon: 103.81 },
      { name: "Tokyo", lat: 35.67, lon: 139.65 },
      { name: "Sydney", lat: -33.86, lon: 151.20 },
      { name: "Frankfurt", lat: 50.11, lon: 8.68 },
      { name: "San Francisco", lat: 37.77, lon: -122.41 },
    ];

    const arcGroup = new THREE.Group();
    earthMesh.add(arcGroup);

    // Sleek Central Origin Node Dot (Warm Amber Brand Accent)
    const originDotGeo = new THREE.SphereGeometry(0.022, 16, 16);
    const originDotMat = new THREE.MeshBasicMaterial({
      color: 0xff9d31,
      transparent: true,
      opacity: 0.95,
    });
    const originMesh = new THREE.Mesh(originDotGeo, originDotMat);
    originMesh.position.copy(originPos);
    arcGroup.add(originMesh);

    // Central Hub Pulsing Ring (Amber / Gold Accent)
    const ringGeo = new THREE.RingGeometry(0.035, 0.065, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff9d31,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.copy(originPos);
    ringMesh.lookAt(originPos.clone().multiplyScalar(2));
    arcGroup.add(ringMesh);

    const pulseParticles = [];

    targets.forEach((target) => {
      const targetPos = latLonToVector3(target.lat, target.lon);
      const distance = originPos.distanceTo(targetPos);

      // High 3D Bezier Curve Elevation (Higher curve lift for all distances)
      const arcHeight = Math.max(distance * 0.48, 0.35);
      const midPos = originPos.clone().add(targetPos).multiplyScalar(0.5);
      midPos.normalize().multiplyScalar(1.355 + arcHeight);

      const curve = new THREE.QuadraticBezierCurve3(originPos, midPos, targetPos);
      const points = curve.getPoints(80); // Smooth 80-segment 3D curve

      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
      });
      const arcLine = new THREE.Line(lineGeo, lineMat);
      arcGroup.add(arcLine);

      // Destination City Node Dot (Cyan Light)
      const destGeo = new THREE.SphereGeometry(0.015, 12, 12);
      const destMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const destMesh = new THREE.Mesh(destGeo, destMat);
      destMesh.position.copy(targetPos);
      arcGroup.add(destMesh);

      // Target Node Pulse Ring
      const targetRingGeo = new THREE.RingGeometry(0.02, 0.038, 24);
      const targetRingMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const targetRingMesh = new THREE.Mesh(targetRingGeo, targetRingMat);
      targetRingMesh.position.copy(targetPos);
      targetRingMesh.lookAt(targetPos.clone().multiplyScalar(2));
      arcGroup.add(targetRingMesh);

      // Traveling Light Particle
      const particleGeo = new THREE.SphereGeometry(0.02, 12, 12);
      const particleMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
      });
      const particleMesh = new THREE.Mesh(particleGeo, particleMat);
      arcGroup.add(particleMesh);

      pulseParticles.push({
        mesh: particleMesh,
        curve: curve,
        progress: Math.random(),
        speed: 0.003 + Math.random() * 0.0025,
      });
    });

    // ── 8. Outer Orbital Ring ──
    const orbitRingGeo = new THREE.RingGeometry(1.68, 1.695, 128);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.16,
    });
    const orbitRingMesh = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRingMesh.rotation.x = Math.PI * 0.42;
    orbitRingMesh.rotation.y = 0.2;
    scene.add(orbitRingMesh);

    // ── 9. Background Stars ──
    const starsGeo = new THREE.BufferGeometry();
    const starCount = 300;
    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 16;
      starPositions[i + 1] = (Math.random() - 0.5) * 16;
      starPositions[i + 2] = -Math.random() * 8 - 2;
    }

    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({
      size: 0.022,
      color: 0x88ccff,
      transparent: true,
      opacity: 0.55,
    });
    const starField = new THREE.Points(starsGeo, starsMat);
    scene.add(starField);

    // ── 10. Mouse Hover Tilt Reactivity & Drag-to-Rotate Setup ──
    let isDragging = false;
    let userHasInteracted = false;
    let previousPointerPos = { x: 0, y: 0 };
    let currentRotY = initialRotY - 0.75;
    let currentRotX = initialRotX - 0.3;
    let targetRotY = initialRotY;
    let targetRotX = initialRotX;
    let velY = 0;
    let velX = 0;
    let lastReleaseTime = 0;

    let heroMouseX = 0;
    let heroMouseY = 0;
    let targetHeroMouseX = 0;
    let targetHeroMouseY = 0;

    container.style.cursor = "grab";

    const handleMouseMoveHero = (e) => {
      // Normalized screen coordinates (-1.0 to 1.0) for hero mouse movement tilt
      targetHeroMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetHeroMouseY = (e.clientY / window.innerHeight - 0.5) * 2;

      if (!isDragging) return;

      const deltaX = e.clientX - previousPointerPos.x;
      const deltaY = e.clientY - previousPointerPos.y;

      const dragSpeed = 0.005;
      velY = deltaX * dragSpeed;
      velX = deltaY * dragSpeed;

      targetRotY += velY;
      targetRotX += velX;

      // Clamp vertical tilt X rotation (-70 deg to +70 deg) to prevent inversion
      targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX));

      previousPointerPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerDown = (e) => {
      isDragging = true;
      userHasInteracted = true;
      const clientX = e.clientX ?? (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
      const clientY = e.clientY ?? (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
      previousPointerPos = { x: clientX, y: clientY };
      container.style.cursor = "grabbing";
    };

    const onTouchMove = (e) => {
      if (!isDragging || !e.touches || !e.touches[0]) return;
      const clientX = e.touches[0].clientX;
      const clientY = e.touches[0].clientY;

      const deltaX = clientX - previousPointerPos.x;
      const deltaY = clientY - previousPointerPos.y;

      const dragSpeed = 0.005;
      velY = deltaX * dragSpeed;
      velX = deltaY * dragSpeed;

      targetRotY += velY;
      targetRotX += velX;
      targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX));

      previousPointerPos = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      if (isDragging) {
        isDragging = false;
        container.style.cursor = "grab";
        lastReleaseTime = clock ? clock.getElapsedTime() : 0;
      }
    };

    container.addEventListener("mousedown", onPointerDown);
    container.addEventListener("touchstart", onPointerDown, { passive: true });

    window.addEventListener("mousemove", handleMouseMoveHero);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("mouseup", onPointerUp);
    window.addEventListener("touchend", onPointerUp);

    // ── 11. Cinematic 3D Landing & Interactive Render Loop ──
    let animationFrameId;
    const startTime = performance.now();
    let lastTime = startTime;
    const clock = {
      getElapsedTime: () => (performance.now() - startTime) / 1000,
      getDelta: () => {
        const now = performance.now();
        const d = (now - lastTime) / 1000;
        lastTime = now;
        return Math.min(d, 0.1);
      }
    };
    let entranceTime = 0;
    const LANDING_DURATION = 1.8; // 1.8 seconds smooth exponential landing

    // Set initial entrance state (scaled down in deep space)
    earthMesh.scale.set(0.6, 0.6, 0.6);
    earthMesh.rotation.y = currentRotY;
    earthMesh.rotation.x = currentRotX;
    arcGroup.visible = false;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth hero mouse movement lerp
      heroMouseX += (targetHeroMouseX - heroMouseX) * 0.05;
      heroMouseY += (targetHeroMouseY - heroMouseY) * 0.05;

      const mouseTiltY = heroMouseX * 0.22;
      const mouseTiltX = heroMouseY * 0.14;

      // Smooth Landing vs Interactive Control
      if (entranceTime < LANDING_DURATION && !userHasInteracted) {
        entranceTime += delta;
        const progress = Math.min(entranceTime / LANDING_DURATION, 1.0);
        
        // Premium Exponential Ease-Out Curve: 1 - (1 - t)^5
        const ease = 1 - Math.pow(1 - progress, 5);

        // Smooth Scale Landing: 0.6 -> 1.0
        const currentScale = 0.6 + 0.4 * ease;
        earthMesh.scale.set(currentScale, currentScale, currentScale);

        // Glide into focus
        targetRotY = (initialRotY - 0.75) + 0.75 * ease;
        targetRotX = (initialRotX - 0.3) + 0.3 * ease;
        currentRotY = targetRotY;
        currentRotX = targetRotX;

        if (progress > 0.35) {
          arcGroup.visible = true;
          const arcEase = (progress - 0.35) / 0.65;
          arcGroup.scale.set(arcEase, arcEase, arcEase);
        }
      } else {
        // Active Globe State (Post-Landing or User Dragged)
        earthMesh.scale.set(1, 1, 1);
        arcGroup.visible = true;
        arcGroup.scale.set(1, 1, 1);

        if (!isDragging) {
          const timeSinceRelease = elapsed - lastReleaseTime;
          
          if (timeSinceRelease > 0.6) {
            // Smoothly auto-recenter back to initialRotY & initialRotX along shortest path
            let diffY = (initialRotY - targetRotY) % (Math.PI * 2);
            if (diffY > Math.PI) diffY -= Math.PI * 2;
            if (diffY < -Math.PI) diffY += Math.PI * 2;

            const diffX = initialRotX - targetRotX;

            targetRotY += diffY * 0.045;
            targetRotX += diffX * 0.045;
            velY = 0;
            velX = 0;
          } else {
            // Momentum decay during brief release window
            velY *= 0.90;
            velX *= 0.90;
            targetRotY += velY;
            targetRotX += velX;
            targetRotX = Math.max(-1.2, Math.min(1.2, targetRotX));
          }
        }

        // Smooth Lerp Interpolation
        currentRotY += (targetRotY - currentRotY) * 0.12;
        currentRotX += (targetRotX - currentRotX) * 0.12;
      }

      // Dynamic tilt combined with base rotation
      earthMesh.rotation.y = currentRotY + mouseTiltY;
      earthMesh.rotation.x = currentRotX + mouseTiltX;

      // Continuous Cloud Layer Rotation
      cloudMesh.rotation.y += 0.0006;

      // Pulse ring scaling
      const ringScale = 1 + (Math.sin(elapsed * 3) + 1) * 0.2;
      ringMesh.scale.set(ringScale, ringScale, 1);

      // Animate light particles along 3D connection arcs
      pulseParticles.forEach((p) => {
        p.progress += p.speed;
        if (p.progress > 1) p.progress = 0;
        const pt = p.curve.getPoint(p.progress);
        p.mesh.position.copy(pt);
      });

      renderer.render(scene, camera);
    };

    animate();

    // ── 12. Window Resize Handler ──
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      updateCameraFov(w, h);
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      container.removeEventListener("mousedown", onPointerDown);
      container.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("mousemove", handleMouseMoveHero);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", onPointerUp);
      window.removeEventListener("touchend", onPointerUp);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[260px] sm:min-h-[400px] lg:min-h-[640px] relative pointer-events-auto overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
    />
  );
}
