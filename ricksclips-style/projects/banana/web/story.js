export const SHOTS = [0, 4, 9, 15, 21, 27, 33, 39, 45.2];
export const TOTAL = 1356;
export const shotAt = (f) => Math.max(0, Math.min(7, SHOTS.findLastIndex((x) => x <= f / 30)));

// Story-driven lighting per venue: bright gallery, warm golden auction, crisp studio HK press
const LIGHT_PRESETS = {
  gallery: {
    sky: '#fff9f2', ground: '#dfccb8', hemi: 2.15,
    sun: '#fff4dc', sunI: 2.25,
    fog: '#d8cfc4', fogNear: 12, fogFar: 34,
    skyTop: '#8aaad0', skyHor: '#dce6ee',
    sat: 1.06, az: 58, el: 50, shadowExt: 7.5, vig: 0.14,
  },
  auction: {
    sky: '#fff0dc', ground: '#a682b6', hemi: 2.08,
    sun: '#ffe8be', sunI: 2.45,
    fog: '#5e4270', fogNear: 12, fogFar: 34,
    skyTop: '#583b6e', skyHor: '#8e6b9c',
    sat: 1.12, az: 64, el: 48, shadowExt: 7.5, vig: 0.16,
  },
  hk: {
    sky: '#f0f6ff', ground: '#6d8cb8', hemi: 2.12,
    sun: '#fff5e2', sunI: 2.35,
    fog: '#2c4870', fogNear: 12, fogFar: 34,
    skyTop: '#2a4c7a', skyHor: '#5a82b2',
    sat: 1.10, az: 60, el: 50, shadowExt: 7.5, vig: 0.15,
  },
};
export const LIGHTS = LIGHT_PRESETS.gallery;
export const lightFor = (i) => ([0, 1, 2, 5].includes(i) ? LIGHT_PRESETS.gallery : (i === 3 || i === 4) ? LIGHT_PRESETS.auction : LIGHT_PRESETS.hk);

const paths = [
  // Shot 0 (0-4s): Hook — macro banana + price tag, pull back to gallery reaction
  [[0.18, 2.04, 3.85, 0.04, 1.92], [0.48, 2.52, 6.45, 0.0, 1.66], [-0.36, 2.32, 5.55, 0.02, 1.76]],
  // Shot 1 (4-9s): Gallery 2019 — slide past pilaster, tilt to tape, reveal gallery
  [[-1.08, 2.26, 5.55, -0.18, 1.84], [0.22, 2.42, 5.30, 0.02, 1.96], [0.58, 2.66, 6.55, 0.0, 1.76]],
  // Shot 2 (9-15s): Visitor points at taped snack on wall
  [[-0.82, 2.26, 4.85, -0.32, 1.78], [0.32, 2.40, 5.10, 0.02, 1.90], [0.62, 2.60, 6.50, 0.0, 1.56], [-0.04, 2.36, 5.95, 0.0, 1.70]],
  // Shot 3 (15-21s): Sotheby's 2024 — bidder paddles rise, orbit rostrum
  [[-1.02, 2.64, 6.55, 0.0, 1.70], [-0.46, 2.32, 5.55, -0.22, 1.62], [0.54, 2.48, 5.65, 0.0, 1.84], [0.98, 2.58, 6.35, 0.06, 1.74]],
  // Shot 4 (21-27s): Gavel drops, $6.2M board, ripening banana
  [[0.26, 2.18, 4.45, 0.06, 1.54], [-0.52, 2.44, 5.65, 0.0, 1.96], [0.58, 2.46, 5.35, 0.24, 1.80], [0.30, 2.36, 4.95, 0.20, 1.72]],
  // Shot 5 (27-33s): Certificate rises cleanly above heads, fresh replacement banana on foreground table
  [[-0.36, 2.38, 5.55, 0.0, 1.72], [-0.14, 2.44, 5.15, 0.06, 1.78], [0.46, 2.50, 5.65, 0.04, 1.76], [0.64, 2.62, 6.05, 0.04, 1.78]],
  // Shot 6 (33-39s): Hong Kong press conference, mic parallax, peel
  [[-0.92, 2.66, 6.45, 0.0, 1.50], [0.16, 2.46, 5.20, 0.0, 1.68], [0.58, 2.28, 4.78, 0.06, 1.74], [-0.20, 2.26, 4.82, 0.0, 1.78]],
  // Shot 7 (39-45.2s): Justin bites banana, hold reaction
  [[-0.36, 2.24, 4.95, 0.0, 1.74], [0.34, 2.22, 4.55, 0.0, 1.78], [0.58, 2.26, 4.45, 0.04, 1.82], [0.48, 2.25, 4.38, 0.02, 1.82]],
];

const cl = (x) => Math.max(0, Math.min(1, x));

export function camAt(f) {
  const i = shotAt(f), t = f / 30, p = paths[i];
  const u = cl((t - SHOTS[i]) / (SHOTS[i + 1] - SHOTS[i])) * (p.length - 1);
  const j = Math.min(p.length - 2, Math.floor(u)), v = u - j;
  const e = 0.42 * v + 0.58 * v * v * (3 - 2 * v);
  const [x, y, z, l, h] = p[j].map((a, k) => a + (p[j + 1][k] - a) * e);
  return { pos: [x + 0.032 * Math.sin(t * 3), y, z], look: [l, h, 0], fov: 40, roll: 1.2 * Math.sin(t * 2) };
}

export function dofAt(f) { return { focus: camAt(f).pos[2] + 0.15, cinf: 0.12, near: 1.4 }; }
export const worldAt = (f) => ({ i: shotAt(f), t: f / 30, u: f / 30 - SHOTS[shotAt(f)] });
export const fxAt = () => [];

const outfits = [
  { outfit: 'suit', top: '#223360', tie: '#f3b83a' },
  { outfit: 'hoodie', top: '#178e85' },
  { outfit: 'trench', top: '#ab4b40' },
  { outfit: 'ep3press', top: '#71396a', tie: '#57bcb6' },
];

export function actorsAt(f, T) {
  const { i, t, u } = worldAt(f);
  const gal = i === 1 || i === 2 || i === 5;
  const auction = i === 3 || i === 4;
  const hk = i >= 6;
  const lead = gal ? 1 : i === 3 ? 3 : 0;

  // Tighter 9:16-safe staging so all 3 characters stay inside frame with zero cropped/hidden faces
  let cast;
  if (hk) {
    cast = [
      [0.0, 0, -0.26, 0, 1.14],
      [0.72, 0, -0.96, 2, 0.98],
      [-0.72, 0, -0.96, 3, 0.98],
    ];
  } else if (auction) {
    // Auctioneer stands on low riser behind rostrum; bidders flank cleanly on both sides
    cast = i === 3
      ? [
          [0.04, 0.18, -0.06, 3, 1.10],
          [0.78, 0, -0.78, 0, 1.02],
          [-0.78, 0, -0.82, 2, 1.00],
        ]
      : [
          [-0.64, 0, -0.58, 0, 1.10],
          [0.04, 0.18, -0.06, 3, 1.08],
          [0.86, 0, -0.84, 2, 0.98],
        ];
  } else {
    cast = [
      [-0.32, 0, -0.35, lead, 1.14],
      [0.68, 0, -0.78, 2, 1.02],
      [-0.86, 0, -1.12, 3, 0.98],
    ];
  }

  return cast.map(([x, y, z, k, sc], n) => {
    const b = cl((u - 0.3 - n * 0.46) * 1.5);
    const c = cl((u - 2.35 - n * 0.44) * 1.2);
    const d = cl((u - 4.05 - n * 0.36) * 1.4);
    const gesture = (hk && n === 0)
      ? ['holdUp', 'mouth']
      : (auction && k === 3)
        ? ['up', 'point']
        : n === 0
          ? ['hang', 'point']
          : ['hip', i === 3 ? 'up' : 'chin'];
    const expr = n === 0
      ? (u < 0.55 ? 'think' : i === 7 && u > 1.1 && u < 2.5 ? 'shock' : u > 3.1 ? 'beam' : 'grin')
      : (u - n * 0.43 < 1.15 ? 'think' : u - n * 0.43 < 2.7 ? 'shock' : 'smile');
    const opts = {
      expr,
      look: x > 0.2 ? -0.72 : 0.58,
      blink: (t + n * 0.86) % 3.43 < 0.09,
      headTilt: 5 * b - 9 * c + 6 * d,
      R: { a: gesture[0], b: gesture[1], t: b - 0.5 * d },
      L: (auction && k === 3) ? 'up' : 'hip',
    };
    const dx = (auction && k === 3) ? 0.04 * b : (n === 0 ? 0.12 : -0.07) * b - 0.08 * c;
    return {
      x: x + dx,
      y,
      z,
      s: sc,
      roll: (0.032 * b - 0.06 * c) * (n === 1 ? -1 : 1),
      key: k + JSON.stringify(opts),
      draw: (p) => {
        p.g.save();
        p.g.translate(300, 975);
        T.rick(p.g, outfits[k], opts);
        p.g.restore();
      },
    };
  });
}
