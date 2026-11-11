// Smooth flight path for the floating contact button's paper plane.
// Waypoints are joined with a Catmull-Rom spline, then re-sampled by arc length so the plane moves
// at a steady speed with a smoothly turning nose (no slow-downs or angle jumps at waypoints).

// Relative to the button centre: x < 0 is left, y < 0 is up.
const LOOP = { cx: -185, cy: -62, r: 52 }; // loop-the-loop (a true circle) on the way home
const arc = (cx, cy, r, fromDeg, toDeg, steps) =>
  Array.from({ length: steps + 1 }, (_, k) => {
    const a = ((fromDeg + ((toDeg - fromDeg) * k) / steps) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
const WAYPOINTS = [
  // take off and climb up-left in a wide arc
  [0, 0], [-20, -55], [-80, -130], [-165, -172], [-235, -172],
  // wide turn down the left side and level out heading right (big radius = gentle turn)
  ...arc(-295, -80, 90, 270, 90, 8),
  // level stretch so the plane lines up before pulling up into the loop
  [-250, 4], [-215, -4],
  // loop-the-loop: enter at its bottom heading right, go up, over and round
  ...arc(LOOP.cx, LOOP.cy, LOOP.r, 90, -270, 16),
  // glide home and land
  [-120, -6], [-65, 2], [-25, 2], [0, 0],
];

const ICON_HEADING = -45; // lucide "Send" icon's nose points up-right

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return [0, 1].map(
    (i) =>
      0.5 *
      (2 * p1[i] +
        (-p0[i] + p2[i]) * t +
        (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 +
        (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3)
  );
}

function buildPath(samplesPerSegment = 40) {
  const pts = WAYPOINTS;
  const dense = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < samplesPerSegment; s++) dense.push(catmullRom(p0, p1, p2, p3, s / samplesPerSegment));
  }
  dense.push(pts[pts.length - 1]);

  // Smooth out any remaining kinks so curvature (and so turning speed) changes gradually
  for (let pass = 0; pass < 8; pass++) {
    const copy = dense.map((q) => q.slice());
    for (let i = 6; i < dense.length - 6; i++) {
      let sx = 0;
      let sy = 0;
      for (let k = -6; k <= 6; k++) {
        sx += copy[i + k][0];
        sy += copy[i + k][1];
      }
      dense[i] = [sx / 13, sy / 13];
    }
  }

  // cumulative arc length
  const lengths = [0];
  for (let i = 1; i < dense.length; i++) {
    const dx = dense[i][0] - dense[i - 1][0];
    const dy = dense[i][1] - dense[i - 1][1];
    lengths.push(lengths[i - 1] + Math.hypot(dx, dy));
  }
  const total = lengths[lengths.length - 1];

  // heading at each sample, unwrapped so the nose never spins the long way round
  const angles = [];
  let prev = 0;
  for (let i = 0; i < dense.length; i++) {
    const a = dense[Math.min(i + 5, dense.length - 1)];
    const b = dense[Math.max(i - 5, 0)];
    let ang = (Math.atan2(a[1] - b[1], a[0] - b[0]) * 180) / Math.PI - ICON_HEADING;
    while (ang - prev > 180) ang -= 360;
    while (ang - prev < -180) ang += 360;
    angles.push(ang);
    prev = ang;
  }
  return { dense, lengths, total, angles };
}

const PATH = buildPath();
// Resting angle at the end = nearest full turn, so the icon lands upright
const END_ANGLE = Math.round(PATH.angles[PATH.angles.length - 1] / 360) * 360;

/** Point on the path at progress p (0..1, by distance travelled): { x, y, rotate }. */
export function flightAt(p) {
  const { dense, lengths, total, angles } = PATH;
  const target = Math.min(1, Math.max(0, p)) * total;
  let lo = 0;
  let hi = lengths.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (lengths[mid] < target) lo = mid;
    else hi = mid;
  }
  const seg = lengths[hi] - lengths[lo] || 1;
  const f = (target - lengths[lo]) / seg;
  const x = dense[lo][0] + (dense[hi][0] - dense[lo][0]) * f;
  const y = dense[lo][1] + (dense[hi][1] - dense[lo][1]) * f;
  let rotate = angles[lo] + (angles[hi] - angles[lo]) * f;
  // blend the nose back to upright during the last few percent (touch-down)
  if (p > 0.96) rotate = rotate + (END_ANGLE - rotate) * ((p - 0.96) / 0.04);
  if (p < 0.03) rotate = rotate * (p / 0.03);
  return { x, y, rotate };
}
