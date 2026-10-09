import React from "react";
import { motion, MotionConfig } from "motion/react";
import { WORLD_DOTS_PATH, WORLD_VIEWBOX } from "./worldMapDots";

const EASE = [0.16, 1, 0.3, 1];

// Placeholder photos: a recognisable landmark for each city. Noida's is a
// generic office tower standing in for the real HQ; replace it (and any of the
// others) with photos of the actual offices before launch.
const UNSPLASH = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=480&h=300&q=70`;

// Position on the map, as a percentage of the map box, in the same projection
// the dots were generated with (x = longitude + 180, y = 80 - latitude).
const toMap = (lat, lng) => ({
  x: ((lng + 180) / WORLD_VIEWBOX.width) * 100,
  y: ((80 - lat) / WORLD_VIEWBOX.height) * 100,
});

// `card` places each floating card (lg+) as a percentage of the map box:
// `x` is the card's centre, `y` the edge its connector attaches to, and `edge`
// says whether that is the card's top (card hangs below the point) or bottom
// (card sits above it). Positions are chosen so no card overlaps another or
// covers a pin: Dubai, Noida and Singapore are too close together for every
// card to sit directly on its pin.
const OFFICES = [
  {
    code: "IN",
    city: "Noida",
    tag: "HQ",
    detail: "300 people · 4-floor office · H-150 Sector 63",
    contact: "+91 97739 01990",
    pin: toMap(28.628, 77.38),
    card: { x: 74, y: 28, edge: "bottom" },
    image: UNSPLASH("photo-1486406146926-c627a92ad1ab"),
  },
  {
    code: "US",
    city: "New York",
    detail: "Client-facing · 12 people · Manhattan",
    contact: "+1 (202) 847-6988",
    pin: toMap(40.758, -73.986),
    card: { x: 26, y: 40, edge: "top" },
    image: UNSPLASH("photo-1485871981521-5b1fd3805eee"),
  },
  {
    code: "GB",
    city: "London",
    detail: "Client-facing + delivery · 8 people · Shoreditch",
    contact: "+44 75371 88459",
    pin: toMap(51.526, -0.078),
    card: { x: 42, y: 27, edge: "top" },
    image: UNSPLASH("photo-1513635269975-59663e0ac1ad"),
  },
  {
    code: "AE",
    city: "Dubai",
    detail: "Client-facing · 5 people · DIFC",
    contact: "Regional inbox",
    pin: toMap(25.212, 55.281),
    card: { x: 57, y: 48, edge: "top" },
    image: UNSPLASH("photo-1512453979798-5ea266f8880c"),
  },
  {
    code: "SG",
    city: "Singapore",
    detail: "APAC delivery · 6 people · Raffles Place",
    contact: "+65 8123 4567",
    pin: toMap(1.284, 103.851),
    card: { x: 79, y: 64, edge: "top" },
    image: UNSPLASH("photo-1525625293386-3f8f99389edd"),
  },
  {
    code: "AU",
    city: "Sydney",
    detail: "Client-facing · 3 people · Surry Hills",
    contact: "Regional inbox",
    pin: toMap(-33.886, 151.211),
    card: { x: 92.5, y: 72, edge: "bottom" },
    image: UNSPLASH("photo-1506973035872-a4ec16b8e8d9"),
  },
];

// Phone numbers become tap-to-call links; "Regional inbox" stays plain text.
const telHref = (contact) => (/\d/.test(contact) ? `tel:${contact.replace(/[^\d+]/g, "")}` : null);

// Country flags, served from public/flags: the square (1x1) artwork from the
// flag-icons project (MIT), drawn to keep each flag's key features in a circle.
const flagSrc = (code) => `/flags/${code.toLowerCase()}.svg`;

function Contact({ contact, className }) {
  const href = telHref(contact);
  return href ? (
    <a href={href} className={`${className} hover:text-[#c2691a] transition-colors`}>
      {contact}
    </a>
  ) : (
    <span className={className}>{contact}</span>
  );
}

function OfficeTitle({ office, size }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 font-urbanist font-bold leading-tight text-[var(--theme-black,#09090b)] ${size}`}>
      <span className="rounded bg-[#ff9d31]/15 px-1.5 py-px text-[0.7em] tracking-wider text-[#c2691a]">
        {office.code}
      </span>
      <span>
        {office.city}
        {office.tag && <span className="text-zinc-400"> · {office.tag}</span>}
      </span>
    </p>
  );
}

export default function OfficesSection({ data }) {
  const officesData = data || {};
  const eyebrow = officesData.eyebrow || "Global reach";
  const titlePrefix = officesData.titlePrefix !== undefined ? officesData.titlePrefix : "Six offices.";
  const titleHighlight = officesData.titleHighlight || "Four continents";
  const titleSuffix = officesData.titleSuffix !== undefined ? officesData.titleSuffix : ".";

  const locations = (officesData.locations && officesData.locations.length > 0 ? officesData.locations : OFFICES).map((o, idx) => {
    const fallback = OFFICES[idx] || OFFICES[0];
    return {
      ...fallback,
      ...o,
      pin: o.lat !== undefined && o.lng !== undefined ? toMap(Number(o.lat), Number(o.lng)) : (o.pin || fallback.pin),
      card: o.card || fallback.card,
    };
  });

  return (
    <MotionConfig reducedMotion="user">
      <section id="offices" className="relative flex w-full flex-col bg-white py-16 sm:py-20 lg:h-[max(100svh,640px)] lg:pt-24 lg:pb-12 font-montserrat">
        <div className="mx-auto flex w-full min-h-0 max-w-8xl flex-1 flex-col px-4 sm:px-8 lg:px-14">
          {/* Heading and map: stacked below xl; side by side on xl+, heading 40%
              and map 60%, in a single row that fills the height above the details. */}
          <div className="flex min-h-0 flex-1 flex-col xl:grid xl:grid-cols-[2fr_3fr] xl:grid-rows-[minmax(0,1fr)] xl:gap-12">
            {/* ── Header ── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="max-w-3xl shrink-0 xl:self-center"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                  {eyebrow}
                </p>
              </div>

              <h2 className="mt-3 uppercase pb-1 font-urbanist font-bold text-[var(--theme-black,#09090b)] text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
                {titlePrefix}{" "}
                <span className="brand-gradient-text">{titleHighlight}</span>
                {titleSuffix}
              </h2>
            </motion.div>

            {/* ── Map ──
                On lg+ this area takes whatever height is left after the header and
                the details row (the section is one screen tall), as a size container.
                The map box inside fits that space at the map's aspect ratio, and is
                itself the cqw container, so labels, glows and pins scale with it. */}
            <div data-office-map className="relative mt-2 lg:min-h-0 lg:flex-1 lg:[container-type:size] xl:mt-0 xl:flex xl:items-center">
              <div className="@container relative mx-auto aspect-[360/136] w-full lg:w-[min(100cqw,calc(100cqh*360/136))]">
                {/* Dotted continents: one path, drawn as a dot every 2 units */}
                <motion.svg
                  viewBox={`0 0 ${WORLD_VIEWBOX.width} ${WORLD_VIEWBOX.height}`}
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <path
                    d={WORLD_DOTS_PATH}
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="1.05"
                    strokeLinecap="round"
                    strokeDasharray="0 2"
                  />
                </motion.svg>

                {/* Connectors from each pin to its card (lg+) */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 hidden h-full w-full overflow-visible lg:block"
                  aria-hidden="true"
                >
                  {locations.map((o, i) => (
                    <motion.line
                      key={o.code}
                      x1={o.pin.x}
                      y1={o.pin.y}
                      x2={o.card.x}
                      y2={o.card.y}
                      stroke="#f4784b"
                      strokeOpacity="0.55"
                      strokeWidth="1.25"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.8, delay: 0.35 + i * 0.08, ease: EASE }}
                    />
                  ))}
                </svg>

                {/* Pins: a map marker carrying the country's flag. The marker is
                    shifted up by its own height, so its tip sits exactly on the office's
                    location; the soft glow and the pulse sit at the tip. */}
                {locations.map((o, i) => (
                  <motion.span
                    key={o.code}
                    data-office-pin={o.code}
                    className="absolute z-20 -translate-x-1/2 -translate-y-full"
                    style={{ left: `${o.pin.x}%`, top: `${o.pin.y}%` }}
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                    aria-hidden="true"
                  >
                    <span className="pointer-events-none absolute left-1/2 top-full h-[9cqw] w-[9cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,120,75,0.22),transparent_65%)]" />
                    <span className="pointer-events-none absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4784b]/50 animate-ping motion-reduce:animate-none" />
                    <svg
                      viewBox="0 0 24 32"
                      className="relative block h-auto w-[max(16px,2.2cqw)] drop-shadow-[0_3px_4px_rgba(15,23,42,0.25)]"
                    >
                      <defs>
                        <clipPath id={`office-flag-${o.code}`}>
                          <circle cx="12" cy="11.5" r="8" />
                        </clipPath>
                      </defs>
                      <path
                        d="M12 0C5.37 0 0 5.37 0 12c0 8.4 10.2 18.3 11.3 19.4a1 1 0 0 0 1.4 0C13.8 30.3 24 20.4 24 12 24 5.37 18.63 0 12 0z"
                        fill="#f4784b"
                      />
                      <circle cx="12" cy="11.5" r="9.3" fill="#fff" />
                      <image
                        href={flagSrc(o.code)}
                        x="3.5"
                        y="3"
                        width="17"
                        height="17"
                        preserveAspectRatio="xMidYMid slice"
                        clipPath={`url(#office-flag-${o.code})`}
                      />
                    </svg>
                  </motion.span>
                ))}

                {/* Floating cards (lg+) */}
                {locations.map((o, i) => (
                  <motion.article
                    key={o.code}
                    data-office-card={o.code}
                    className="absolute z-30 hidden w-[13cqw] -translate-x-1/2 overflow-hidden rounded-xl bg-white p-[0.55cqw] shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)] ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_24px_50px_-18px_rgba(15,23,42,0.45)] lg:block"
                    style={{
                      left: `${o.card.x}%`,
                      ...(o.card.edge === "top" ? { top: `${o.card.y}%` } : { bottom: `${100 - o.card.y}%` }),
                    }}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.55 + i * 0.08, ease: EASE }}
                  >
                   
                    <div className="px-[0.35cqw] pb-[0.25cqw] pt-[0.65cqw]">
                      <OfficeTitle office={o} size="text-[max(11px,1.05cqw)]" />
                 
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>

          {/* ── Office details: every office, in a row after the map ── */}
          <ul className="mt-8 grid shrink-0 grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:mt-6 lg:grid-cols-3 xl:grid-cols-6">
            {locations.map((o) => (
              <li key={o.code} data-office-list={o.code} className="flex gap-3 rounded-2xl bg-[#f7f4ee] p-3 sm:p-4 xl:flex-col">
                <img
                  src={flagSrc(o.code)}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-full object-cover shadow-sm ring-2 ring-white"
                />
                {/* <img
                  src={o.image}
                  alt=""
                  loading="lazy"
                  className="h-20 w-24 shrink-0 rounded-xl object-cover sm:h-24 sm:w-28"
                /> */}
                <div className="min-w-0 py-0.5 font-montserrat">
                  <OfficeTitle office={o} size="text-base sm:text-lg" />
                  <p className="mt-1 text-xs sm:text-[13px] leading-snug text-zinc-500 font-montserrat">{o.detail}</p>
                  <Contact contact={o.contact} className="mt-2 block font-mono text-xs text-zinc-700" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
