import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

export default function ParticleMarkSection() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    let animationFrameId;
    let isCancelled = false;

    const stage = containerRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const build = (im) => {
      if (isCancelled || !containerRef.current || !canvasRef.current) return;

      const winW = containerRef.current.clientWidth || window.innerWidth;
      const winH = containerRef.current.clientHeight || 400;
      const isMobile = winW < 640;

      const W = isMobile ? 1400 : 2200;
      const H = isMobile ? 380 : 480;

      const c2 = document.createElement("canvas");
      c2.width = W;
      c2.height = H;
      const ctx = c2.getContext("2d");

      // Sampling canvas dimensions
      const markH = isMobile ? 210 : 290;
      const markW = Math.round((im.width * markH) / im.height);

      // Taller 132px font design for "rince Kumar Patel"
      const fontSize = isMobile ? 86 : 132;
      ctx.fillStyle = "#ffffff";
      if ("letterSpacing" in ctx) {
        ctx.letterSpacing = isMobile ? "2px" : "4px";
      }
      ctx.font = `900 ${fontSize}px Montserrat, 'Inter Tight', sans-serif`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";

      const textToRender = "rince Kumar Patel";
      const textMetrics = ctx.measureText(textToRender);
      const textW = textMetrics.width;

      const gap = isMobile ? -8 : -6;
      const totalW = markW + gap + textW;
      const startX = (W - totalW) / 2;
      const markY = (H - markH) / 2;
      const textY = H / 2 + (isMobile ? 8 : 12);

      // 1. Draw Logo Mark ("P")
      ctx.drawImage(im, startX, markY, markW, markH);

      // 2. Draw Text ("rince Kumar Patel")
      ctx.fillText(textToRender, startX + markW + gap, textY);

      const data = ctx.getImageData(0, 0, W, H).data;
      const pts = [];
      const step = 1; // High sampling resolution for ultra-sharp clarity
      let minX = W, maxX = 0, minY = H, maxY = 0;

      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          const alpha = data[(y * W + x) * 4 + 3];
          if (alpha > 75 && Math.random() < 0.65) {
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

      const shapeW = Math.max(1, maxX - minX);
      const shapeH = Math.max(1, maxY - minY);
      const centerX = (minX + maxX) / 2;
      const centerY = (minY + maxY) / 2;

      // Fit composition to 90% of viewport width with 45% increased vertical letter height
      const maxAllowedScaleW = (vwInitial * 0.90) / shapeW;
      const maxAllowedScaleH = (vhInitial * 0.88) / shapeH;
      const scale = Math.min(maxAllowedScaleW, maxAllowedScaleH);

      // Dedicated vertical height multiplier to make letters substantially taller
      const verticalStretch = 1.45;
      const scaleY = scale * verticalStretch;

      const target = new Float32Array(N * 3);
      const rnd = new Float32Array(N * 3);
      const seed = new Float32Array(N);

      for (let i = 0; i < N; i++) {
        target[i * 3] = (pts[i][0] - centerX) * scale;
        target[i * 3 + 1] = -(pts[i][1] - centerY) * scaleY;
        target[i * 3 + 2] = (Math.random() - 0.5) * 0.05;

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
        uFade: { value: 0 },
        uScatter: { value: 1.5 },
        uT: { value: 0 },
        uMouse: { value: new THREE.Vector2(9, 9) },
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
          uniform float uP, uFade, uScatter, uPix, uT;
          uniform vec2 uMouse;
          varying float vA;
          varying vec3 vC;

          void main() {
            float d = clamp((uP - aSeed * .35) / .65, 0., 1.);
            d = d * d * (3. - 2. * d);
            vec3 p = mix(aRandom, position, d);
            p.x += sin(uT * .9 + aSeed * 40.) * .005;
            p.y += cos(uT * .7 + aSeed * 30.) * .005;
            vec2 dm = p.xy - uMouse;
            float dist = length(dm);
            p.xy += normalize(dm + 1e-4) * (1. - smoothstep(0., .85, dist)) * .35;
            p += normalize(aRandom) * uScatter * (1.5 + aSeed * 2.5);
            vec4 mv = modelViewMatrix * vec4(p, 1.);
            gl_PointSize = (2.6 + aSeed * 2.4) * uPix * (5.5 / -mv.z);
            gl_Position = projectionMatrix * mv;
            vA = (.45 + .55 * d) * uFade * (1. - clamp(uScatter * .6, 0., .9));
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
            float a = smoothstep(.5, .08, r);
            gl_FragColor = vec4(vC, a * vA * .98);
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

        currentP += (targetP - currentP) * 0.08;
        currentFade += (targetFade - currentFade) * 0.08;
        currentScatter += (targetScatter - currentScatter) * 0.08;

        uniforms.uP.value = currentP;
        uniforms.uFade.value = currentFade;
        uniforms.uScatter.value = currentScatter;

        mx += (tmx - mx) * 0.05;
        my += (tmy - my) * 0.05;

        // Smooth controlled rotation range preventing clipping on mouse hover
        points.rotation.y = mx * 0.14 + Math.sin(t * 0.3) * 0.04;
        points.rotation.x = -my * 0.09;
        dust.rotation.y = t * 0.02;

        renderer.render(scene, camera);
      };

      loop();

      return () => {
        isCancelled = true;
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("scroll", handleScroll);
        stage.removeEventListener("pointermove", handlePointerMove);
        stage.removeEventListener("pointerleave", handlePointerLeave);
        visibilityObserver.disconnect();
        cancelAnimationFrame(animationFrameId);
        renderer.dispose();
      };
    };

    const startBuild = (img) => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!isCancelled) build(img);
        });
      } else {
        if (!isCancelled) build(img);
      }
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => startBuild(img);
    img.onerror = () => {
      console.error("Failed to load /mark-white.png");
    };
    img.src = "/mark-white.png";

    if (img.complete && img.naturalWidth !== 0) {
      startBuild(img);
    }

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <section className="relative w-full bg-gradient-to-b from-[#030712] via-[#090e1d] to-[#09090b] text-white py-0 overflow-hidden">
      
      {/* Seamless Top Gradient Blend from Hero Section */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#030712] to-transparent pointer-events-none z-15" />

      {/* Seamless Bottom Gradient Blend into About Section */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-[#09090b] pointer-events-none z-15" />
      
      {/* Primary Warm Amber Glow Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_65%_at_50%_50%,rgba(255,157,49,0.18),transparent_75%)] pointer-events-none" />

      {/* Secondary Soft Indigo Accent Ambient Light */}
      <div className="absolute inset-0 bg-[radial-gradient(45%_55%_at_25%_35%,rgba(99,102,241,0.10),transparent_70%)] pointer-events-none" />

      {/* Lightweight Blueprint Dot Matrix Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="w-full relative z-10 flex flex-col items-center">
        
        {/* Full 100% viewport width particle stage */}
        <div 
          ref={containerRef}
          className="w-full h-[460px] sm:h-[560px] lg:h-[640px] relative overflow-hidden flex items-center justify-center cursor-crosshair"
        >
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-10" />
        </div>

      </div>
    </section>
  );
}
