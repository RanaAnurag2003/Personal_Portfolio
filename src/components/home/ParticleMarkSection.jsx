import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";

export default function ParticleMarkSection() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [particleCountText, setParticleCountText] = useState("6,778 particles • Prince Kumar Patel");

  useEffect(() => {
    let animationFrameId;
    let isCancelled = false;

    const stage = containerRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas || !window.THREE) return;

    const initParticles = () => {
      if (isCancelled || !containerRef.current || !canvasRef.current) return;

      const winW = containerRef.current.clientWidth || window.innerWidth;
      const winH = containerRef.current.clientHeight || 400;

      const textToRender = "Prince Kumar Patel";
      const W = winW < 640 ? 1000 : 1600;
      const H = winW < 640 ? 250 : 360;

      const c2 = document.createElement("canvas");
      c2.width = W;
      c2.height = H;
      const ctx = c2.getContext("2d");

      ctx.fillStyle = "#ffffff";
      if ("letterSpacing" in ctx) {
        ctx.letterSpacing = winW < 640 ? "16px" : "32px";
      }
      ctx.font = winW < 640 
        ? "bold 800 76px Montserrat, 'Inter Tight', sans-serif" 
        : "bold 800 110px Montserrat, 'Inter Tight', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(textToRender, W / 2, H / 2);

      const data = ctx.getImageData(0, 0, W, H).data;
      const pts = [];
      const step = 3;
      let minX = W, maxX = 0, minY = H, maxY = 0;

      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (data[(y * W + x) * 4 + 3] > 120 && Math.random() < 0.58) {
            pts.push([
              x + (Math.random() - 0.5) * 0.8,
              y + (Math.random() - 0.5) * 0.8
            ]);
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      const N = pts.length;
      setParticleCountText(`${N.toLocaleString("en-IN")} particles • Prince Kumar Patel`);

      const aspect = winW / winH;
      const fovRad = (35 * Math.PI) / 360;
      const cameraZ = 6.4;
      const vhInitial = 2 * Math.tan(fovRad) * cameraZ;
      const vwInitial = vhInitial * aspect;

      const textW = Math.max(1, maxX - minX);
      const textH = Math.max(1, maxY - minY);
      const textCenterX = (minX + maxX) / 2;
      const textCenterY = (minY + maxY) / 2;

      const targetWidth = vwInitial * 0.84;
      const targetHeight = vhInitial * 0.68;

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
        uP: { value: 1 },
        uT: { value: 0 },
        uMouse: { value: new THREE.Vector2(9, 9) },
        uScatter: { value: 0 },
        uPix: { value: Math.min(window.devicePixelRatio || 1, 2) },
      };

      const mat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          attribute vec3 aRandom;
          attribute float aSeed;
          uniform float uP, uT, uScatter, uPix;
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
            gl_PointSize = (2.2 + aSeed * 2.4) * uPix * (5.5 / -mv.z);
            gl_Position = projectionMatrix * mv;
            vA = (.35 + .65 * d) * (1. - uScatter * .6);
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

      // Ambient dust particles
      const dn = 500;
      const dpos = new Float32Array(dn * 3);
      for (let j = 0; j < dn; j++) {
        dpos[j * 3] = (Math.random() - 0.5) * 12;
        dpos[j * 3 + 1] = (Math.random() - 0.5) * 8;
        dpos[j * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
      }
      const dgeo = new THREE.BufferGeometry();
      dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
      const dust = new THREE.Points(
        dgeo,
        new THREE.PointsMaterial({ color: 0xffb078, size: 0.018, transparent: true, opacity: 0.45, depthWrite: false })
      );

      const scene = new THREE.Scene();
      scene.add(points);
      scene.add(dust);

      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6.4;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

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

      let mx = 0, my = 0, tmx = 0, tmy = 0;

      const handlePointerMove = (e) => {
        if (!containerRef.current) return;
        const r = containerRef.current.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
        const vh = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
        const vw = vh * camera.aspect;
        uniforms.uMouse.value.set((nx * vw) / 2, (ny * vh) / 2);
        tmx = nx;
        tmy = ny;
      };

      const handlePointerLeave = () => {
        uniforms.uMouse.value.set(9, 9);
        tmx = 0;
        tmy = 0;
      };

      stage.addEventListener("pointermove", handlePointerMove);
      stage.addEventListener("pointerleave", handlePointerLeave);

      let animatedIn = false;
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !animatedIn) {
          animatedIn = true;
          if (window.gsap) {
            gsap.to(uniforms.uP, {
              value: 1,
              duration: 2.0,
              ease: "power3.inOut",
            });
          } else {
            uniforms.uP.value = 1;
          }
        }
      }, { threshold: 0.05 });
      observer.observe(stage);

      // Fallback: Ensure particles are visible after 500ms
      setTimeout(() => {
        if (uniforms.uP.value === 0) {
          uniforms.uP.value = 1;
        }
      }, 500);

      let visible = true;
      const visibilityObserver = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      });
      visibilityObserver.observe(stage);

      const clock = new THREE.Clock();

      const loop = () => {
        animationFrameId = requestAnimationFrame(loop);
        if (!visible) return;

        const t = clock.getElapsedTime();
        uniforms.uT.value = t;

        mx += (tmx - mx) * 0.05;
        my += (tmy - my) * 0.05;

        points.rotation.y = mx * 0.35 + Math.sin(t * 0.3) * 0.08;
        points.rotation.x = -my * 0.2;
        dust.rotation.y = t * 0.02;

        renderer.render(scene, camera);
      };

      loop();

      return () => {
        isCancelled = true;
        window.removeEventListener("resize", handleResize);
        stage.removeEventListener("pointermove", handlePointerMove);
        stage.removeEventListener("pointerleave", handlePointerLeave);
        observer.disconnect();
        visibilityObserver.disconnect();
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
          className="w-full aspect-[1/0.85] sm:aspect-[16/10] max-h-[500px] min-h-[380px] relative overflow-hidden flex items-center justify-center cursor-crosshair"
        >
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-10" />

          {/* Prototype Stage Label */}
          <div className="absolute left-4 sm:left-6 bottom-4 z-20 hidden sm:grid gap-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500 pointer-events-none">
            <span>Move the cursor</span>
            <b className="text-zinc-200 font-medium">{particleCountText}</b>
          </div>
        </div>

      </div>
    </section>
  );
}
