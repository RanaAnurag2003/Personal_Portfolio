import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ParticleMarkSection() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    let animationFrameId;
    let isCancelled = false;

    const initParticles = () => {
      if (isCancelled || !canvasRef.current || !containerRef.current) return;

      const winW = containerRef.current.clientWidth || window.innerWidth;
      const winH = containerRef.current.clientHeight || 420;

      const textToRender = "Prince Kumar Patel";
      const W = winW < 640 ? 900 : 1600;
      const H = winW < 640 ? 240 : 360;

      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = W;
      sampleCanvas.height = H;
      const ctx = sampleCanvas.getContext("2d");

      ctx.fillStyle = "#ffffff";
      if ("letterSpacing" in ctx) {
        ctx.letterSpacing = winW < 640 ? "20px" : "40px";
      }
      ctx.font = winW < 640 
        ? "800 72px Montserrat, 'Inter Tight', sans-serif" 
        : "800 110px Montserrat, 'Inter Tight', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(textToRender, W / 2, H / 2);

      const imgData = ctx.getImageData(0, 0, W, H).data;

      const pts = [];
      const step = 2;
      const density = winW < 640 ? 0.55 : 0.45;
      let minX = W, maxX = 0, minY = H, maxY = 0;

      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (imgData[(y * W + x) * 4 + 3] > 120 && Math.random() < density) {
            pts.push([x, y]);
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      const N = pts.length;
      const aspect = winW / winH;
      const fovRad = (35 * Math.PI) / 360;
      const cameraZ = 6.4;
      const vhInitial = 2 * Math.tan(fovRad) * cameraZ;
      const vwInitial = vhInitial * aspect;

      // Fit text bounding box to ~85% of visible viewport width & ~70% of visible viewport height
      const textW = Math.max(1, maxX - minX);
      const textH = Math.max(1, maxY - minY);
      const textCenterX = (minX + maxX) / 2;
      const textCenterY = (minY + maxY) / 2;

      const targetWidth = vwInitial * 0.85;
      const targetHeight = vhInitial * 0.70;

      const scaleX = targetWidth / textW;
      const scaleY = targetHeight / textH;
      const scale = Math.min(scaleX, scaleY);

      const target = new Float32Array(N * 3);
      const rnd = new Float32Array(N * 3);
      const seed = new Float32Array(N);

      for (let i = 0; i < N; i++) {
        target[i * 3] = (pts[i][0] - textCenterX) * scale + (Math.random() - 0.5) * 0.012;
        target[i * 3 + 1] = -(pts[i][1] - textCenterY) * scale + (Math.random() - 0.5) * 0.012;
        target[i * 3 + 2] = (Math.random() - 0.5) * 0.18;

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
        uP: { value: 0.0 },
        uT: { value: 0 },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uScatter: { value: 1.5 },
        uPix: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uFade: { value: 0.0 },
        uPtScale: { value: 1.0 },
      };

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
            gl_PointSize = (2.0 + aSeed * 2.2) * uPix * (5.5 / -mv.z) * uPtScale;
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
            gl_FragColor = vec4(vC, a * vA * .9);
          }
        `,
      });

      const points = new THREE.Points(geo, mat);

      // Ambient background dust particles (prototype style)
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

      const camera = new THREE.PerspectiveCamera(35, aspect, 0.1, 50);
      camera.position.z = 6.4;

      const renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.compile(scene, camera);

      const handleResize = () => {
        if (!containerRef.current) return;
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      handleResize();
      window.addEventListener("resize", handleResize);

      // Scroll-triggered assemble and scatter animation
      let targetP = 0;
      let targetFade = 0;
      let targetScatter = 1.5;
      let currentP = 0;
      let currentFade = 0;
      let currentScatter = 1.5;

      const handleScroll = () => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const windowH = window.innerHeight;

        const containerCenter = rect.top + rect.height / 2;
        const entryStart = windowH + rect.height * 0.35;
        const entryEnd = windowH * 0.6;
        const exitStart = windowH * 0.4;
        const exitEnd = -rect.height * 0.35;

        if (containerCenter > entryEnd) {
          const t = Math.max(0, Math.min(1, (entryStart - containerCenter) / (entryStart - entryEnd)));
          targetP = t;
          targetFade = t;
          targetScatter = (1 - t) * 1.5;
        } else if (containerCenter >= exitStart) {
          targetP = 1.0;
          targetFade = 1.0;
          targetScatter = 0.0;
        } else {
          const t = Math.max(0, Math.min(1, (containerCenter - exitEnd) / (exitStart - exitEnd)));
          targetP = t;
          targetFade = t;
          targetScatter = (1 - t) * 1.5;
        }
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll();

      const handlePointerMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
        if (clientX === undefined || clientY === undefined) return;

        const relX = clientX - rect.left;
        const relY = clientY - rect.top;

        const nx = (relX / rect.width) * 2 - 1;
        const ny = -((relY / rect.height) * 2 - 1);
        const vh = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        const vw = vh * camera.aspect;
        uniforms.uMouse.value.set((nx * vw) / 2, (ny * vh) / 2);
      };

      const handlePointerLeave = () => {
        uniforms.uMouse.value.set(9, 9);
      };

      const contEl = containerRef.current;
      contEl.addEventListener("mousemove", handlePointerMove);
      contEl.addEventListener("mouseleave", handlePointerLeave);
      contEl.addEventListener("touchmove", handlePointerMove, { passive: true });
      contEl.addEventListener("touchend", handlePointerLeave);

      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        uniforms.uT.value = t;

        // Smooth 60fps lerp for scroll loading & disappearing transition
        currentP += (targetP - currentP) * 0.07;
        currentFade += (targetFade - currentFade) * 0.07;
        currentScatter += (targetScatter - currentScatter) * 0.07;

        uniforms.uP.value = currentP;
        uniforms.uFade.value = currentFade;
        uniforms.uScatter.value = currentScatter;

        // Slow rotation of particles
        points.rotation.y = Math.sin(t * 0.15) * 0.08;
        dust.rotation.y = t * 0.02;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        isCancelled = true;
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("scroll", handleScroll);
        if (contEl) {
          contEl.removeEventListener("mousemove", handlePointerMove);
          contEl.removeEventListener("mouseleave", handlePointerLeave);
          contEl.removeEventListener("touchmove", handlePointerMove);
          contEl.removeEventListener("touchend", handlePointerLeave);
        }
        cancelAnimationFrame(animationFrameId);
        renderer.dispose();
      };
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!isCancelled) initParticles();
      });
    } else {
      initParticles();
    }

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <section className="relative bg-[#05070f] text-white py-12 sm:py-16 overflow-hidden border-t border-b border-white/10">
      
      {/* Background Decorative Radial Glow (matching prototype ag-hero bg) */}
      <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(255,157,49,0.15),transparent_70%)] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* Full-width borderless particle stage (exactly like prototype heroStage) */}
        <div 
          ref={containerRef}
          className="w-full h-[320px] sm:h-[400px] lg:h-[460px] relative overflow-hidden flex items-center justify-center cursor-crosshair"
        >
          <canvas ref={canvasRef} className="w-full h-full block relative z-10" />

          {/* Prototype Stage Label */}
          <div className="absolute left-4 sm:left-6 bottom-4 z-20 hidden sm:grid gap-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            <span>Move the cursor</span>
            <b className="text-zinc-200 font-medium">Prince Kumar Patel • 3D Particles</b>
          </div>
        </div>

      </div>
    </section>
  );
}
