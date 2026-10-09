import React from "react";
import { motion, useInView, animate } from "motion/react";

// ── Content sourced from the "Numbers we can back up with a client name" section ──
const REAL_STATS = [
  {
    value: "1,800+",
    label: "Projects delivered",
    sub: "Since 2014 across 30+ countries",
  },
  {
    value: "320+",
    label: "Engineers on team",
    sub: "Full-time, in-house — no marketplaces",
  },
  {
    value: "92%",
    label: "Client retention",
    sub: "Renew, refer or expand within 12 months",
  },
  {
    value: "47min",
    label: "Average first reply",
    sub: "During your working hours, in your language",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

/* Parses numeric strings like "1,800+", "92%", "47min" into animatable components */
function parseStatValue(str) {
  if (typeof str !== "string") return null;
  const match = str.match(/^([^0-9]*)([\d,]+)(.*)$/);
  if (!match) return null;
  const prefix = match[1] || "";
  const rawNum = parseInt(match[2].replace(/,/g, ""), 10);
  const suffix = match[3] || "";
  const hasComma = match[2].includes(",");
  return { prefix, targetNum: rawNum, suffix, hasComma };
}

/* Smooth Count-Up Number Component from 0 to target */
function CounterValue({ value }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = React.useState(0);

  const parsed = React.useMemo(() => parseStatValue(value), [value]);

  React.useEffect(() => {
    if (!isInView || !parsed) return;

    const controls = animate(0, parsed.targetNum, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1], // smooth deceleration easeOut
      onUpdate: (latest) => {
        setDisplayValue(Math.floor(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, parsed]);

  if (!parsed) {
    return <span>{value}</span>;
  }

  const formattedNum = parsed.hasComma
    ? displayValue.toLocaleString()
    : displayValue;

  return (
    <span ref={ref}>
      {parsed.prefix}
      {formattedNum}
      {parsed.suffix}
    </span>
  );
}

/* Ultra-Crisp 3D Half-Earth Dot-Matrix Globe (MagicUI Style) */
function HalfEarthGlobe() {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let rotation = 0;

    // Generate dense dot-matrix points across all world continents
    const generateDots = () => {
      const dots = [];
      const isLand = (lat, lon) => {
        // North America
        if (lat >= 58 && lat <= 70 && lon >= -165 && lon <= -130) return true;
        if (lat >= 48 && lat <= 68 && lon >= -130 && lon <= -60) return true;
        if (lat >= 25 && lat <= 48 && lon >= -124 && lon <= -70) return true;
        if (lat >= 14 && lat <= 30 && lon >= -115 && lon <= -85) return true;
        // South America
        if (lat >= 0 && lat <= 12 && lon >= -78 && lon <= -50) return true;
        if (lat >= -22 && lat < 0 && lon >= -76 && lon <= -35) return true;
        if (lat >= -55 && lat < -22 && lon >= -74 && lon <= -55) return true;
        // Europe
        if (lat >= 50 && lat <= 60 && lon >= -10 && lon <= 2) return true; // UK
        if (lat >= 56 && lat <= 70 && lon >= 5 && lon <= 30) return true; // Scandinavia
        if (lat >= 36 && lat <= 56 && lon >= -9 && lon <= 35) return true; // Western/Central EU
        if (lat >= 45 && lat <= 65 && lon >= 35 && lon <= 50) return true; // Eastern EU
        // Africa
        if (lat >= 15 && lat <= 36 && lon >= -15 && lon <= 35) return true;
        if (lat >= -5 && lat < 15 && lon >= -15 && lon <= 45) return true;
        if (lat >= -35 && lat < -5 && lon >= 12 && lon <= 38) return true;
        // Asia
        if (lat >= 50 && lat <= 72 && lon >= 40 && lon <= 170) return true;
        if (lat >= 15 && lat <= 40 && lon >= 35 && lon <= 62) return true; // Middle East
        if (lat >= 8 && lat <= 35 && lon >= 68 && lon <= 92) return true; // India
        if (lat >= 20 && lat <= 50 && lon >= 95 && lon <= 128) return true; // China/East Asia
        if (lat >= 30 && lat <= 44 && lon >= 130 && lon <= 144) return true; // Japan
        if (lat >= -8 && lat <= 20 && lon >= 95 && lon <= 125) return true; // SE Asia
        // Australia
        if (lat >= -38 && lat <= -12 && lon >= 114 && lon <= 152) return true;
        if (lat >= -46 && lat <= -35 && lon >= 166 && lon <= 178) return true;
        return false;
      };

      for (let lat = -60; lat <= 75; lat += 2.5) {
        const numLon = Math.round(144 * Math.cos((lat * Math.PI) / 180));
        const step = 360 / Math.max(numLon, 16);
        for (let lon = -180; lon < 180; lon += step) {
          if (isLand(lat, lon)) {
            dots.push([lat, lon]);
          }
        }
      }
      return dots;
    };

    const landDots = generateDots();

    // Major global delivery hubs [lat, lon]
    const HUBS = [
      [38, -97],   // US
      [52, -1],    // UK
      [45, -75],   // CA
      [-25, 133],  // AU
      [25, 55],    // AE
      [21, 78],    // IN
    ];

    const toRad = (deg) => (deg * Math.PI) / 180;
    const tilt = toRad(22); // Tilt down towards viewer for upper dome half-earth view

    const render = () => {
      const dpr = window.devicePixelRatio || 2;
      const width = canvas.clientWidth || 300;
      const height = canvas.clientHeight || 200;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Center sphere slightly below bottom for the Half-Earth emerging look
      const cx = width / 2;
      const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
      const cy = isMobile ? height + Math.min(20, width * 0.06) : height + 15;
      const r = isMobile ? Math.min(width * 0.47, height * 0.75) : width * 0.58;

      const project = (latDeg, lonDeg) => {
        const lat = toRad(latDeg);
        const lon = toRad(lonDeg) + rotation;

        const x3 = Math.cos(lat) * Math.sin(lon);
        const y3 = Math.sin(lat);
        const z3 = Math.cos(lat) * Math.cos(lon);

        const y3Tilted = y3 * Math.cos(tilt) - z3 * Math.sin(tilt);
        const z3Tilted = y3 * Math.sin(tilt) + z3 * Math.cos(tilt);

        return {
          x: cx + x3 * r,
          y: cy - y3Tilted * r,
          z: z3Tilted,
        };
      };

      // 1. Atmosphere Radial Glow
      const glowGrad = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.08);
      glowGrad.addColorStop(0, "rgba(255, 255, 255, 0.08)");
      glowGrad.addColorStop(0.85, "rgba(255, 255, 255, 0.22)");
      glowGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.08, Math.PI, 0); // upper half
      ctx.fill();

      // 2. Outer Horizon Arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, 0);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // 3. Latitude Wireframe Arcs (Front facing)
      [-30, -10, 10, 30, 50, 70].forEach((latDeg) => {
        ctx.beginPath();
        let first = true;
        for (let lonDeg = 0; lonDeg <= 360; lonDeg += 4) {
          const pt = project(latDeg, lonDeg);
          if (pt.z > 0) {
            if (first) {
              ctx.moveTo(pt.x, pt.y);
              first = false;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      // 4. Longitude Meridians
      for (let lonDeg = 0; lonDeg < 360; lonDeg += 30) {
        ctx.beginPath();
        let first = true;
        for (let latDeg = -80; latDeg <= 85; latDeg += 3) {
          const pt = project(latDeg, lonDeg);
          if (pt.z > 0) {
            if (first) {
              ctx.moveTo(pt.x, pt.y);
              first = false;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // 5. Landmass Dot-Matrix Points (Bright White with depth scaling)
      landDots.forEach(([lat, lon]) => {
        const pt = project(lat, lon);
        if (pt.z > 0.02) {
          const alpha = 0.4 + pt.z * 0.6;
          const dotSize = 1.0 + pt.z * 1.1;

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, dotSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
          ctx.fill();
        }
      });

      // 6. Glowing Hub Pins with Radar Pulse Rings
      const now = Date.now() * 0.0035;
      HUBS.forEach(([lat, lon]) => {
        const pt = project(lat, lon);
        if (pt.z > 0.08) {
          const pulse = (Math.sin(now + lat) + 1) * 0.5; // 0 to 1

          // Expanding radar ripple ring
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 3.5 + pulse * 6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - pulse) * 0.85})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Hub center bright white pin
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      ctx.restore();
      rotation += 0.006;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="absolute inset-x-0 -bottom-2 h-[180px] sm:h-[200px] pointer-events-none select-none z-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
    </div>
  );
}

/* Ultra-Crisp Glassmorphism Bar Graph — Flush edge-to-edge on 3 sides */
function GlassRetentionGraph() {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let startTime = null;

    // Relative target heights for 7 edge-to-edge bars (ascending retention trend)
    const BAR_HEIGHT_RATIOS = [0.28, 0.42, 0.56, 0.50, 0.72, 0.86, 0.96];
    const NUM_BARS = BAR_HEIGHT_RATIOS.length;

    const render = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;

      const dpr = window.devicePixelRatio || 2;
      const width = canvas.clientWidth || 300;
      const height = canvas.clientHeight || 190;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const baseY = height; // Flush with the bottom edge

      // ── 1. Soft Ambient Glass Glow at Bottom ──
      const ambientGlow = ctx.createRadialGradient(
        width * 0.5,
        height,
        10,
        width * 0.5,
        height,
        width * 0.7
      );
      ambientGlow.addColorStop(0, "rgba(255, 255, 255, 0.45)");
      ambientGlow.addColorStop(0.6, "rgba(255, 255, 255, 0.15)");
      ambientGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      // ── 2. Horizontal Frosted Dashed Guide Lines ──
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      [0.25, 0.5, 0.75].forEach((ratio) => {
        const gy = height * (1 - ratio * 0.85);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Calculate bar spacing to be flush edge-to-edge
      const sidePadding = 12; // slight breathing room from left/right container radius
      const availableW = width - sidePadding * 2;
      const gap = 8;
      const barWidth = Math.max(16, (availableW - gap * (NUM_BARS - 1)) / NUM_BARS);

      // ── 3. Render Glass Bars ──
      for (let i = 0; i < NUM_BARS; i++) {
        const bx = sidePadding + i * (barWidth + gap);
        const baseH = (height - 20) * BAR_HEIGHT_RATIOS[i];
        
        // Gentle wave motion for living glass feel
        const wave = Math.sin(elapsed * 2.2 + i * 0.8) * 4;
        const currentH = Math.max(12, baseH + wave);
        const by = baseY - currentH;

        const barH = baseY - by;

        // Sharp Rectangular Glass Bar
        const barGrad = ctx.createLinearGradient(bx, by, bx, baseY);
        barGrad.addColorStop(0, "rgba(255, 255, 255, 0.75)");
        barGrad.addColorStop(0.35, "rgba(255, 255, 255, 0.40)");
        barGrad.addColorStop(0.85, "rgba(255, 255, 255, 0.16)");
        barGrad.addColorStop(1, "rgba(255, 255, 255, 0.08)");
        ctx.fillStyle = barGrad;
        ctx.fillRect(bx, by, barWidth, barH);

        // Frosted White Edge Stroke (sharp 90-degree corners)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.90)";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(bx, by, barWidth, barH);

        // Inner vertical specular highlight on left edge
        ctx.beginPath();
        ctx.moveTo(bx + 2.5, by + 3);
        ctx.lineTo(bx + 2.5, baseY - 3);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // ── 4. Bottom Edge Baseline ──
      ctx.beginPath();
      ctx.moveTo(0, baseY - 0.5);
      ctx.lineTo(width, baseY - 0.5);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="absolute inset-x-0 bottom-0 h-[175px] sm:h-[195px] pointer-events-none select-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

/* Countries we deliver from — same list as the hero copy (US, UK, Canada, Australia, UAE, India).
   Flags come from flagcdn.com, a free no-key CDN keyed by ISO 3166-1 alpha-2 code. */
const COUNTRIES = [
  { code: "us", label: "US", name: "United States" },
  { code: "gb", label: "GB", name: "United Kingdom" },
  { code: "ca", label: "CA", name: "Canada" },
  { code: "au", label: "AU", name: "Australia" },
  { code: "ae", label: "AE", name: "United Arab Emirates" },
  { code: "in", label: "IN", name: "India" },
];

function CountryStack() {
  return (
    <div className="flex items-center justify-start flex-nowrap py-1">
      {COUNTRIES.map((country, i) => (
        <div
          key={country.code}
          title={country.name}
          aria-label={country.name}
          className="w-9 h-9 sm:w-10 sm:h-10 xl:w-11 xl:h-11 rounded-full border-2 border-[#f7f4ee] overflow-hidden shrink-0 bg-zinc-200 shadow-xs"
          style={{
            marginLeft: i === 0 ? 0 : "-10px",
            zIndex: COUNTRIES.length - i,
          }}
        >
          <img
            src={`https://flagcdn.com/w80/${country.code}.png`}
            srcSet={`https://flagcdn.com/w80/${country.code}.png 1x, https://flagcdn.com/w160/${country.code}.png 2x`}
            alt={country.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}

/* Compact stat card — used for the two stacked columns */
function StatCard({ value, label, sub, delay, placement = "" }) {
  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`card-gradient relative overflow-hidden rounded-2xl p-3.5 sm:p-6 flex flex-col justify-start flex-1 transition-all duration-300 hover:scale-[1.02] ${placement}`}
    >
      <div className="relative z-10">
        <p className="brand-gradient-text font-urbanist font-bold text-[20px] min-[360px]:text-[22px] min-[400px]:text-2xl sm:text-4xl lg:text-3xl xl:text-5xl leading-tight tracking-tight">
          <CounterValue value={value} />
        </p>
        <p className="mt-1.5 sm:mt-2.5 text-[11px] sm:text-base lg:text-[13.5px] xl:text-base font-bold text-black tracking-tight sm:tracking-wide leading-tight">
          {label}
        </p>
        <p className="mt-1 text-[10px] sm:text-[13px] normal-case leading-snug text-black/70 font-medium">
          {sub}
        </p>
      </div>
    </motion.div>
  );
}

/* Tall showcase card — used for the full-height column */
function ShowcaseCard({ value, label, sub, delay, placement = "" }) {
  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`card-gradient relative overflow-hidden rounded-2xl p-4 sm:p-6 flex flex-col justify-between h-full min-h-[320px] sm:min-h-[400px] transition-all duration-300 hover:scale-[1.02] ${placement}`}
    >
      <div className="relative z-10 shrink-0">
        <p className="brand-gradient-text font-urbanist font-bold text-3xl sm:text-4xl lg:text-3xl xl:text-5xl leading-tight tracking-tight">
          <CounterValue value={value} />
        </p>
        <p className="mt-2 sm:mt-2.5 text-sm sm:text-base lg:text-[13.5px] xl:text-base font-bold text-black tracking-wide">
          {label}
        </p>
        <p className="mt-1 text-xs sm:text-[13px] normal-case leading-snug text-black/70 font-medium">
          {sub}
        </p>
      </div>

      {/* MagicUI Style Glassmorphism Graph Emerging from Bottom edge-to-edge */}
      <GlassRetentionGraph />
    </motion.div>
  );
}

export default function StatsSection({ sectionData }) {
  const d = sectionData || {};
  const stats = (Array.isArray(d.items) && d.items.length > 0 ? d.items.map(i => ({ value: i.number || i.title || i.value || "", label: i.label || i.category || i.subtitle || "", sub: i.description || i.summary || i.sub || "" })) : REAL_STATS);
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* ── Header Row ── */}
        <div className="shrink-0 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 lg:gap-8 mb-8 sm:mb-10 lg:mb-12">
          <motion.div {...fadeUp} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              What we've delivered so far
            </p>
            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-3xl text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-[var(--theme-black)]">
              Numbers We Can Back Up With A{" "}
              <span className="brand-gradient-text">Client Name</span>.
            </h2>
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="ty-body max-w-sm lg:text-right lg:text-xs text-zinc-600 leading-relaxed pt-0.5"
          >
            Verifiable stats only. Everything below can be traced to a
            specific engagement, region or team. No inflated project counts,
            no borrowed logos.
          </motion.p>
        </div>

        {/* ── 4-Column Bento Grid: perfectly responsive on all viewports ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 xl:gap-6 items-stretch">
          {/* Column 1 (Parallel on Mobile, Stacked on Tablet/Desktop): Projects Delivered & Engineers */}
          <div className="grid grid-cols-2 sm:flex sm:flex-col gap-2.5 sm:gap-4 h-full">
            <StatCard
              {...stats[0]}
              delay={0}
            />
            <StatCard
              {...stats[1]}
              delay={0.08}
            />
          </div>

          {/* Column 2 (Tall): Client Retention */}
          <div>
            <ShowcaseCard
              {...stats[2]}
              delay={0.16}
            />
          </div>

          {/* Column 3 (Parallel on Mobile, Stacked on Tablet/Desktop): Reply Time & Trusted */}
          <div className="grid grid-cols-2 sm:flex sm:flex-col gap-2.5 sm:gap-4 h-full">
            <StatCard
              {...stats[3]}
              delay={0.24}
            />
            <StatCard
              value="Trusted"
              label="Built as an extension of your team"
              sub="Same engineers, sprint over sprint — not a rotating bench."
              delay={0.32}
            />
          </div>

          {/* Column 4 (Tall): Global Delivery Across 30+ Countries */}
          <div>
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="card-gradient relative overflow-hidden rounded-2xl p-5 sm:p-6 flex flex-col justify-between h-full min-h-[360px] sm:min-h-[400px] transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Top Text & Shifted-Up Country Badges */}
              <div className="relative z-10 shrink-0">
                <p className="brand-gradient-text font-urbanist font-bold text-3xl sm:text-4xl lg:text-3xl xl:text-5xl leading-tight tracking-tight">
                  {stats[5]?.value || "Global"}
                </p>
                <p className="mt-2 sm:mt-2.5 text-sm sm:text-base lg:text-[13.5px] xl:text-base font-bold text-black tracking-wide">
                  {stats[5]?.label || "Delivery across 30+ countries"}
                </p>
                <p className="mt-1 text-xs sm:text-[13px] normal-case leading-snug text-black/70 font-medium">
                  {stats[5]?.sub || "Teams that overlap your working day, wherever you are."}
                </p>

                {/* Country names/chips shifted UP right under the text */}
                <div className="mt-4 flex items-center justify-start">
                  <CountryStack />
                </div>
              </div>

              {/* MagicUI Style 3D Half Earth Globe Emerging from Bottom */}
              <HalfEarthGlobe />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
