import * as G from './lib/three.module.js';

export function build(scene, P, toon, add, box, tbox) {
  const matte = (c) => toon({ color: c });
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

  // ---------- procedural textures (seamless, world-scaled via tbox) ----------
  function galleryPlasterTex(seed) {
    const [c, g] = cv(512, 512), r = P.rng(seed);
    g.fillStyle = '#f0e4d2'; g.fillRect(0, 0, 512, 512);
    // subtle brushed Venetian limestone mottling (seamless, no polka-dot spots)
    for (let i = 0; i < 48; i++) {
      const x = r() * 512, y = r() * 512, w = 64 + r() * 110, h = 28 + r() * 56;
      const col = r() < 0.5 ? 'rgba(216,195,168,0.14)' : 'rgba(255,250,240,0.18)';
      for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, w);
        gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.save(); g.translate(x + dx, y + dy); g.scale(1, h / w); g.translate(-x - dx, -y - dy);
        g.fillStyle = gr; g.fillRect(x + dx - w, y + dy - w, w * 2, w * 2); g.restore();
      }
    }
    // fine horizontal trowel strokes & mineral grain
    for (let i = 0; i < 180; i++) {
      g.fillStyle = r() < 0.5 ? 'rgba(186,164,138,0.10)' : 'rgba(255,252,246,0.14)';
      g.fillRect(r() * 512, r() * 512, 18 + r() * 52, 1 + r() * 2);
    }
    return c;
  }

  function galleryTileTex(seed) {
    const [c, g] = cv(512, 512), r = P.rng(seed);
    g.fillStyle = '#d5c5b0'; g.fillRect(0, 0, 512, 512);
    const n = 4, s = 512 / n;
    for (let row = 0; row < n; row++) for (let col = 0; col < n; col++) {
      const l = 82 + (r() - 0.5) * 6;
      g.fillStyle = `hsl(35,28%,${l}%)`;
      g.fillRect(col * s + 3, row * s + 3, s - 6, s - 6);
      // subtle terrazzo / marble flecks
      for (let k = 0; k < 14; k++) {
        g.fillStyle = r() < 0.5 ? 'rgba(165,146,125,0.22)' : 'rgba(255,250,240,0.35)';
        g.beginPath();
        g.ellipse(col * s + 8 + r() * (s - 16), row * s + 8 + r() * (s - 16), 2 + r() * 6, 1 + r() * 3, r() * 3, 0, 7);
        g.fill();
      }
    }
    return c;
  }

  function damaskTex(seed, base, mid, hi, dark) {
    const [c, g] = cv(512, 512), r = P.rng(seed);
    g.fillStyle = base; g.fillRect(0, 0, 512, 512);
    // vertical satin sheen stripes
    for (let x = 0; x < 512; x += 64) {
      const gr = g.createLinearGradient(x, 0, x + 64, 0);
      gr.addColorStop(0, 'rgba(0,0,0,0.10)'); gr.addColorStop(0.5, 'rgba(255,235,255,0.09)'); gr.addColorStop(1, 'rgba(0,0,0,0.10)');
      g.fillStyle = gr; g.fillRect(x, 0, 64, 512);
    }
    // damask diamond lattice & medallions
    const step = 128;
    g.strokeStyle = mid; g.lineWidth = 3;
    for (let y = -step; y <= 512 + step; y += step) {
      for (let x = -step; x <= 512 + step; x += step) {
        const cx = x + ((Math.round(y / step) & 1) ? step / 2 : 0), cy = y;
        g.beginPath();
        g.moveTo(cx, cy - 52); g.quadraticCurveTo(cx + 22, cy - 22, cx + 52, cy);
        g.quadraticCurveTo(cx + 22, cy + 22, cx, cy + 52);
        g.quadraticCurveTo(cx - 22, cy + 22, cx - 52, cy);
        g.quadraticCurveTo(cx - 22, cy - 22, cx, cy - 52);
        g.stroke();
        // inner medallion petals
        g.fillStyle = hi;
        for (let a = 0; a < 4; a++) {
          const ang = a * Math.PI / 2;
          g.save(); g.translate(cx + Math.cos(ang) * 16, cy + Math.sin(ang) * 16); g.rotate(ang);
          g.beginPath(); g.ellipse(0, 0, 12, 5.5, 0, 0, 7); g.fill(); g.restore();
        }
        g.fillStyle = dark; g.beginPath(); g.arc(cx, cy, 7, 0, 7); g.fill();
        g.fillStyle = hi; g.beginPath(); g.arc(cx, cy, 3.2, 0, 7); g.fill();
      }
    }
    // fine fabric weave & soft mottle
    for (let j = 0; j < 512; j += 4) {
      g.fillStyle = j % 8 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.07)'; g.fillRect(j, 0, 1, 512);
      g.fillStyle = 'rgba(18,8,28,0.12)'; g.fillRect(0, j, 512, 1);
    }
    for (let i = 0; i < 24; i++) {
      const x = r() * 512, y = r() * 512, rad = 30 + r() * 70;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, 'rgba(255,215,240,0.07)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    return c;
  }

  function hkAcousticTex(seed) {
    const [c, g] = cv(512, 512), r = P.rng(seed);
    g.fillStyle = '#254776'; g.fillRect(0, 0, 512, 512);
    // Art-Deco architectural diamond grid + subtle step-and-repeat press motif
    g.strokeStyle = 'rgba(130,185,235,0.22)'; g.lineWidth = 2;
    const step = 64;
    for (let y = 0; y <= 512; y += step) {
      for (let x = 0; x <= 512; x += step) {
        g.beginPath();
        g.moveTo(x + step / 2, y + 6); g.lineTo(x + step - 6, y + step / 2);
        g.lineTo(x + step / 2, y + step - 6); g.lineTo(x + 6, y + step / 2); g.closePath();
        g.stroke();
        g.fillStyle = 'rgba(230,198,132,0.18)';
        g.beginPath(); g.arc(x + step / 2, y + step / 2, 3, 0, 7); g.fill();
      }
    }
    // fine woven acoustic texture
    for (let j = 0; j < 512; j += 4) {
      g.fillStyle = j % 8 ? 'rgba(255,255,255,0.04)' : 'rgba(170,215,255,0.08)'; g.fillRect(j, 0, 1, 512);
      g.fillStyle = 'rgba(8,18,38,0.18)'; g.fillRect(0, j, 512, 1);
    }
    for (let i = 0; i < 36; i++) {
      const x = r() * 512, y = r() * 512, rad = 25 + r() * 65;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, 'rgba(115,175,235,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    return c;
  }

  function drapeTex(base, foldDark, foldHi) {
    const [c, g] = cv(256, 512);
    for (let x = 0; x < 256; x += 32) {
      const gr = g.createLinearGradient(x, 0, x + 32, 0);
      gr.addColorStop(0, foldDark); gr.addColorStop(0.35, base); gr.addColorStop(0.6, foldHi); gr.addColorStop(1, foldDark);
      g.fillStyle = gr; g.fillRect(x, 0, 32, 512);
    }
    for (let y = 0; y < 512; y += 4) { g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, y, 256, 1); }
    return c;
  }

  function carpetTex(base, border, accent) {
    const [c, g] = cv(256, 512);
    g.fillStyle = base; g.fillRect(0, 0, 256, 512);
    g.fillStyle = border; g.fillRect(10, 0, 14, 512); g.fillRect(232, 0, 14, 512);
    g.fillStyle = accent; g.fillRect(28, 0, 4, 512); g.fillRect(224, 0, 4, 512);
    g.strokeStyle = 'rgba(255,225,155,0.22)'; g.lineWidth = 2;
    for (let y = 32; y < 512; y += 64) {
      g.beginPath(); g.moveTo(128, y - 18); g.lineTo(154, y); g.lineTo(128, y + 18); g.lineTo(102, y); g.closePath(); g.stroke();
    }
    return c;
  }

  function abstractArtTex(variant) {
    const [c, g] = cv(256, 320);
    if (variant === 0) {
      g.fillStyle = '#f3ead9'; g.fillRect(0, 0, 256, 320);
      g.fillStyle = '#1f7a82'; g.fillRect(26, 34, 118, 130);
      g.fillStyle = '#d96b43'; g.beginPath(); g.arc(168, 195, 58, 0, 7); g.fill();
      g.fillStyle = '#efc048'; g.fillRect(36, 200, 96, 78);
      g.strokeStyle = '#20263b'; g.lineWidth = 8; g.strokeRect(20, 20, 216, 280);
    } else if (variant === 1) {
      g.fillStyle = '#243554'; g.fillRect(0, 0, 256, 320);
      g.fillStyle = '#e5a93c'; g.beginPath(); g.arc(128, 128, 66, 0, 7); g.fill();
      g.fillStyle = '#c44b57'; g.fillRect(32, 196, 192, 86);
      g.fillStyle = '#f4ebd7'; g.beginPath(); g.moveTo(42, 270); g.lineTo(128, 148); g.lineTo(214, 270); g.closePath(); g.fill();
    } else {
      g.fillStyle = '#efe5d0'; g.fillRect(0, 0, 256, 320);
      g.fillStyle = '#4e3562'; g.fillRect(28, 28, 200, 120);
      g.fillStyle = '#e6b84a'; g.beginPath(); g.arc(128, 88, 36, 0, 7); g.fill();
      g.fillStyle = '#227c7e'; g.fillRect(28, 166, 92, 126);
      g.fillStyle = '#b9444e'; g.fillRect(136, 166, 92, 126);
    }
    return c;
  }

  function tapeTex() {
    const [c, g] = cv(128, 256);
    g.fillStyle = '#b7bfc9'; g.fillRect(0, 0, 128, 256);
    const gr = g.createLinearGradient(0, 0, 128, 0);
    gr.addColorStop(0, 'rgba(60,68,80,0.22)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.28)'); gr.addColorStop(0.65, 'rgba(130,140,152,0.12)'); gr.addColorStop(1, 'rgba(50,56,66,0.25)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
    for (let y = 0; y < 256; y += 6) { g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(0, y, 128, 2); }
    return c;
  }

  function certificateTex() {
    const [c, g] = cv(768, 512);
    g.fillStyle = '#fdf4de'; g.fillRect(0, 0, 768, 512);
    // parchment warmth vignette
    const gr = g.createRadialGradient(384, 256, 80, 384, 256, 460);
    gr.addColorStop(0, 'rgba(255,250,235,0.3)'); gr.addColorStop(1, 'rgba(196,162,108,0.28)');
    g.fillStyle = gr; g.fillRect(0, 0, 768, 512);
    // double ornate border
    g.strokeStyle = '#9c742e'; g.lineWidth = 10; g.strokeRect(20, 20, 728, 472);
    g.strokeStyle = '#332946'; g.lineWidth = 3; g.strokeRect(36, 36, 696, 440);
    // header & title
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#8b2936'; g.font = 'bold 34px Georgia, serif'; g.fillText('EDISI ASLI • 2019', 384, 92);
    g.fillStyle = '#241e38'; g.font = 'bold 74px Georgia, serif'; g.fillText('SERTIFIKAT', 384, 178);
    g.fillStyle = '#3d3356'; g.font = 'bold 54px Georgia, serif'; g.fillText('COMEDIAN', 384, 258);
    // fine decorative lines
    g.strokeStyle = '#9c742e'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(140, 310); g.lineTo(628, 310); g.stroke();
    g.fillStyle = '#5c4e66'; g.font = 'bold 26px Georgia, serif'; g.fillText('HAK PASANG & GANTI BUAH', 384, 354);
    // red wax seal + ribbon
    g.fillStyle = '#b42d3a';
    g.beginPath(); g.moveTo(598, 405); g.lineTo(582, 468); g.lineTo(612, 452); g.lineTo(642, 468); g.lineTo(626, 405); g.fill();
    g.fillStyle = '#d89f38'; g.beginPath(); g.arc(612, 396, 38, 0, 7); g.fill();
    g.fillStyle = '#b42d3a'; g.beginPath(); g.arc(612, 396, 28, 0, 7); g.fill();
    g.fillStyle = '#ffe9b2'; g.font = 'bold 24px Georgia, serif'; g.fillText('★', 612, 398);
    // signature squiggle
    g.strokeStyle = '#2d2642'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(118, 424); g.bezierCurveTo(160, 386, 195, 444, 240, 410); g.bezierCurveTo(275, 390, 305, 434, 348, 412); g.stroke();
    return c;
  }

  function stepRepeatTex() {
    const [c, g] = cv(1024, 512);
    g.fillStyle = '#22416d'; g.fillRect(0, 0, 1024, 512);
    // diagonal subtle stripes
    g.strokeStyle = 'rgba(135,190,242,0.10)'; g.lineWidth = 10;
    for (let i = -512; i < 1536; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 512, 512); g.stroke(); }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const tags = ['HONG KONG', 'PRESS • 2024', 'MEDIA ROOM', 'LIVE EVENT'];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const x = col * 256 + (row % 2 ? 128 : 64), y = row * 128 + 64;
        g.fillStyle = 'rgba(220,235,255,0.16)';
        g.font = 'bold 26px sans-serif';
        g.fillText(tags[(row + col) % tags.length], x, y);
        g.fillStyle = 'rgba(235,196,112,0.22)';
        g.fillRect(x - 32, y + 20, 64, 3);
      }
    }
    return c;
  }

  // ---------- shared materials ----------
  const galWallMat = toon({ map: P.tex(galleryPlasterTex(23)) });
  const galFloorMat = toon({ map: P.tex(galleryTileTex(31)) });
  const galTrimMat = matte('#533a35');
  const galCreamMat = matte('#f6ecdc');
  const woodWalnut = toon({ map: P.tex(P.planks(17)), color: '#865341' });
  const woodTeak = toon({ map: P.tex(P.beam(42, [28, 46, 46])), color: '#c48d59' });
  const woodDark = toon({ map: P.tex(P.beam(55, [22, 34, 24])), color: '#5c3934' });
  const auctionWallMat = toon({ map: P.tex(damaskTex(94, '#5a3a6b', 'rgba(155,112,182,0.45)', 'rgba(215,176,228,0.28)', 'rgba(54,26,68,0.45)')) });
  const auctionInsetMat = toon({ map: P.tex(damaskTex(99, '#6d487f', 'rgba(185,142,208,0.42)', 'rgba(236,198,242,0.26)', 'rgba(72,38,88,0.35)')) });
  const hkWallMat = toon({ map: P.tex(hkAcousticTex(63)) });
  const hkStepMat = toon({ map: P.tex(stepRepeatTex()) });
  const hkDrapeMat = toon({ map: P.tex(drapeTex('#1e385f', '#122442', '#355c91')) });
  const aucDrapeMat = toon({ map: P.tex(drapeTex('#7e253e', '#4d1424', '#a83c58')) });
  const aucCarpetMat = toon({ map: P.tex(carpetTex('#8e2438', '#d7a84a', '#f7df99')) });
  const hkCarpetMat = toon({ map: P.tex(carpetTex('#213d68', '#c8a355', '#689ad1')) });
  const metal = matte('#353e56');
  const steel = matte('#9aa9be');
  const bronze = matte('#ad8154');
  const gold = matte('#e5b852');
  const brass = matte('#d8a644');
  const yellow = matte('#ffde34');
  const flesh = matte('#fff1bd');
  const velvetRed = matte('#9c2438');
  const trimDark = matte('#1a223d');
  const lampWarm = new G.MeshBasicMaterial({ color: '#fff1c4' });
  const liveRed = new G.MeshBasicMaterial({ color: '#ff3b47' });
  const tapeMat = toon({ map: P.tex(tapeTex()) });
  const leafMat = matte('#3b8a58');
  const leafDark = matte('#2a6842');
  const artMats = [0, 1, 2].map((v) => new G.MeshBasicMaterial({ map: P.tex(abstractArtTex(v)) }));

  const sets = [], props = [];
  let g;
  const b = (w, h, d, x, y, z, m, p = g, t = 2) => add(tbox(w, h, d, t), m, x, y, z, p);
  const grp = (x, y, z, p = g) => { const o = new G.Group(); o.position.set(x, y, z); p.add(o); return o; };

  function label(lines, w, h, x, y, z, bg = '#1e2742', fg = '#ffefc8', border = '#e0b354', parent = g) {
    const cw = 1024, ch = Math.max(160, Math.round(cw * h / w));
    const [c, a] = cv(cw, ch);
    a.fillStyle = bg; a.fillRect(0, 0, cw, ch);
    // subtle top-to-bottom sheen so signs never look flat plastic
    const sheen = a.createLinearGradient(0, 0, 0, ch);
    sheen.addColorStop(0, 'rgba(255,255,255,0.09)'); sheen.addColorStop(1, 'rgba(0,0,0,0.16)');
    a.fillStyle = sheen; a.fillRect(0, 0, cw, ch);
    // double decorative border + corner studs
    a.strokeStyle = border; a.lineWidth = Math.max(8, Math.round(ch * 0.04));
    a.strokeRect(14, 14, cw - 28, ch - 28);
    a.strokeStyle = fg; a.globalAlpha = 0.45; a.lineWidth = 3;
    a.strokeRect(28, 28, cw - 56, ch - 56);
    a.globalAlpha = 1;
    a.fillStyle = border;
    for (const sx of [38, cw - 38]) for (const sy of [38, ch - 38]) { a.beginPath(); a.arc(sx, sy, 6, 0, 7); a.fill(); }
    // auto-fit typography with guaranteed horizontal & vertical margins
    a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillStyle = fg;
    const padX = cw * 0.80, usableH = ch * 0.72;
    let s = Math.min(usableH / (lines.length * 1.15), 145);
    a.font = `bold ${s}px Georgia, serif`;
    const maxW = Math.max(...lines.map((l) => a.measureText(l).width));
    if (maxW > padX) s *= padX / maxW;
    a.font = `bold ${s}px Georgia, serif`;
    const stepY = usableH / lines.length;
    const startY = ch / 2 - (lines.length - 1) * stepY / 2;
    lines.forEach((l, i) => a.fillText(l, cw / 2, startY + i * stepY));
    // 3D backing board behind the label face for crisp inked silhouette
    const o = grp(x, y, z, parent);
    add(box(w + 0.04, h + 0.04, 0.045), matte('#28253a'), 0, 0, -0.025, o);
    add(new G.PlaneGeometry(w, h), new G.MeshBasicMaterial({ map: P.tex(c) }), 0, 0, 0.002, o, { cast: false });
    return o;
  }

  function paddle(num, x, y, z, col = '#fff0c7') {
    const o = grp(x, y, z);
    // wooden handle
    add(new G.CylinderGeometry(0.018, 0.022, 0.34, 8), woodWalnut, 0, -0.28, 0, o);
    // paddle face with bold auto-fitted number
    const [c, a] = cv(256, 256);
    a.fillStyle = col; a.fillRect(0, 0, 256, 256);
    a.strokeStyle = '#2a2240'; a.lineWidth = 14; a.strokeRect(14, 14, 228, 228);
    a.strokeStyle = '#c89238'; a.lineWidth = 4; a.strokeRect(28, 28, 200, 200);
    a.fillStyle = '#221c38'; a.textAlign = 'center'; a.textBaseline = 'middle';
    a.font = 'bold 138px Georgia, serif'; a.fillText(num, 128, 134);
    add(box(0.32, 0.34, 0.032), matte('#2b243f'), 0, 0, -0.01, o);
    add(new G.PlaneGeometry(0.29, 0.31), new G.MeshBasicMaterial({ map: P.tex(c) }), 0, 0, 0.008, o, { cast: false });
    return o;
  }

  function fruit(x, y, z, peeled = false, size = 1, parent = g) {
    const o = grp(x, y, z, parent);
    const pts = [];
    for (let j = 0; j <= 20; j++) {
      const a = -1.09 + 2.18 * j / 20;
      pts.push(new G.Vector3(0.39 * Math.sin(a), 0.36 * (1 - Math.cos(a)), 0));
    }
    const path = new G.CatmullRomCurve3(pts);
    const geo = new G.TubeGeometry(path, 24, 0.09, 10);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const j = Math.floor(i / 11), t = j / 24, v = path.getPointAt(t), s = 0.38 + 0.62 * Math.sin(Math.PI * t) ** 0.55;
      p.setXYZ(i, v.x + (p.getX(i) - v.x) * s, v.y + (p.getY(i) - v.y) * s, v.z + (p.getZ(i) - v.z) * s);
    }
    geo.computeVertexNormals();
    add(geo, peeled ? flesh : yellow, 0, 0, 0, o);
    if (peeled) {
      for (let j = 0; j < 3; j++) {
        const s = j - 1;
        const c = new G.CatmullRomCurve3([
          new G.Vector3(-0.18, 0.02, 0),
          new G.Vector3(-0.25, -0.15, s * 0.09),
          new G.Vector3(-0.12 + s * 0.16, -0.25, s * 0.12),
        ]);
        add(new G.TubeGeometry(c, 10, 0.034, 7), yellow, 0, 0, 0, o);
      }
    } else {
      const tip = add(new G.CylinderGeometry(0.021, 0.038, 0.135, 7), matte('#7c5e2c'), 0.37, 0.22, 0, o);
      tip.rotation.z = -0.43;
      const nub = add(new G.SphereGeometry(0.028, 7, 6), matte('#543e20'), -0.34, 0.21, 0, o);
      nub.scale.set(1, 0.8, 1);
    }
    o.scale.setScalar(size);
    return o;
  }

  function addSconce(x, y, z, frameMat, glowMat = lampWarm) {
    b(0.16, 0.42, 0.08, x, y, z, frameMat);
    add(new G.CylinderGeometry(0.065, 0.085, 0.22, 10), glowMat, x, y + 0.05, z + 0.09, g, { cast: false });
    b(0.20, 0.038, 0.18, x, y - 0.08, z + 0.07, frameMat);
    b(0.15, 0.03, 0.15, x, y + 0.17, z + 0.07, frameMat);
  }

  function addPlant(x, z) {
    const o = grp(x, 0, z);
    add(new G.CylinderGeometry(0.22, 0.16, 0.44, 12), matte('#d8cfc2'), 0, 0.22, 0, o);
    add(new G.CylinderGeometry(0.24, 0.23, 0.05, 12), brass, 0, 0.44, 0, o);
    add(new G.CylinderGeometry(0.18, 0.18, 0.04, 10), woodDark, 0, 0.43, 0, o);
    for (let k = 0; k < 7; k++) {
      const a = k * 0.92 + 0.2, tilt = 0.28 + (k % 3) * 0.16, h = 0.55 + (k % 2) * 0.22;
      const stem = grp(0, 0.44, 0, o);
      stem.rotation.set(Math.cos(a) * tilt, a, Math.sin(a) * tilt);
      add(new G.CylinderGeometry(0.012, 0.018, h, 6), leafDark, 0, h / 2, 0, stem);
      const leaf = add(new G.SphereGeometry(0.14, 8, 6), k % 2 ? leafMat : leafDark, 0, h + 0.05, 0.05, stem);
      leaf.scale.set(0.75, 1.45, 0.22);
    }
    return o;
  }

  function addStanchion(x1, x2, z) {
    for (const x of [x1, x2]) {
      add(new G.CylinderGeometry(0.14, 0.16, 0.05, 14), brass, x, 0.025, z, g);
      add(new G.CylinderGeometry(0.028, 0.032, 0.86, 10), brass, x, 0.46, z, g);
      add(new G.SphereGeometry(0.055, 10, 8), gold, x, 0.91, z, g);
    }
    const mid = (x1 + x2) / 2;
    const curve = new G.CatmullRomCurve3([
      new G.Vector3(x1, 0.82, z),
      new G.Vector3(mid, 0.62, z + 0.04),
      new G.Vector3(x2, 0.82, z),
    ]);
    return add(new G.TubeGeometry(curve, 18, 0.024, 8), velvetRed, 0, 0, 0, g);
  }

  // ---------- build all 8 shots ----------
  for (let i = 0; i < 8; i++) {
    g = new G.Group();
    scene.add(g);
    sets.push(g);
    const gal = [0, 1, 2, 5].includes(i);
    const auction = i === 3 || i === 4;
    const q = { motes: [] };
    props.push(q);

    // floor & main backdrop wall
    b(18, 0.2, 18, 0, -0.1, -2, gal ? galFloorMat : woodWalnut, g, gal ? 1.8 : 2.2);
    b(16, 6.4, 0.3, 0, 3.1, -3.1, gal ? galWallMat : auction ? auctionWallMat : hkWallMat, g, gal ? 2.4 : auction ? 1.6 : 1.5);
    // side return walls so wide pans never hit empty void
    for (const s of [-1, 1]) {
      b(0.3, 6.4, 10, s * 4.4, 3.1, 1.5, gal ? galWallMat : auction ? auctionWallMat : hkWallMat, g, 1.8);
    }

    if (gal) {
      // ----- GALLERY ARCHITECTURE -----
      b(16, 0.20, 0.16, 0, 0.10, -2.90, galTrimMat);
      b(16, 0.06, 0.10, 0, 1.04, -2.92, galTrimMat);
      b(16, 0.22, 0.26, 0, 4.08, -2.86, galCreamMat);
      b(16, 0.07, 0.16, 0, 3.92, -2.88, galTrimMat);
      // wainscoting panels along lower wall
      for (let k = -3; k <= 3; k++) {
        b(1.12, 0.66, 0.05, k * 1.26, 0.58, -2.93, galCreamMat);
      }
      // fluted architectural pilasters visible INSIDE 9:16 frame (±1.12) & outer (±2.38)
      for (const x of [-2.38, -1.12, 1.12, 2.38]) {
        b(0.18, 3.95, 0.20, x, 2.02, -2.88, galCreamMat);
        b(0.28, 0.22, 0.28, x, 0.18, -2.84, galTrimMat);
        b(0.28, 0.16, 0.28, x, 3.88, -2.84, galCreamMat);
      }
      // overhead museum track lighting rail + 4 angled spotlights
      b(5.4, 0.05, 0.06, 0, 3.74, -1.72, trimDark);
      for (const lx of [-1.45, -0.45, 0.45, 1.45]) {
        const spot = grp(lx, 3.64, -1.72);
        spot.rotation.set(0.55, 0, lx * -0.18);
        add(new G.CylinderGeometry(0.055, 0.065, 0.19, 10), trimDark, 0, 0, 0, spot);
        add(new G.CircleGeometry(0.05, 10), lampWarm, 0, -0.098, 0, spot, { cast: false }).rotation.x = Math.PI / 2;
      }
      // flanking modern artworks visible on edges of wide/pan shots
      for (const [ax, artIdx] of [[-1.74, 0], [1.74, 1]]) {
        b(0.84, 1.04, 0.07, ax, 2.15, -2.90, woodWalnut);
        add(new G.PlaneGeometry(0.72, 0.90), artMats[artIdx], ax, 2.15, -2.86, g, { cast: false });
        b(0.26, 0.09, 0.03, ax, 1.50, -2.91, galCreamMat);
      }
      // museum velvet rope stanchions & corner props
      addStanchion(-0.76, 1.12, -1.86);
      addPlant(1.36, -2.26);
      // left gallery info/catalog pedestal
      b(0.46, 0.86, 0.36, -1.36, 0.43, -2.22, galCreamMat);
      b(0.52, 0.06, 0.42, -1.36, 0.89, -2.22, galTrimMat);
      for (let j = 0; j < 3; j++) b(0.28, 0.032, 0.22, -1.36 + j * 0.02, 0.94 + j * 0.035, -2.22, j === 1 ? matte('#178e85') : galCreamMat);

      // hero wall display panel + taped banana
      b(1.48, 1.34, 0.10, 0.18, 2.04, -2.88, galTrimMat);
      b(1.38, 1.24, 0.12, 0.18, 2.04, -2.84, matte('#f2e6d3'));
      q.wallfruit = fruit(0.18, 2.02, -2.70, false, 1.06);
      q.wallfruit.rotation.z = 0.22;
      q.tape = b(0.18, 0.72, 0.035, 0.19, 2.07, -2.56, tapeMat, g, 0.5);
      q.tape.rotation.z = -0.52;
      label(['LOT • COMEDIAN'], 0.84, 0.21, 0.18, 1.22, -2.82, '#f5e7c8', '#33293f', '#a78349');

      // top architectural header (auto-fit, never cropped; slightly higher on Shot 0 to clear hero price sign)
      label(
        i === 5 ? ['PETUNJUK PEMASANGAN', 'BUAH BISA DIGANTI'] : ['COMEDIAN', 'MIAMI • 2019'],
        i === 5 ? 1.82 : 1.76,
        0.46,
        0.06,
        i === 0 ? 3.30 : 3.16,
        -2.80
      );

      if (i === 0) {
        // Hook: floating banana cleanly between price tag and characters, zero overlap with header or faces
        q.hero = fruit(0.24, 1.88, 0.92, false, 1.02);
        q.price = label(['US$6,2 JUTA'], 1.06, 0.28, 0.02, 2.34, 0.36, '#222b49', '#ffe89c', '#e6b84a');
      }
      if (i === 5) {
        // Curator display table + rich Certificate of Authenticity floating cleanly ABOVE all faces + replacement banana
        const tbl = grp(0.22, 0, 0.34);
        b(1.16, 0.72, 0.54, 0, 0.36, 0, woodWalnut, tbl);
        b(1.24, 0.07, 0.60, 0, 0.75, 0, brass, tbl);
        b(0.92, 0.03, 0.62, 0, 0.795, 0, velvetRed, tbl);
        // ornate certificate board floated high above characters' heads (below top header)
        const cert = grp(0.18, 1.94, 0.14);
        add(box(0.84, 0.54, 0.035), gold, 0, 0, -0.015, cert);
        add(new G.PlaneGeometry(0.80, 0.50), new G.MeshBasicMaterial({ map: P.tex(certificateTex()) }), 0, 0, 0.006, cert, { cast: false });
        cert.scale.setScalar(0.92);
        q.paper = cert;
        // porcelain tray + fresh replacement banana on foreground curator table
        add(new G.CylinderGeometry(0.28, 0.24, 0.04, 16), galCreamMat, 0.46, 0.82, 0.42, g);
        q.replacement = fruit(0.44, 0.92, 0.44, false, 0.72);
      }

      // subtle un-outlined warm dust motes high near museum spotlights (never look like black bugs)
      for (let m = 0; m < 6; m++) {
        const mote = add(new G.SphereGeometry(0.016, 6, 5), lampWarm, -0.85 + m * 0.34, 2.55 + (m % 3) * 0.34, -1.6 + (m % 2) * 0.5, g, { cast: false });
        mote.userData.ndSkip = true;
        q.motes.push({ mesh: mote, x: mote.position.x, y: mote.position.y, z: mote.position.z, ph: m * 1.1 });
      }
    } else if (auction) {
      // ----- SOTHEBY'S AUCTION HALL ARCHITECTURE -----
      // royal crimson aisle carpet runner
      add(new G.PlaneGeometry(2.1, 8.2), aucCarpetMat, 0.05, 0.012, 0.3, g, { cast: false }).rotation.x = -Math.PI / 2;
      // baseboard, dado chair rail, upper frieze, crown cornice
      b(16, 0.22, 0.18, 0, 0.11, -2.90, woodDark);
      b(16, 0.07, 0.14, 0, 1.04, -2.89, bronze);
      b(16, 0.08, 0.14, 0, 3.66, -2.89, bronze);
      b(16, 0.24, 0.28, 0, 4.08, -2.84, woodDark);
      b(16, 0.06, 0.22, 0, 3.92, -2.82, gold);

      // architectural paneled bays INSIDE 9:16 frame (x = -2.56, -1.28, 0, 1.28, 2.56)
      for (let k = -2; k <= 2; k++) {
        const x = k * 1.28;
        // upper framed inset bay
        b(1.06, 2.34, 0.06, x, 2.35, -2.92, bronze, g, 1.4);
        b(0.96, 2.22, 0.075, x, 2.35, -2.885, auctionInsetMat, g, 1.4);
        // lower wood wainscot panel
        b(1.04, 0.66, 0.08, x, 0.58, -2.90, woodDark);
        b(0.92, 0.54, 0.095, x, 0.58, -2.88, bronze);
        b(0.84, 0.46, 0.105, x, 0.58, -2.865, woodWalnut);
      }
      // fluted mahogany & brass pilasters between bays
      for (const px of [-1.92, -0.64, 0.64, 1.92]) {
        b(0.16, 3.88, 0.18, px, 1.98, -2.86, woodDark);
        b(0.05, 3.60, 0.21, px, 2.00, -2.85, bronze);
        b(0.24, 0.14, 0.24, px, 3.76, -2.83, gold);
      }
      // warm glowing brass wall sconces INSIDE frame at x = ±0.64 & ±1.92
      for (const sx of [-1.92, -0.64, 0.64, 1.92]) addSconce(sx, 2.12, -2.76, gold);

      // lush burgundy velvet side draperies with gold tiebacks framing the hall
      for (const side of [-1, 1]) {
        b(0.46, 4.0, 0.26, side * 1.72, 2.02, -2.62, aucDrapeMat, g, 1.2);
        b(0.50, 0.08, 0.30, side * 1.72, 1.48, -2.60, gold);
      }
      // framed art lot previews in flanking bays (x = ±1.28)
      b(0.68, 0.78, 0.06, -1.28, 2.05, -2.81, gold);
      add(new G.PlaneGeometry(0.58, 0.68), artMats[2], -1.28, 2.05, -2.775, g, { cast: false });
      b(0.68, 0.78, 0.06, 1.28, 2.05, -2.81, gold);
      add(new G.PlaneGeometry(0.58, 0.68), artMats[1], 1.28, 2.05, -2.775, g, { cast: false });

      // overhead brass chandelier ring peeking near top of wide shots
      const chand = grp(0, 4.18, -0.85);
      add(new G.TorusGeometry(0.62, 0.032, 8, 24), gold, 0, 0, 0, chand).rotation.x = Math.PI / 2;
      for (let c = 0; c < 6; c++) {
        const a = c * Math.PI / 3;
        add(new G.CylinderGeometry(0.03, 0.035, 0.16, 8), lampWarm, Math.cos(a) * 0.62, 0.09, Math.sin(a) * 0.62, chand, { cast: false });
      }

      // side mahogany auction sideboards with stacked catalogs (visible in wide framing)
      for (const side of [-1, 1]) {
        const x = side * 1.48;
        b(0.54, 0.78, 0.42, x, 0.39, -1.78, woodDark);
        b(0.60, 0.06, 0.48, x, 0.80, -1.78, bronze);
        for (let j = 0; j < 3; j++) b(0.36 - j * 0.04, 0.04, 0.26, x, 0.85 + j * 0.042, -1.78, j === 1 ? velvetRed : matte('#f2e2be'));
      }
      // foreground velvet auction chair corners (Layer G parallax)
      for (const side of [-1, 1]) {
        b(0.46, 0.62, 0.09, side * 1.05, 0.34, 1.72, velvetRed);
        b(0.50, 0.06, 0.11, side * 1.05, 0.66, 1.72, gold);
      }

      // TWO CLEANLY SEPARATED SIGNS — ZERO OVERLAP!
      // 1) Top saleroom header
      label(['SOTHEBY’S', 'NEW YORK • 2024'], 1.78, 0.44, 0.0, 3.24, -2.72, '#1d1c36', '#ffe9b2', '#e0b354');
      // 2) Auction digital lot/price board well BELOW the header
      q.price = label(
        i === 4 ? ['US$6,2 JUTA'] : ['LOT • B-01'],
        1.48,
        0.38,
        0.0,
        2.54,
        -2.66,
        i === 4 ? '#521b33' : '#182442',
        i === 4 ? '#ffe985' : '#e6f2ff',
        '#e6b84a'
      );

      // Detailed multi-tiered auctioneer rostrum (narrowed so flanking bidders stay 100% visible)
      const pod = grp(0.06, 0, 0.42);
      b(0.88, 1.06, 0.56, 0, 0.53, 0, woodWalnut, pod);
      b(0.72, 0.82, 0.60, 0, 0.53, 0, woodDark, pod);
      b(1.02, 0.10, 0.68, 0, 1.11, 0, gold, pod);
      b(0.96, 0.06, 0.62, 0, 0.05, 0, bronze, pod);
      label(['LELANG'], 0.68, 0.21, 0, 0.78, 0.31, '#1f2342', '#ffefc6', '#e0b354', pod);
      // auctioneer gooseneck mic & red catalog book on podium
      const micCurve = new G.CatmullRomCurve3([new G.Vector3(-0.36, 1.16, 0.08), new G.Vector3(-0.38, 1.36, 0.00), new G.Vector3(-0.26, 1.41, -0.09)]);
      add(new G.TubeGeometry(micCurve, 12, 0.012, 6), metal, 0, 0, 0, pod);
      add(new G.SphereGeometry(0.030, 8, 6), trimDark, -0.24, 1.41, -0.10, pod);
      b(0.22, 0.04, 0.16, -0.30, 1.18, 0.14, velvetRed, pod);
      // striking block on left-center + compact animated gavel (zero collision with banana on right)
      add(new G.CylinderGeometry(0.10, 0.11, 0.05, 12), woodDark, -0.08, 1.18, 0.14, pod);
      q.gavel = grp(-0.32, 1.22, 0.56);
      add(new G.CylinderGeometry(0.024, 0.028, 0.32, 9), woodWalnut, 0, 0.16, 0, q.gavel);
      const gHead = add(new G.CylinderGeometry(0.064, 0.064, 0.18, 12), gold, 0, 0.32, 0, q.gavel);
      gHead.rotation.z = Math.PI / 2;

      if (i === 3) {
        // paddles positioned cleanly beside raised hands, never crossing bidders' faces
        q.paddle = paddle('24', 0.92, 1.92, -0.44, '#fff0c7');
        q.paddle2 = paddle('07', -0.96, 1.78, -0.48, '#f6d8dc');
      } else {
        // ripening banana on velvet display pad on right half of podium, clear of gavel & right bidder's face
        b(0.34, 0.05, 0.24, 0.30, 1.18, 0.54, velvetRed);
        q.old = fruit(0.30, 1.25, 0.55, false, 0.62);
        // organic scattered ripening speckles (varied position & size, not a robotic straight row)
        const spots = [
          [-0.20, 0.07, 0.068, 0.014], [-0.11, 0.01, 0.076, 0.019], [-0.04, 0.045, 0.078, 0.013],
          [0.03, 0.00, 0.078, 0.021], [0.10, 0.038, 0.075, 0.015], [0.16, 0.018, 0.071, 0.017],
          [0.23, 0.078, 0.064, 0.013], [-0.15, 0.05, 0.072, 0.011], [0.08, 0.065, 0.072, 0.011],
        ];
        for (const [sx, sy, sz, sr] of spots) {
          const sp = add(new G.SphereGeometry(sr, 7, 5), matte('#6d411f'), sx, sy, sz, q.old);
          sp.scale.set(1.2, 0.78, 0.55);
        }
      }
      // subtle un-outlined golden ambient glints high in the chandelier light (never like dark specks on faces)
      for (let m = 0; m < 6; m++) {
        const mote = add(new G.SphereGeometry(0.018, 6, 5), gold, -0.82 + m * 0.33, 2.75 + (m % 3) * 0.32, -1.2 + (m % 2) * 0.6, g, { cast: false });
        mote.userData.ndSkip = true;
        q.motes.push({ mesh: mote, x: mote.position.x, y: mote.position.y, z: mote.position.z, ph: m * 0.9 });
      }
    } else {
      // ----- HONG KONG PRESS CONFERENCE ARCHITECTURE -----
      // luxury hotel navy-and-gold conference rug
      add(new G.PlaneGeometry(2.8, 7.6), hkCarpetMat, 0, 0.012, 0.2, g, { cast: false }).rotation.x = -Math.PI / 2;
      // architectural trims: dark baseboard, brushed steel dado, champagne-gold cornice
      b(16, 0.20, 0.16, 0, 0.10, -2.90, trimDark);
      b(16, 0.06, 0.12, 0, 1.02, -2.89, steel);
      b(16, 0.08, 0.12, 0, 3.64, -2.89, brass);
      b(16, 0.22, 0.26, 0, 4.02, -2.84, trimDark);

      // center step-and-repeat media backdrop framed with brushed brass & vertical LED light bars
      b(2.04, 2.52, 0.08, 0, 2.32, -2.92, brass);
      add(new G.PlaneGeometry(1.94, 2.42), hkStepMat, 0, 2.32, -2.875, g, { cast: false });
      for (const lx of [-0.99, 0.99]) {
        b(0.036, 2.42, 0.06, lx, 2.32, -2.85, lampWarm);
      }

      // warm vertical TEAK WOOD-SLAT architectural accent panels flanking the center (x = ±1.32) — breaks up navy expanse!
      for (const side of [-1, 1]) {
        const cx = side * 1.34;
        b(0.56, 2.56, 0.06, cx, 2.32, -2.93, trimDark);
        for (let s = -2; s <= 2; s++) {
          b(0.068, 2.48, 0.10, cx + s * 0.105, 2.32, -2.88, woodTeak, g, 1.0);
        }
        // glowing wall sconce mounted beside the wood slats
        addSconce(side * 1.04, 2.28, -2.78, steel);
        // flanking hotel navy drapes at outer edges
        b(0.46, 3.9, 0.24, side * 1.88, 1.98, -2.68, hkDrapeMat, g, 1.2);
        // studio softbox lighting stand peeking in back corners
        const sb = grp(side * 1.42, 0, -1.78);
        add(new G.CylinderGeometry(0.022, 0.028, 2.15, 8), trimDark, 0, 1.08, 0, sb);
        for (let l = 0; l < 3; l++) {
          const leg = add(new G.CylinderGeometry(0.015, 0.015, 0.62, 6), trimDark, Math.cos(l * 2.1) * 0.16, 0.25, Math.sin(l * 2.1) * 0.16, sb);
          leg.rotation.z = Math.cos(l * 2.1) * -0.45;
        }
        const hood = grp(0, 2.18, 0.04, sb);
        hood.rotation.set(0.2, -side * 0.45, 0);
        b(0.44, 0.34, 0.18, 0, 0, 0, trimDark, hood);
        add(new G.PlaneGeometry(0.38, 0.28), lampWarm, 0, 0, 0.095, hood, { cast: false });
      }
      // lower acoustic navy wall panels
      for (let k = -2; k <= 2; k++) b(1.02, 0.64, 0.07, k * 1.18, 0.56, -2.89, matte('#1b3459'));

      // main press conference banner (clean margins in every HK shot)
      label(['HONG KONG', '29 NOVEMBER 2024'], 1.82, 0.44, 0.0, 3.12, -2.72, '#142646', '#ffefc6', '#e0b354');
      // broadcast LIVE tally badge on wall (single glowing red dot on left, no double bullet)
      const liveGrp = grp(0.60, 2.62, -2.72);
      label(['   LIVE'], 0.44, 0.15, 0, 0, 0, '#9e1f2f', '#ffffff', '#ff9aa2', liveGrp);
      q.live = add(new G.SphereGeometry(0.028, 8, 6), liveRed, -0.12, 0, 0.022, liveGrp, { cast: false });
      q.live.userData.ndSkip = true;

      // Draped press conference table in front of Justin
      const ptbl = grp(0, 0, 0.34);
      b(2.20, 0.84, 0.56, 0, 0.42, 0, hkDrapeMat, ptbl, 1.0);
      b(2.26, 0.06, 0.60, 0, 0.86, 0, brass, ptbl);
      b(0.86, 0.86, 0.58, 0, 0.43, 0, matte('#19335c'), ptbl);
      b(0.88, 0.05, 0.61, 0, 0.87, 0, gold, ptbl);
      // tabletop nameplate, water glass, porcelain plate
      label(['JUSTIN SUN'], 0.64, 0.15, 0, 0.94, 0.28, '#f8f2e4', '#1b2847', '#c89e48', ptbl);
      add(new G.CylinderGeometry(0.042, 0.034, 0.14, 10), matte('#bfe2ff'), -0.46, 0.96, 0.06, ptbl);
      add(new G.CylinderGeometry(0.18, 0.15, 0.03, 14), matte('#f7f2e8'), 0.44, 0.90, 0.04, ptbl);

      // 5 detailed foreground reporter microphones with colorful windscreens & branded mic flags (Layer G parallax)
      const micSpecs = [
        [-0.78, 1.56, 0.66, '#c83b4d', 'NEWS'],
        [-0.38, 1.44, 0.78, '#1f8a88', 'LIVE'],
        [0.04, 1.62, 0.62, '#323a52', 'HK'],
        [0.42, 1.46, 0.76, '#d99a32', 'TV'],
        [0.78, 1.58, 0.68, '#87447c', 'PERS'],
      ];
      micSpecs.forEach(([mx, mz, mh, wCol, tag], idx) => {
        const mGrp = grp(mx, 0, mz);
        mGrp.rotation.z = (idx - 2) * 0.11;
        b(0.034, mh, 0.034, 0, mh / 2, 0, metal, mGrp);
        const head = add(new G.SphereGeometry(0.095, 12, 10), matte(wCol), 0, mh + 0.10, 0, mGrp);
        head.scale.set(0.68, 1.28, 0.72);
        // 3D branded mic flag cube with label
        label([tag], 0.16, 0.11, 0, mh - 0.04, 0.065, '#f8f3e8', '#1b233e', wCol, mGrp);
      });

      // Justin's held banana (cleanly positioned near hand -> mouth, NEVER over eyes/forehead!)
      q.hand = fruit(0.28, 1.24, 0.24, false, 0.50);
      q.peel = fruit(0.28, 1.24, 0.24, true, 0.50);

      // subtle un-outlined warm camera-flash glints near upper softboxes & stage corners (never over faces!)
      const glintCoords = [[-1.15, 2.75, -1.6], [1.18, 2.72, -1.55], [-0.88, 3.35, -2.2], [0.92, 3.32, -2.15]];
      glintCoords.forEach(([gx, gy, gz], m) => {
        const mote = add(new G.SphereGeometry(0.026, 8, 6), lampWarm, gx, gy, gz, g, { cast: false });
        mote.userData.ndSkip = true;
        q.motes.push({ mesh: mote, x: gx, y: gy, z: gz, ph: m * 1.4, flash: true });
      });
    }
  }

  const cl = (x) => Math.max(0, Math.min(1, x));

  return ({ i, u, t }) => {
    sets.forEach((s, j) => { s.visible = i === j; });
    const q = props[i];

    // animate subtle living environment 3D motes / press flashes
    q.motes.forEach((m) => {
      if (m.flash) {
        const pulse = Math.max(0, Math.sin(t * 5.2 + m.ph) ** 14);
        m.mesh.scale.setScalar(0.35 + pulse * 1.65);
        m.mesh.rotation.y = t * 2.1 + m.ph;
      } else {
        m.mesh.position.set(m.x + 0.08 * Math.sin(t * 0.9 + m.ph), m.y + 0.10 * Math.cos(t * 1.1 + m.ph), m.z);
        m.mesh.rotation.set(t + m.ph, t * 1.3, 0);
      }
    });

    if (q.hero) {
      q.hero.position.set(0.24 - 0.06 * cl(u * 0.5), 1.88 + 0.06 * Math.sin(u * 1.9), 0.94 - 0.20 * cl(u * 0.6));
      q.hero.rotation.set(0.14 * Math.sin(u * 1.3), 0.34 * u, 0.14 + 0.08 * Math.sin(u * 1.7));
      q.hero.scale.setScalar(1.04 - 0.24 * cl((u - 0.5) * 0.55));
    }
    if (i === 1) {
      q.tape.position.x = 0.19 - 0.68 * (1 - cl((u - 0.65) * 0.72));
      q.tape.position.z = -2.56 + 0.72 * (1 - cl((u - 0.65) * 0.72));
      q.tape.rotation.z = -0.52 + 0.68 * (1 - cl(u * 0.42));
    }
    if (q.gavel) {
      q.gavel.rotation.z = i === 4 ? 0.10 - 1.55 * cl(u * 2.8) + 0.07 * Math.sin(17 * u) * Math.exp(-u * 3) : -0.35 + 0.20 * Math.sin(u * 2.1);
      q.price.scale.setScalar(i === 4 ? 0.86 + 0.14 * cl(u * 2.8) : 1);
    }
    if (q.paddle) {
      q.paddle.position.y = 1.76 + 0.44 * cl((u - 0.9) * 1.35);
      q.paddle.rotation.z = -0.06 + 0.10 * Math.sin(u * 2.4);
    }
    if (q.paddle2) {
      q.paddle2.position.y = 1.66 + 0.36 * cl((u - 1.7) * 1.2);
      q.paddle2.rotation.z = 0.06 - 0.09 * Math.sin(u * 2.1);
    }
    if (q.old) {
      q.old.rotation.z = 0.08 + 0.08 * Math.sin(u * 1.3);
    }
    if (q.paper) {
      const lift = cl((u - 0.3) * 0.95);
      q.paper.position.set(0.18 + 0.05 * Math.sin(u * 1.1), 1.96 + 0.16 * lift, 0.14 + 0.14 * lift);
      q.paper.rotation.y = 0.08 * Math.sin(u * 1.4);
      q.replacement.position.set(0.44 + 0.10 * Math.sin(u * 1.6), 0.92 + 0.03 * Math.sin(u * 2.2), 0.44);
    }
    if (q.live) {
      q.live.scale.setScalar(0.85 + 0.35 * Math.sin(t * 6.0));
    }
    if (q.hand) {
      const bite = i === 7 ? cl((u - 0.35) * 1.9) : 0;
      const lift = i === 6 ? cl(u * 0.45) : 1;
      for (const o of [q.hand, q.peel]) {
        o.position.set(
          0.30 - 0.16 * bite,
          1.20 + 0.06 * lift + 0.04 * bite,
          0.26 + 0.04 * Math.sin(u * 2)
        );
        // keep banana gently angled toward mouth so tip NEVER rises over Justin's eyes
        o.rotation.z = 0.20 + 0.16 * bite;
      }
      q.hand.visible = i === 6 && u < 2.8;
      q.peel.visible = !q.hand.visible && !(i === 7 && u > 1.55);
    }
  };
}
