import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/** Exact power3.inOut cubic easing function matching GSAP power3.inOut from prototype */
function power3InOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function SiteLoader({ onComplete }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const bgRef = useRef(null);
  const [phase, setPhase] = useState("assembling"); // "assembling" | "done"

  useEffect(() => {
    let animationFrameId;
    let isCancelled = false;
    let cleanupFn = null;

    document.body.setAttribute("data-loader-active", "true");
    document.body.removeAttribute("data-loader-merging");

    const img = new Image();
    img.src = "/mark-white.png";

    img.onload = () => {
      if (isCancelled || !canvasRef.current) return;

      const W = 150;
      const H = Math.round((img.height * W) / img.width);

      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = W;
      sampleCanvas.height = H;
      const ctx = sampleCanvas.getContext("2d");
      ctx.drawImage(img, 0, 0, W, H);
      const imgData = ctx.getImageData(0, 0, W, H).data;

      const pts = [];
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          if (imgData[(y * W + x) * 4 + 3] > 140 && Math.random() < 0.42) {
            pts.push([x, y]);
          }
        }
      }

      const N = pts.length;

      // Mobile Responsive Scaling: Keep 1.0x scale on desktop (w >= 1024), scale down on mobile so mark fits within 72% of viewport width
      const winW = window.innerWidth;
      const winH = window.innerHeight;
      const aspect = winW / winH;
      const fovRad = (35 * Math.PI) / 360;
      const cameraZ = 6.4;
      const vhInitial = 2 * Math.tan(fovRad) * cameraZ;
      const vwInitial = vhInitial * aspect;

      const markNativeWidth = 3.3 * (W / H);
      const maxAllowedMobileWidth = vwInitial * 0.72;
      const mobileScale = winW < 640 
        ? Math.min(1.0, maxAllowedMobileWidth / markNativeWidth) 
        : (winW < 1024 ? Math.min(1.0, (vwInitial * 0.78) / markNativeWidth) : 1.0);

      const scale = (3.3 * mobileScale) / H;

      const target = new Float32Array(N * 3);
      const rnd = new Float32Array(N * 3);
      const seed = new Float32Array(N);

      for (let i = 0; i < N; i++) {
        target[i * 3] = (pts[i][0] - W / 2) * scale + (Math.random() - 0.5) * 0.02;
        target[i * 3 + 1] = -(pts[i][1] - H / 2) * scale + (Math.random() - 0.5) * 0.02;
        target[i * 3 + 2] = (Math.random() - 0.5) * 0.25;

        const r = 2.5 + Math.random() * 3.5;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);

        rnd[i * 3] = r * Math.sin(ph) * Math.cos(th);
        rnd[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
        rnd[i * 3 + 2] = r * Math.cos(ph) - 1.5;

        seed[i] = Math.random();
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(target, 3));
      geo.setAttribute("aRandom", new THREE.BufferAttribute(rnd, 3));
      geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));

      const uniforms = {
        uP: { value: 0 },
        uT: { value: 0 },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uScatter: { value: 0 },
        uPix: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uFade: { value: 1.0 },
        uPtScale: { value: 1.0 },
      };

      // ShaderMaterial implementation matching prototype
      const mat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          attribute vec3 aRandom;
          attribute float aSeed;
          uniform float uP, uT, uScatter, uPix, uFade, uPtScale;
          uniform vec2 uMouse;
          varying float vA;
          varying vec3 vC;

          void main() {
            float d = clamp((uP - aSeed * .35) / .65, 0., 1.);
            d = d * d * (3. - 2. * d);
            vec3 p = mix(aRandom, position, d);
            p.x += sin(uT * .9 + aSeed * 40.) * .012;
            p.y += cos(uT * .7 + aSeed * 30.) * .012;
            vec2 dm = p.xy - uMouse;
            float dist = length(dm);
            p.xy += normalize(dm + 1e-4) * (1. - smoothstep(0., .85, dist)) * .38;
            p += normalize(aRandom) * uScatter * (1.5 + aSeed * 2.5);
            vec4 mv = modelViewMatrix * vec4(p, 1.);
            gl_PointSize = (2.2 + aSeed * 2.6) * uPix * (5.5 / -mv.z) * uPtScale;
            gl_Position = projectionMatrix * mv;
            vA = (.35 + .65 * d) * (1. - uScatter * .6) * uFade;
            float g = clamp(position.y * .22 + .55, 0., 1.);
            vC = mix(vec3(1., .47, .29), vec3(1., .82, .55), g);
            vC = mix(vC, vec3(1.), step(.86, aSeed) * .7);
          }
        `,
        fragmentShader: `
          varying float vA;
          varying vec3 vC;

          void main() {
            vec2 c = gl_PointCoord - .5;
            float r = length(c);
            if (r > .5) discard;
            float a = smoothstep(.5, .0, r);
            gl_FragColor = vec4(vC, a * vA * .95);
          }
        `,
      });

      const points = new THREE.Points(geo, mat);

      // Ambient background dust particles
      const dn = 500;
      const dpos = new Float32Array(dn * 3);
      for (let j = 0; j < dn; j++) {
        dpos[j * 3] = (Math.random() - 0.5) * 12;
        dpos[j * 3 + 1] = (Math.random() - 0.5) * 8;
        dpos[j * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
      }
      const dgeo = new THREE.BufferGeometry();
      dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
      const dustMat = new THREE.PointsMaterial({
        color: 0xffb078,
        size: 0.018,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });
      const dust = new THREE.Points(dgeo, dustMat);

      const scene = new THREE.Scene();
      scene.add(points);
      scene.add(dust);

      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.4;

      const renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      // Warm up WebGL shader compilation upfront to prevent initial frame stutter
      renderer.compile(scene, camera);

      const size = () => {
        if (!containerRef.current) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      size();
      window.addEventListener("resize", size);

      // Pointer interactive disperser (supports both mouse and touch)
      const handlePointerMove = (e) => {
        const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
        if (clientX === undefined || clientY === undefined) return;

        const nx = (clientX / window.innerWidth) * 2 - 1;
        const ny = -((clientY / window.innerHeight) * 2 - 1);
        const vh = 2 * Math.tan(((camera.fov * Math.PI) / 360)) * camera.position.z;
        const vw = vh * camera.aspect;
        uniforms.uMouse.value.set((nx * vw) / 2, (ny * vh) / 2);
      };

      const handlePointerLeave = () => {
        uniforms.uMouse.value.set(9, 9);
      };

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerleave", handlePointerLeave);
      window.addEventListener("touchmove", handlePointerMove, { passive: true });
      window.addEventListener("touchend", handlePointerLeave);

      // Calibrated Target 3D World Transform for Navbar Logo Icon
      let cachedTargetTransform = null;
      let cachedLogoRectHeight = 0;

      const getTargetWorldTransform = () => {
        const logoEl = document.querySelector('[data-logo="true"]');
        if (logoEl) {
          const rect = logoEl.getBoundingClientRect();
          if (cachedTargetTransform && rect.height === cachedLogoRectHeight && rect.top > 0) {
            return cachedTargetTransform;
          }

          const iconX = rect.left + rect.height * 0.38;
          const iconY = rect.top + rect.height * 0.49;

          const vh = 2 * Math.tan(((camera.fov * Math.PI) / 360)) * camera.position.z;
          const vw = vh * camera.aspect;

          const ndcX = (iconX / window.innerWidth) * 2 - 1;
          const ndcY = -(iconY / window.innerHeight) * 2 + 1;

          const targetWorldX = ndcX * (vw / 2);
          const targetWorldY = ndcY * (vh / 2);

          const markScreenHeightAtScale1 = ((3.3 * mobileScale) / vh) * window.innerHeight;
          const targetScale = (rect.height * 0.82) / markScreenHeightAtScale1;

          cachedLogoRectHeight = rect.height;
          cachedTargetTransform = { x: targetWorldX, y: targetWorldY, scale: Math.max(targetScale, 0.02) };
          return cachedTargetTransform;
        }

        return { x: -1.8, y: 1.35, scale: 0.044 };
      };

      const startTime = performance.now();
      const ASSEMBLY_DURATION = 2600; // 2.6s assembly
      const HOLD_DURATION = 200;       // 0.2s hold
      const GLIDE_DURATION = 1050;     // 1.05s flight & merge

      const animate = (now) => {
        if (isCancelled) return;
        animationFrameId = requestAnimationFrame(animate);

        const elapsed = (now - startTime) / 1000;
        uniforms.uT.value = elapsed;

        const timeSinceStart = now - startTime;

        if (timeSinceStart < ASSEMBLY_DURATION) {
          // Phase 1: Assembly with GSAP power3.inOut
          const p = Math.min(timeSinceStart / ASSEMBLY_DURATION, 1.0);
          const easeP = power3InOut(p);
          uniforms.uP.value = easeP;
          points.position.set(0, 0, 0);
          points.scale.set(1, 1, 1);
          uniforms.uFade.value = 1.0;
          uniforms.uPtScale.value = 1.0;
        } else if (timeSinceStart < ASSEMBLY_DURATION + HOLD_DURATION) {
          // Phase 1.5: Hold in center
          uniforms.uP.value = 1.0;
          points.position.set(0, 0, 0);
          points.scale.set(1, 1, 1);
          uniforms.uFade.value = 1.0;
          uniforms.uPtScale.value = 1.0;
        } else {
          // Phase 2: Glide Flight & Merge into Navbar Logo Icon
          uniforms.uP.value = 1.0;
          const glideTime = timeSinceStart - (ASSEMBLY_DURATION + HOLD_DURATION);
          const glideProgress = Math.min(glideTime / GLIDE_DURATION, 1.0);

          const easeGlide = power3InOut(glideProgress);
          const { x: tx, y: ty, scale: ts } = getTargetWorldTransform();

          points.position.x = tx * easeGlide;
          points.position.y = ty * easeGlide;

          const currentScale = 1.0 + (ts - 1.0) * easeGlide;
          points.scale.set(currentScale, currentScale, currentScale);

          uniforms.uPtScale.value = 1.0 - 0.28 * easeGlide;

          // Fade out dark background overlay directly via DOM ref without triggering 60 React re-renders
          const bgFadeProgress = Math.min(glideProgress / 0.40, 1.0);
          if (bgRef.current) {
            bgRef.current.style.opacity = (1.0 - bgFadeProgress).toString();
          }
          dustMat.opacity = 0.45 * (1.0 - bgFadeProgress);

          // Reveal navbar logo as golden particles land on it
          if (glideProgress >= 0.75 && !document.body.hasAttribute("data-loader-merging")) {
            document.body.setAttribute("data-loader-merging", "true");
          }

          // Dissolve golden particles into black logo silhouette during final 20% of flight
          if (glideProgress > 0.80) {
            const endFade = 1.0 - (glideProgress - 0.80) / 0.20;
            uniforms.uFade.value = Math.max(endFade, 0.0);
          } else {
            uniforms.uFade.value = 1.0;
          }
        }

        renderer.render(scene, camera);
      };

      animationFrameId = requestAnimationFrame(animate);

      const timerComplete = setTimeout(() => {
        if (isCancelled) return;
        setPhase("done");
        document.body.removeAttribute("data-loader-active");
        document.body.removeAttribute("data-loader-merging");
        if (onComplete) onComplete();
      }, ASSEMBLY_DURATION + HOLD_DURATION + GLIDE_DURATION);

      cleanupFn = () => {
        clearTimeout(timerComplete);
        document.body.removeAttribute("data-loader-active");
        document.body.removeAttribute("data-loader-merging");
        window.removeEventListener("resize", size);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
        window.removeEventListener("touchmove", handlePointerMove);
        window.removeEventListener("touchend", handlePointerLeave);
        cancelAnimationFrame(animationFrameId);
        renderer.dispose();
      };
    };

    return () => {
      isCancelled = true;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] pointer-events-none transition-opacity duration-300 overflow-hidden"
      style={{ opacity: phase === "done" ? 0 : 1 }}
    >
      {/* Prototype Background Radial Gradient & Night Backdrop */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-[#05070f] pointer-events-none transition-opacity duration-100 ease-linear"
        style={{
          opacity: 1,
          backgroundImage:
            "radial-gradient(50% 60% at 78% 40%, rgba(255, 157, 49, 0.12), transparent 70%), linear-gradient(90deg, #05070f 20%, rgba(5, 7, 15, 0.55) 55%, rgba(5, 7, 15, 0.2))",
        }}
      />

      {/* Full-Screen WebGL Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-10" />
    </div>
  );
}
