/* =========================================================
   Pizza viva — desenha pizzas em SVG, ingrediente por ingrediente
   ========================================================= */
(function () {
  const RR = window.RR;

  /* ---------- aleatório com semente (mesmo sabor = mesma pizza) ---------- */
  function hash(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return h >>> 0;
  }
  function rng(seed) {
    let a = typeof seed === "number" ? seed : hash(String(seed));
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const f = n => Math.round(n * 10) / 10;

  /* forma orgânica fechada (para blobs, pedaços, queijo) */
  function blob(r, cx, cy, rMin, rMax, pts) {
    pts = pts || 7;
    const p = [];
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const rr = rMin + r() * (rMax - rMin);
      p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    return smooth(p);
  }
  function smooth(p) {
    const n = p.length;
    const mid = i => [(p[i][0] + p[(i + 1) % n][0]) / 2, (p[i][1] + p[(i + 1) % n][1]) / 2];
    let d = `M${f(mid(n - 1)[0])},${f(mid(n - 1)[1])}`;
    for (let i = 0; i < n; i++) {
      const m = mid(i);
      d += ` Q${f(p[i][0])},${f(p[i][1])} ${f(m[0])},${f(m[1])}`;
    }
    return d + "Z";
  }

  /* ---------- desenhos de cada ingrediente (centrados em 0,0) ---------- */
  const shine = (x, y, rx, ry, o) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o || 0.25}"/>`;

  const D = {
    calabresa: { n: 11, d: 34, draw: r => {
      let s = `<circle r="14.5" fill="#8f2924"/><circle r="12.5" fill="#c2453b"/>`;
      for (let i = 0; i < 7; i++) {
        const a = r() * 6.28, rr = r() * 9;
        s += `<circle cx="${f(Math.cos(a) * rr)}" cy="${f(Math.sin(a) * rr)}" r="${f(1 + r() * 1.2)}" fill="#f2c4b0"/>`;
      }
      return s + shine(-4, -6, 5, 2.4, 0.18);
    }},
    calabresa_picada: { n: 26, d: 16, draw: r =>
      `<path d="M-7,1 A7,7 0 0 1 7,1Z" fill="#c2453b" stroke="#8e2a24" stroke-width="1.3"/><circle cx="${f(r() * 4 - 2)}" cy="-2" r="1" fill="#f2c4b0"/>` },
    pepperoni: { n: 12, d: 34, draw: r => {
      let s = `<circle r="15" fill="#a82a22" stroke="#741912" stroke-width="2"/><circle r="10" fill="#8f1f19" opacity=".35"/>`;
      for (let i = 0; i < 6; i++) {
        const a = r() * 6.28, rr = r() * 10;
        s += `<circle cx="${f(Math.cos(a) * rr)}" cy="${f(Math.sin(a) * rr)}" r="1.1" fill="#5e140f"/>`;
      }
      return s + shine(-5, -6, 5, 2.2, 0.2);
    }},
    cebola: { n: 10, d: 26, draw: () =>
      `<path d="M-13,4 A13,13 0 0 1 13,4" fill="none" stroke="#f2e7f4" stroke-width="3.4" stroke-linecap="round"/>` +
      `<path d="M-8.5,4 A8.5,8.5 0 0 1 8.5,4" fill="none" stroke="#c99ad3" stroke-width="2.2" stroke-linecap="round" opacity=".9"/>` },
    azeitona: { n: 10, d: 28, draw: () =>
      `<circle r="7.5" fill="#24161d"/><circle r="3" fill="#5a3442"/>` + shine(-3, -3.6, 2.6, 1.3, 0.35) },
    azeitona_fatiada: { n: 16, d: 18, draw: () =>
      `<circle r="5" fill="none" stroke="#24161d" stroke-width="3.2"/>` + shine(-2, -4, 1.8, 0.8, 0.3) },
    presunto: { n: 10, d: 32, draw: () =>
      `<path d="M-13,-8 Q-5,-12 3,-8 T13,-7 L12,8 Q4,11 -4,8 T-13,8Z" fill="#f09ea2" stroke="#dd8287" stroke-width="1.2"/>` +
      `<path d="M-9,-2 Q0,-5 9,-1" stroke="#fdd3d5" stroke-width="2" fill="none" opacity=".85"/>` },
    presunto_picado: { n: 28, d: 14, draw: () =>
      `<rect x="-4" y="-4" width="8" height="8" rx="1.5" fill="#f09ea2" stroke="#dd8287" stroke-width="1"/>` },
    tomate: { n: 7, d: 46, draw: () => {
      let s = `<circle r="17" fill="#d42c1f"/><circle r="13.5" fill="#ee5a43"/>`;
      for (let k = 0; k < 4; k++) {
        const a = k * 90 + 45;
        s += `<ellipse cx="0" cy="-7.5" rx="3.6" ry="5" fill="#f7a85c" opacity=".8" transform="rotate(${a})"/>`;
      }
      return s + `<circle r="3" fill="#f47e60"/>` + shine(-6, -9, 5, 2, 0.25);
    }},
    tomate_seco: { n: 10, d: 28, draw: r =>
      `<path d="${blob(r, 0, 0, 7, 12, 7)}" fill="#8a1d18" stroke="#5e110d" stroke-width="1.3"/>` + shine(-3, -3, 3, 1.2, 0.2) },
    milho: { n: 34, d: 11, draw: () =>
      `<ellipse rx="3.6" ry="4.4" fill="#f4c21b" stroke="#d69c0b" stroke-width=".6"/><ellipse cx="-1" cy="-1.5" rx="1.4" ry="1.6" fill="#fff2a8" opacity=".85"/>` },
    catupiry: { n: 8, d: 36, draw: r =>
      `<path d="${blob(r, 0, 0, 10, 15, 8)}" fill="#fff8ea" stroke="#e7d4ab" stroke-width="2"/>` +
      `<path d="M-6,1 Q0,-6 6,0 Q1,5 -2,1" stroke="#eadcbc" fill="none" stroke-width="1.6"/>` + shine(-5, -6, 4, 1.8, 0.9) },
    pimenta: { n: 14, d: 20, draw: () =>
      `<circle r="5.5" fill="none" stroke="#d4221a" stroke-width="2.8"/><circle cx="1" cy=".6" r="1" fill="#f6d36b"/><circle cx="-1.5" cy="-1" r="1" fill="#f6d36b"/>` },
    alho: { n: 24, d: 13, draw: () =>
      `<ellipse rx="4.6" ry="2.6" fill="#e2a74a" stroke="#b47522" stroke-width="1"/><ellipse cx="-1" cy="-.8" rx="2" ry=".8" fill="#fbe0a0"/>` },
    lombo: { n: 9, d: 36, draw: () =>
      `<ellipse rx="15.5" ry="11.5" fill="#ecd3bd"/><ellipse rx="12.5" ry="8.5" fill="#bf7c63"/><ellipse cx="2" rx="6" ry="4" fill="#d89c82" opacity=".75"/>` + shine(-5, -5, 4, 1.5, 0.2) },
    atum: { n: 16, d: 19, draw: r =>
      `<path d="${blob(r, 0, 0, 4, 8, 6)}" fill="#cfa597" stroke="#ad7f71" stroke-width="1"/><path d="M-3,-1 L3,1" stroke="#e5c4b8" stroke-width="1"/>` },
    ovos: { n: 8, d: 32, draw: () =>
      `<ellipse rx="12.5" ry="9.5" fill="#fbf8ef" stroke="#e8dfc9" stroke-width="1"/><circle cx="1" r="5.5" fill="#f5b726"/><circle cx="-.5" cy="-1.5" r="1.8" fill="#ffd96a"/>` },
    ervilha: { n: 26, d: 11, draw: () =>
      `<circle r="4.3" fill="#5ea33b"/><circle cx="-1.3" cy="-1.4" r="1.4" fill="#bfe598"/>` },
    rucula: { n: 9, d: 34, draw: () =>
      `<path d="M-16,0 C-10,-4 -8,-9 -4,-6 C-2,-11 3,-10 4,-6 C8,-10 13,-6 12,-2 C17,-1 16,4 10,4 C8,8 2,7 0,5 C-4,9 -9,6 -9,3 C-13,4 -16,2 -16,0Z" fill="#3c7c29"/>` +
      `<path d="M-15,0 Q0,-1 13,1" stroke="#86bf5f" stroke-width="1.2" fill="none"/>` },
    azeite: { n: 8, d: 30, draw: () =>
      `<ellipse rx="10" ry="6" fill="#e9c23d" opacity=".42"/>` + shine(-3, -2, 3, 1.3, 0.7) },
    frango: { n: 16, d: 20, draw: r => {
      let s = "";
      for (let i = 0; i < 3; i++) {
        const y = -5 + i * 5, w = 6 + r() * 5;
        const p = `M${f(-w)},${f(y + r() * 2)} Q0,${f(y - 3 + r() * 6)} ${f(w)},${f(y + r() * 2)}`;
        s += `<path d="${p}" stroke="#d9b080" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="${p}" stroke="#f4dfc1" stroke-width="1.2" stroke-linecap="round" fill="none"/>`;
      }
      return s;
    }},
    champignon: { n: 10, d: 30, draw: () =>
      `<path d="M-12,2 C-12,-10 12,-10 12,2 C12,4 7,4 5,3 L5,10 C5,12 -5,12 -5,10 L-5,3 C-7,4 -12,4 -12,2Z" fill="#dcc5a3" stroke="#a5865e" stroke-width="1.3"/>` +
      `<path d="M-8,1 Q0,-2 8,1" stroke="#b9996f" fill="none" stroke-width="1"/>` + shine(-4, -4, 4, 1.4, 0.3) },
    palmito: { n: 9, d: 28, draw: () =>
      `<circle r="10" fill="#f3e9c8" stroke="#d8c38a" stroke-width="1.6"/><circle r="6.5" fill="none" stroke="#e2d2a0" stroke-width="1"/><circle r="3" fill="#ebdfb4"/>` },
    bacon: { n: 8, d: 38, draw: () => {
      const p = "M-16,0 Q-11,-6 -5,0 T6,0 T17,0";
      return `<path d="${p}" fill="none" stroke="#9e3428" stroke-width="8" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#f2cdb6" stroke-width="2.2" stroke-linecap="round"/>`;
    }},
    pimentao: { n: 10, d: 26, draw: () =>
      `<path d="M-11,4 Q0,-10 11,4" fill="none" stroke="#2c8632" stroke-width="4.6" stroke-linecap="round"/><path d="M-8.5,3 Q0,-7.5 8.5,3" fill="none" stroke="#6ccc5f" stroke-width="1.2"/>` },
    queijo_minas: { n: 10, d: 22, draw: () =>
      `<rect x="-6" y="-6" width="12" height="12" rx="2.6" fill="#fcfbf3" stroke="#e1dac0"/>` },
    provolone: { n: 9, d: 24, draw: r =>
      `<path d="${blob(r, 0, 0, 5, 9, 5)}" fill="#f1c75a" stroke="#c38f25" stroke-width="1.4"/>` + shine(-2, -2, 2.5, 1, 0.4) },
    parmesao: { n: 60, d: 0, sprinkle: true, draw: () =>
      `<rect x="-1.3" y="-.6" width="2.6" height="1.2" rx=".5" fill="#f9efcc"/>` },
    oregano: { n: 75, d: 0, sprinkle: true, draw: r =>
      `<path d="M-1.6,-.6 L1.4,-1.2 L1.2,1 L-1,1.3Z" fill="${r() > 0.5 ? "#4c6a22" : "#6f8b31"}"/>` },
    manjericao: { n: 9, d: 30, draw: () =>
      `<path d="M0,-13 C9,-8 9,7 0,13 C-9,7 -9,-8 0,-13Z" fill="#2c8838"/><path d="M0,-11 L0,11" stroke="#73c46d" stroke-width="1.2"/>` +
      `<path d="M0,-4 L4,-7 M0,2 L-4,-1 M0,6 L4,3" stroke="#5aac5a" stroke-width=".8"/>` + shine(-3, -4, 2, 4, 0.18) },
    brocolis: { n: 9, d: 30, draw: r => {
      let s = `<path d="M-2.5,3 L-3.5,12 L3.5,12 L2.5,3Z" fill="#9bc46f"/>`;
      const pos = [[0, -4], [-6, -1], [6, -1], [-3, -9], [4, -9], [-7, -7], [7, -6]];
      pos.forEach(p => s += `<circle cx="${p[0]}" cy="${p[1]}" r="${f(4 + r() * 1.5)}" fill="${r() > 0.5 ? "#2f6d29" : "#3f8a36"}"/>`);
      return s + `<circle cx="-2" cy="-8" r="1.4" fill="#7fbf63"/>`;
    }},
    aliche: { n: 9, d: 30, draw: () =>
      `<path d="M-15,0 Q0,-5 15,0 Q0,5 -15,0Z" fill="#6c4839"/><path d="M-13,0 Q0,-2 13,0" stroke="#cbbdb5" stroke-width="1" fill="none"/>` },
    goiabada: { n: 10, d: 26, draw: () =>
      `<rect x="-8" y="-8" width="16" height="16" rx="3" fill="#a0162b" stroke="#6f0d1b" stroke-width="1"/><rect x="-6" y="-6" width="6" height="3" rx="1.5" fill="#fff" opacity=".28"/>` },
    leite_condensado: { n: 4, d: 70, pad: 46, draw: () =>
      `<path d="M-40,0 C-30,-14 -20,14 -10,0 S10,-14 20,0 S35,12 40,0" fill="none" stroke="#fff3d4" stroke-width="4.5" stroke-linecap="round" opacity=".95"/>` },
    beijinho: { n: 10, d: 28, draw: r => {
      let s = `<circle r="8.5" fill="#fdfbf4" stroke="#e8dfc4"/>`;
      for (let i = 0; i < 6; i++) {
        const a = r() * 6.28, rr = r() * 6;
        s += `<path d="M${f(Math.cos(a) * rr - 1.5)},${f(Math.sin(a) * rr)} l3,${f(r() * 2 - 1)}" stroke="#e9e2cf" stroke-width="1"/>`;
      }
      return s + shine(-3, -4, 2.5, 1.3, 0.8);
    }},
    coco: { n: 70, d: 0, sprinkle: true, draw: () =>
      `<path d="M-2,0 Q0,-1.6 2,0" stroke="#fffdf6" stroke-width="1.3" fill="none"/>` },
    brigadeiro: { n: 8, d: 34, draw: r =>
      `<path d="${blob(r, 0, 0, 10, 14, 8)}" fill="#5a3220"/><circle r="6.5" fill="#3b1f14"/>` +
      `<rect x="-3" y="-3" width="2.6" height="1" fill="#6e4330" transform="rotate(30)"/><rect x="1" y="1" width="2.6" height="1" fill="#6e4330" transform="rotate(-20)"/>` + shine(-2, -3, 2, 1, 0.3) },
    granulado: { n: 85, d: 0, sprinkle: true, draw: r =>
      `<rect x="-1.6" y="-.6" width="3.2" height="1.2" rx=".6" fill="${r() > 0.5 ? "#3a1f14" : "#5b3424"}"/>` }
  };

  /* ---------- distribui TODOS os ingredientes juntos ----------
     Cada ingrediente recebe sua vez (rodízio) e cada peça procura o lugar
     mais livre da pizza. Assim nenhum ingrediente fica escondido, mesmo
     em sabores com 7 ou 8 ingredientes. */
  function layout(r, keys, side) {
    const R = 146;
    const area = side ? Math.PI * R * R / 2 : Math.PI * R * R;
    const minN = side ? 3 : 5;
    const pieces = keys.filter(k => !D[k].sprinkle);
    let need = 0;
    const base = {};
    pieces.forEach(k => {
      base[k] = side ? D[k].n * 0.55 : D[k].n;
      need += base[k] * Math.PI * (D[k].d * 0.5) ** 2;
    });
    const scale = Math.min(1, (area * 0.78) / (need || 1));
    const count = {};
    pieces.forEach(k => count[k] = Math.max(minN, Math.round(base[k] * scale)));

    const placed = [], out = {};
    keys.forEach(k => out[k] = []);
    const cand = (pad) => {
      const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * (R - pad);
      const p = [Math.cos(a) * rr, Math.sin(a) * rr];
      if (side) p[0] = side * (Math.abs(p[0]) + 5);
      const L = Math.hypot(p[0], p[1]);
      if (L > R - pad) { p[0] *= (R - pad) / L; p[1] *= (R - pad) / L; }
      return p;
    };
    const maxN = Math.max(0, ...pieces.map(k => count[k]));
    for (let i = 0; i < maxN; i++) {
      pieces.forEach(k => {
        if (i >= count[k]) return;
        const ing = D[k], rad = ing.d * 0.42, pad = (ing.pad || 14);
        let best = null, bestScore = -Infinity;
        for (let t = 0; t < 34; t++) {
          const p = cand(pad);
          let score = Infinity;
          for (const q of placed) {
            const dd = Math.hypot(q[0] - p[0], q[1] - p[1]) - (q[2] + rad);
            if (dd < score) score = dd;
          }
          if (score > bestScore) { bestScore = score; best = p; }
          if (score > 6) break;
        }
        placed.push([best[0], best[1], rad]);
        out[k].push(best);
      });
    }
    // granulados (orégano, parmesão...) espalham por cima de tudo
    keys.filter(k => D[k].sprinkle).forEach(k => {
      const n = side ? Math.ceil(D[k].n * 0.55) : D[k].n;
      for (let i = 0; i < n; i++) out[k].push(cand(8));
    });
    return out;
  }

  /* camada: peças grandes e chatas embaixo, pequenas por cima */
  const zOf = k => {
    if (k === "azeite") return 0;
    if (k === "leite_condensado") return 4;
    const d = D[k].d;
    return d >= 34 ? 1 : d >= 24 ? 2 : 3;
  };

  /* ---------- base: massa, molho, queijo ---------- */
  function base(uid, r, a, b) {
    const seed = Math.floor(r() * 900);
    const defs = `<defs>
      <radialGradient id="${uid}crust" cx="50%" cy="45%" r="55%">
        <stop offset="78%" stop-color="#f0b766"/><stop offset="90%" stop-color="#d98d3f"/><stop offset="100%" stop-color="#9d5620"/>
      </radialGradient>
      <radialGradient id="${uid}sauce" cx="45%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#d9442c"/><stop offset="100%" stop-color="#a8261a"/>
      </radialGradient>
      <radialGradient id="${uid}cheese" cx="42%" cy="38%" r="65%">
        <stop offset="0%" stop-color="#fff1b8"/><stop offset="70%" stop-color="#fbd772"/><stop offset="100%" stop-color="#f0b846"/>
      </radialGradient>
      <filter id="${uid}sh" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="1.2" dy="2.2" stdDeviation="1.6" flood-color="#4a2000" flood-opacity=".45"/>
      </filter>
      <filter id="${uid}tex" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="4" seed="${seed}"/>
        <feColorMatrix type="matrix" values="0 0 0 0 .78  0 0 0 0 .45  0 0 0 0 .1  2.6 0 0 0 -1.32"/>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
      <filter id="${uid}grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="${seed + 3}"/>
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .85  1.4 0 0 0 -.62"/>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
      <filter id="${uid}char" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed="${seed + 7}"/>
        <feColorMatrix type="matrix" values="0 0 0 0 .32  0 0 0 0 .14  0 0 0 0 .03  3 0 0 0 -1.55"/>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
      <clipPath id="${uid}L"><rect x="-210" y="-210" width="210" height="420"/></clipPath>
      <clipPath id="${uid}R"><rect x="0" y="-210" width="210" height="420"/></clipPath>
    </defs>`;

    // marcas do forno à lenha na borda
    let burns = "";
    for (let i = 0; i < 26; i++) {
      const ang = r() * Math.PI * 2, rr = 172 + r() * 16;
      burns += `<ellipse cx="${f(Math.cos(ang) * rr)}" cy="${f(Math.sin(ang) * rr)}" rx="${f(3 + r() * 6)}" ry="${f(2 + r() * 3)}" fill="#5a2c0e" opacity="${f(0.25 + r() * 0.4)}" transform="rotate(${f(ang * 57.3 + 90)} ${f(Math.cos(ang) * rr)} ${f(Math.sin(ang) * rr)})"/>`;
    }

    // queijo com borda orgânica
    const cp = [];
    for (let i = 0; i < 46; i++) {
      const ang = (i / 46) * Math.PI * 2;
      const rr = 156 + Math.sin(ang * 5 + r() * 2) * 4 + r() * 6;
      cp.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
    }
    let bubbles = "";
    for (let i = 0; i < 22; i++) {
      const ang = r() * 6.28, rr = Math.sqrt(r()) * 140;
      const x = f(Math.cos(ang) * rr), y = f(Math.sin(ang) * rr);
      bubbles += r() > 0.55
        ? `<ellipse cx="${x}" cy="${y}" rx="${f(5 + r() * 8)}" ry="${f(3 + r() * 5)}" fill="#d9952f" opacity="${f(0.18 + r() * 0.25)}"/>`
        : `<ellipse cx="${x}" cy="${y}" rx="${f(4 + r() * 7)}" ry="${f(3 + r() * 4)}" fill="#fffbe0" opacity=".55"/>`;
    }

    const sauce = clip => `<circle r="168" fill="url(#${uid}sauce)" ${clip}/>`;
    let sauceLayer;
    if (!b) sauceLayer = a.doce ? "" : sauce("");
    else sauceLayer = (a.doce ? "" : sauce(`clip-path="url(#${uid}L)"`)) + (b.doce ? "" : sauce(`clip-path="url(#${uid}R)"`));
    const sweetBase = `<circle r="168" fill="#f6e2b9"/>`;

    return defs +
      `<g class="pz-layer pz-crust"><circle r="192" fill="#000" opacity=".25" transform="translate(6 10)"/>` +
      `<circle r="190" fill="url(#${uid}crust)"/><circle r="190" fill="#000" filter="url(#${uid}char)"/>${burns}` +
      `<circle r="180" fill="none" stroke="#ffe0a8" stroke-width="7" opacity=".28"/><circle r="171" fill="#e2a052"/></g>` +
      `<g class="pz-layer pz-sauce">${sweetBase}${sauceLayer}</g>` +
      `<g class="pz-layer pz-cheese"><path d="${smooth(cp)}" fill="url(#${uid}cheese)"/>` +
      `<path d="${smooth(cp)}" fill="#000" filter="url(#${uid}tex)"/>${bubbles}` +
      `<path d="${smooth(cp)}" fill="#000" filter="url(#${uid}grain)" opacity=".5"/></g>`;
  }

  let uidCounter = 0;

  /**
   * Desenha a pizza dentro de `el` (um <svg> ou <g>).
   * opts: { a: sabor, b: sabor|null (meio a meio), animate: bool, onlyIngredient: key }
   */
  function render(el, opts) {
    const a = opts.a, b = opts.b || null;
    const animate = opts.animate !== false;
    const uid = "pz" + (++uidCounter) + "-";
    const seedKey = a.id + (b ? "|" + b.id : "");
    const r = rng(seedKey);

    let html = base(uid, r, a, b);
    let toppings = "", sprinkles = "";
    const halves = b ? [[a, -1], [b, 1]] : [[a, 0]];

    const items = [];
    halves.forEach(([sabor, side]) => {
      const keys = sabor.ing.filter(k => k !== "mussarela" && D[k]);
      const pos = layout(rng(sabor.id + "|" + side), keys, side);
      keys.forEach((key, gi) => {
        const ing = D[key];
        const rr = rng(sabor.id + key);
        const pts = pos[key];
        const groupDelay = 0.75 + gi * 0.3;
        pts.forEach((p, i) => {
          const rot = Math.round(rr() * 360);
          const delay = animate ? (ing.sprinkle ? groupDelay + rr() * 0.5 : groupDelay + (i / pts.length) * 0.45 + rr() * 0.1) : 0;
          const cls = animate ? (ing.sprinkle ? "spr" : "drop") : "";
          const inner = `<g class="${cls}" style="animation-delay:${delay.toFixed(2)}s">${ing.draw(rr)}</g>`;
          const g = `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${rot})" data-ing="${key}">${inner}</g>`;
          if (ing.sprinkle) sprinkles += g; else items.push([zOf(key), g]);
        });
      });
    });
    items.sort((x, y) => x[0] - y[0]);
    toppings = items.map(x => x[1]).join("");

    html += `<g class="pz-toppings" filter="url(#${uid}sh)">${toppings}</g><g class="pz-sprinkles">${sprinkles}</g>`;
    if (b) html += `<line x1="0" y1="-188" x2="0" y2="188" stroke="#5a2c0e" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>`;

    el.classList.toggle("pz-animate", animate);
    el.innerHTML = html;
  }

  /* ícone avulso de um ingrediente (para chips e decoração) */
  function icon(key, seed) {
    const ing = D[key];
    if (!ing) return "";
    const r = rng(key + (seed || ""));
    const box = key === "leite_condensado" ? 44 : 18;
    let inner = "";
    if (ing.sprinkle) {
      for (let i = 0; i < 9; i++) {
        inner += `<g transform="translate(${f(r() * 20 - 10)} ${f(r() * 20 - 10)}) rotate(${Math.round(r() * 360)}) scale(1.8)">${ing.draw(r)}</g>`;
      }
    } else inner = ing.draw(r);
    return `<svg viewBox="${-box} ${-box} ${box * 2} ${box * 2}" aria-hidden="true">${inner}</svg>`;
  }

  RR.Pizza = { render, icon, has: k => !!D[k], keys: Object.keys(D) };
})();
