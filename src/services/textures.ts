import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

/** Deterministic PRNG so procedural PBR textures look crisp and repeatable */
function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Simple hex color helper to mix RGB slightly for architectural shading */
function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((ch) => ch + ch).join('')
    : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [215, 224, 234];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Tall multi-story reflective glass / Art-Deco skyscraper facade texture
 * with crisp mullions, Vice-Sunset sky reflection gradient, and warm lit windows.
 */
export function createSkyscraperTexture(
  baseHex: string,
  litTint = '#ffe7b3'
): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const [c, ctx] = makeCanvas(w, h);
  const [br, bg, bb] = parseHexRgb(baseHex);
  const seed = br * 73856093 ^ bg * 19349663 ^ bb * 83492791;
  const rand = seededRandom(seed);

  // Architectural base gradient with subtle golden-hour sky reflection near top
  const bodyGrad = ctx.createLinearGradient(0, 0, 0, h);
  bodyGrad.addColorStop(0, `rgb(${Math.min(255, br + 24)},${Math.min(255, bg + 14)},${Math.min(255, bb + 10)})`);
  bodyGrad.addColorStop(0.38, `rgb(${br},${bg},${bb})`);
  bodyGrad.addColorStop(1, `rgb(${Math.max(0, br - 36)},${Math.max(0, bg - 34)},${Math.max(0, bb - 28)})`);
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical architectural pilaster shading
  const sideGrad = ctx.createLinearGradient(0, 0, w, 0);
  sideGrad.addColorStop(0, 'rgba(15, 23, 42, 0.16)');
  sideGrad.addColorStop(0.08, 'rgba(255, 255, 255, 0.12)');
  sideGrad.addColorStop(0.5, 'rgba(255, 244, 224, 0.04)');
  sideGrad.addColorStop(0.92, 'rgba(255, 255, 255, 0.08)');
  sideGrad.addColorStop(1, 'rgba(15, 23, 42, 0.18)');
  ctx.fillStyle = sideGrad;
  ctx.fillRect(0, 0, w, h);

  const cols = 6;
  const rows = 14;
  const marginX = 14;
  const marginTop = 18;
  const marginBot = 24;
  const gapX = 10;
  const gapY = 10;
  const winW = (w - marginX * 2 - gapX * (cols - 1)) / cols;
  const winH = (h - marginTop - marginBot - gapY * (rows - 1)) / rows;

  // Sunset reflection sheen sweep across entire facade
  const [lr, lg, lb] = parseHexRgb(litTint);

  for (let r = 0; r < rows; r++) {
    const wy = marginTop + r * (winH + gapY);
    const heightRatio = 1 - r / rows; // 1 = top penthouse, 0 = street level

    // Crisp horizontal spandrel ledge between stories
    ctx.fillStyle = 'rgba(255, 250, 240, 0.24)';
    ctx.fillRect(4, wy - 4, w - 8, 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
    ctx.fillRect(4, wy + winH + 2, w - 8, 2);

    // Penthouse cornice band near top
    if (r === 1) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(0, wy - 7, w, 3);
    }

    for (let col = 0; col < cols; col++) {
      const wx = marginX + col * (winW + gapX);
      // Higher chance of lit windows in penthouse & mid-upper clusters
      const litChance = r < 2 ? 0.52 : 0.26 + Math.sin(r * 0.9 + col * 1.4) * 0.1;
      const isLit = rand() < litChance;

      if (isLit) {
        const wGrad = ctx.createLinearGradient(wx, wy, wx, wy + winH);
        wGrad.addColorStop(0, `rgb(${Math.min(255, lr + 18)},${Math.min(255, lg + 16)},${Math.min(255, lb + 12)})`);
        wGrad.addColorStop(0.65, litTint);
        wGrad.addColorStop(1, `rgb(${Math.max(0, lr - 42)},${Math.max(0, lg - 52)},${Math.max(0, lb - 55)})`);
        ctx.fillStyle = wGrad;
        ctx.fillRect(wx, wy, winW, winH);

        // Subtle interior ceiling band / blind hint
        if (rand() > 0.55) {
          ctx.fillStyle = 'rgba(120, 72, 24, 0.2)';
          ctx.fillRect(wx, wy, winW, winH * 0.3);
        }
      } else {
        // Dark reflective coastal glass reflecting sky + warm sunset glow
        const gGrad = ctx.createLinearGradient(wx, wy, wx + winW, wy + winH);
        const skyR = Math.round(32 + heightRatio * 56);
        const skyG = Math.round(62 + heightRatio * 46);
        const skyB = Math.round(98 + heightRatio * 54);
        gGrad.addColorStop(0, `rgb(${skyR + 28},${skyG + 14},${skyB + 12})`);
        gGrad.addColorStop(0.55, `rgb(${skyR},${skyG},${skyB})`);
        gGrad.addColorStop(1, 'rgb(18, 30, 48)');
        ctx.fillStyle = gGrad;
        ctx.fillRect(wx, wy, winW, winH);

        // Diagonal glossy sunset sky reflection streak
        if (rand() > 0.35) {
          ctx.fillStyle = heightRatio > 0.55
            ? 'rgba(255, 204, 168, 0.24)'
            : 'rgba(186, 230, 253, 0.18)';
          ctx.beginPath();
          ctx.moveTo(wx, wy + winH * 0.65);
          ctx.lineTo(wx + winW * 0.72, wy);
          ctx.lineTo(wx + winW, wy);
          ctx.lineTo(wx + winW * 0.28, wy + winH);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Crisp mullion frame & center vertical bar
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(wx, wy, winW, winH);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(wx + winW * 0.5 - 0.5, wy, 1, winH);
    }
  }

  // Subtle architectural stone micro-grain
  for (let i = 0; i < 900; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const a = rand() * 0.04;
    ctx.fillStyle = rand() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(15,23,42,${a})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Realistic dark-slate sun-baked asphalt road texture with fine aggregate grain & tire-wear sheen */
export function createAsphaltTexture(): THREE.CanvasTexture {
  const size = 512;
  const [c, ctx] = makeCanvas(size, size);
  const rand = seededRandom(40219);

  // Sun-baked coastal dark-slate base
  ctx.fillStyle = '#333a47';
  ctx.fillRect(0, 0, size, size);

  // Subtle longitudinal tire-wear sheen bands
  const wearBands = [0.22, 0.36, 0.64, 0.78];
  for (const pos of wearBands) {
    const x = pos * size;
    const grad = ctx.createLinearGradient(x - 34, 0, x + 34, 0);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0)');
    grad.addColorStop(0.5, 'rgba(214, 224, 238, 0.075)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - 34, 0, 68, size);
  }

  // Soft tonal road patches for non-uniform sun-bleaching
  for (let i = 0; i < 28; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const rad = 28 + rand() * 58;
    const pGrad = ctx.createRadialGradient(px, py, 2, px, py, rad);
    const bright = rand() > 0.5;
    pGrad.addColorStop(0, bright ? 'rgba(226,232,240,0.035)' : 'rgba(15,23,42,0.06)');
    pGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine mineral aggregate speckle (quartz, warm coastal sand dust, bitumen pits)
  for (let i = 0; i < 9500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const roll = rand();
    if (roll > 0.72) {
      const a = 0.06 + rand() * 0.1;
      ctx.fillStyle = `rgba(210, 218, 230, ${a})`;
    } else if (roll > 0.58) {
      const a = 0.04 + rand() * 0.06;
      ctx.fillStyle = `rgba(226, 200, 165, ${a})`;
    } else {
      const a = 0.08 + rand() * 0.12;
      ctx.fillStyle = `rgba(12, 16, 24, ${a})`;
    }
    const sz = rand() > 0.85 ? 2 : 1.3;
    ctx.fillRect(x, y, sz, sz);
  }

  // Subtle weathered hairline cracks
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
  ctx.lineWidth = 1.2;
  for (let k = 0; k < 5; k++) {
    let cx = rand() * size;
    let cy = rand() * size;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 6; s++) {
      cx += (rand() - 0.5) * 30;
      cy += 12 + rand() * 22;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Warm weathered sunlit cedar wood-plank pier decking with seams and nail heads */
export function createBoardwalkTexture(): THREE.CanvasTexture {
  const size = 512;
  const [c, ctx] = makeCanvas(size, size);
  const rand = seededRandom(77315);

  const plankCount = 8;
  const plankH = size / plankCount;
  const cedarPalette = [
    '#bf8a5a', '#c99666', '#b37d4e', '#cf9f72',
    '#b88354', '#c59262', '#ad784b', '#cc9b6e',
  ];

  // Dark recessed seam base
  ctx.fillStyle = '#4a301a';
  ctx.fillRect(0, 0, size, size);

  for (let row = 0; row < plankCount; row++) {
    const y = row * plankH;
    const baseHex = cedarPalette[row % cedarPalette.length];
    const [r, g, b] = parseHexRgb(baseHex);

    // Sunlit plank body gradient
    const pGrad = ctx.createLinearGradient(0, y, 0, y + plankH);
    pGrad.addColorStop(0, `rgb(${Math.min(255, r + 18)},${Math.min(255, g + 16)},${Math.min(255, b + 12)})`);
    pGrad.addColorStop(0.5, `rgb(${r},${g},${b})`);
    pGrad.addColorStop(1, `rgb(${Math.max(0, r - 22)},${Math.max(0, g - 18)},${Math.max(0, b - 14)})`);
    ctx.fillStyle = pGrad;
    ctx.fillRect(0, y + 2, size, plankH - 4);

    // Fine horizontal wood grain fibers
    for (let gLine = 0; gLine < 26; gLine++) {
      const gy = y + 3 + rand() * (plankH - 6);
      ctx.strokeStyle = rand() > 0.45
        ? `rgba(88, 52, 24, ${0.06 + rand() * 0.09})`
        : `rgba(255, 232, 200, ${0.06 + rand() * 0.08})`;
      ctx.lineWidth = 0.8 + rand() * 1.4;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      const wave = (rand() - 0.5) * 4;
      ctx.bezierCurveTo(size * 0.33, gy + wave, size * 0.66, gy - wave, size, gy);
      ctx.stroke();
    }

    // Occasional subtle wood knot
    if (rand() > 0.45) {
      const kx = 48 + rand() * (size - 96);
      const ky = y + 12 + rand() * (plankH - 24);
      ctx.fillStyle = 'rgba(76, 44, 20, 0.28)';
      ctx.beginPath();
      ctx.ellipse(kx, ky, 10 + rand() * 6, 4 + rand() * 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Staggered plank butt-joint seam + weathered bronze nail heads
    const jointX = ((row * 173 + 96) % (size - 64)) + 32;
    ctx.fillStyle = '#3f2715';
    ctx.fillRect(jointX - 2, y + 2, 4, plankH - 4);
    ctx.fillStyle = 'rgba(255, 234, 208, 0.22)';
    ctx.fillRect(jointX + 2, y + 2, 1.5, plankH - 4);

    // Paired nail heads on either side of butt joint & outer edges
    const nailXs = [jointX - 10, jointX + 10, 14, size - 14];
    for (const nx of nailXs) {
      for (const ny of [y + 14, y + plankH - 14]) {
        ctx.fillStyle = 'rgba(42, 28, 18, 0.72)';
        ctx.beginPath();
        ctx.arc(nx, ny, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 238, 212, 0.25)';
        ctx.beginPath();
        ctx.arc(nx - 0.6, ny - 0.6, 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crisp sun-highlight bevel at top edge of each plank
    ctx.fillStyle = 'rgba(255, 240, 218, 0.28)';
    ctx.fillRect(0, y + 2, size, 1.5);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Golden coastal beach sand texture with soft wind-ripple grain */
export function createSandTexture(): THREE.CanvasTexture {
  const size = 512;
  const [c, ctx] = makeCanvas(size, size);
  const rand = seededRandom(99103);

  // Warm sunlit golden sand base
  ctx.fillStyle = '#f1d6a6';
  ctx.fillRect(0, 0, size, size);

  // Soft wind-ripple dunes (tileable horizontal waves)
  for (let y = 0; y < size; y += 2) {
    const wave = Math.sin((y / size) * Math.PI * 16);
    if (wave > 0) {
      ctx.fillStyle = `rgba(255, 248, 224, ${wave * 0.16})`;
    } else {
      ctx.fillStyle = `rgba(196, 152, 92, ${-wave * 0.13})`;
    }
    ctx.fillRect(0, y, size, 2);
  }

  // Subtle curved ripple crests for organic coastal feel
  for (let r = 0; r < 14; r++) {
    const baseY = (r / 14) * size;
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.22)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const yy = baseY + Math.sin((x / size) * Math.PI * 4 + r) * 6;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(182, 138, 82, 0.14)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const yy = baseY + 5 + Math.sin((x / size) * Math.PI * 4 + r) * 6;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  // Fine sand grain, warm honey specks, and sunlit quartz glints
  for (let i = 0; i < 8200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const roll = rand();
    if (roll > 0.78) {
      ctx.fillStyle = `rgba(255, 253, 244, ${0.18 + rand() * 0.25})`;
    } else if (roll > 0.45) {
      ctx.fillStyle = `rgba(196, 148, 84, ${0.08 + rand() * 0.1})`;
    } else {
      ctx.fillStyle = `rgba(164, 118, 66, ${0.06 + rand() * 0.08})`;
    }
    ctx.fillRect(x, y, rand() > 0.85 ? 2.2 : 1.3, 1.3);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Hexagonal sunlit white-travertine & warm limestone plaza decking texture for The Nexus Hub island */
export function createHexDeckTexture(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const [c, ctx] = makeCanvas(size, size);
  const [bc, bctx] = makeCanvas(size, size);
  const rand = seededRandom(55123);

  // Warm sand / turquoise-tinted grout base
  ctx.fillStyle = '#d4cbb8';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#505050';
  bctx.fillRect(0, 0, size, size);

  // Hex grid — sunlit white-travertine / warm limestone tiles
  const r = 36;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);
  const tilePalette = ['#fcf8f2', '#f4ede1', '#eee6d6', '#f8f3ea'];

  for (let row = -1; row < size / dy + 2; row++) {
    for (let col = -1; col < size / dx + 2; col++) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);

      const traceHex = (context: CanvasRenderingContext2D, radius: number) => {
        context.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI / 3) * i;
          const px = cx + Math.cos(ang) * radius;
          const py = cy + Math.sin(ang) * radius;
          if (i === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.closePath();
      };

      // Subtle natural stone variation per tile
      const toneIdx = Math.abs(row * 7 + col * 13) % tilePalette.length;
      ctx.fillStyle = tilePalette[toneIdx];
      traceHex(ctx, r - 2.5);
      ctx.fill();

      // Delicate travertine diagonal sunlit sheen per tile
      ctx.save();
      traceHex(ctx, r - 2.5);
      ctx.clip();
      const sGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      sGrad.addColorStop(0, 'rgba(255, 252, 246, 0.25)');
      sGrad.addColorStop(1, 'rgba(196, 174, 144, 0.1)');
      ctx.fillStyle = sGrad;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.restore();

      // Raised tile face on bump map
      bctx.fillStyle = toneIdx % 2 === 0 ? '#adadad' : '#9e9e9e';
      traceHex(bctx, r - 2.5);
      bctx.fill();

      // Crisp inner sunlight bevel edge
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 1.5;
      traceHex(ctx, r - 4.2);
      ctx.stroke();

      // Warm sand grout seam
      ctx.strokeStyle = 'rgba(176, 156, 126, 0.68)';
      ctx.lineWidth = 3;
      traceHex(ctx, r - 1.5);
      ctx.stroke();

      // Crisp turquoise coastal inlay accent in grout line
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.34)';
      ctx.lineWidth = 1.5;
      traceHex(ctx, r - 1.2);
      ctx.stroke();

      // Recessed grout line on bump map
      bctx.strokeStyle = '#343434';
      bctx.lineWidth = 4;
      traceHex(bctx, r - 1.5);
      bctx.stroke();
    }
  }

  // Subtle travertine mineral grain, pores & bump micro-texture
  for (let i = 0; i < 3800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const a = rand() * 0.048;
    const bright = rand() > 0.45;
    ctx.fillStyle = bright ? `rgba(255,253,248,${a * 1.7})` : `rgba(148,132,108,${a * 1.5})`;
    ctx.fillRect(x, y, rand() > 0.72 ? 3.5 : 2, 1.5);

    const bVal = bright ? 190 + Math.floor(rand() * 32) : 104 + Math.floor(rand() * 26);
    bctx.fillStyle = `rgba(${bVal},${bVal},${bVal},0.26)`;
    bctx.fillRect(x, y, 2, 2);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 3);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 3);
  return { map, bumpMap };
}

/** Bright brushed architectural white-concrete / pearl-metal panel texture for pillars, bridges, and platforms */
export function createMetalPanelTexture(accentHex = '#0891b2'): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);

  // Soft sunlit pearl-white base gradient with subtle warm top catchlight
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#fffdf9');
  grad.addColorStop(0.55, '#eef2f6');
  grad.addColorStop(1, '#dfe6ee');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle horizontal brushed architectural lines
  for (let y = 0; y < 256; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.5)' : 'rgba(100,116,139,0.065)';
    ctx.fillRect(0, y, 256, 1);
  }

  // Clean recessed panel seam with inner bright highlight
  ctx.strokeStyle = 'rgba(71,85,105,0.34)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 236, 236);

  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, 228, 228);

  // Subtle architectural corner micro-rivets
  ctx.fillStyle = 'rgba(71,85,105,0.4)';
  for (const [rx, ry] of [[24, 24], [232, 24], [24, 232], [232, 232]]) {
    ctx.beginPath();
    ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vibrant corner accent ticks
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.95;
  ctx.fillRect(10, 10, 34, 5);
  ctx.fillRect(10, 10, 5, 34);
  ctx.fillRect(212, 241, 34, 5);
  ctx.fillRect(241, 212, 5, 34);
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** High-contrast accessible daylight phase bridge texture (symbol + color, never color alone) */
export function createPhaseTexture(phase: 'A' | 'B'): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const bgTop = phase === 'A' ? '#22d3ee' : '#a78bfa';
  const bgBot = phase === 'A' ? '#0891b2' : '#7c3aed';
  const edgeDark = phase === 'A' ? '#0e7490' : '#5b21b6';
  const outlineDark = phase === 'A' ? '#083344' : '#2e1065';

  // Vivid daylight gradient fill
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, bgTop);
  grad.addColorStop(1, bgBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Crisp white diagonal chevron stripes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.lineWidth = 14;
  for (let i = -256; i < 512; i += 48) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 256);
    ctx.stroke();
  }

  // Outer double frame for crisp daylight/sunset pop
  ctx.strokeStyle = edgeDark;
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 242, 242);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 5;
  ctx.strokeRect(16, 16, 224, 224);

  // Bold accessible letter with dark outline for sharp readability
  ctx.font = 'bold 116px "Space Grotesk", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = outlineDark;
  ctx.lineWidth = 12;
  ctx.strokeText(phase, 128, 134);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(phase, 128, 134);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Crisp glossy beveled cube face texture for bright daylight Cube Stack */
export function createCubeFaceTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 128);

  // Clean sunlit specular gradient
  const grad = ctx.createLinearGradient(0, 0, 128, 128);
  grad.addColorStop(0, 'rgba(255,255,255,0.48)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.06)');
  grad.addColorStop(0.55, 'rgba(15,23,42,0.0)');
  grad.addColorStop(1, 'rgba(15,23,42,0.18)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // Diagonal glossy highlight sheen
  ctx.fillStyle = 'rgba(255,255,255,0.26)';
  ctx.beginPath();
  ctx.moveTo(10, 10);
  ctx.lineTo(118, 10);
  ctx.lineTo(10, 74);
  ctx.closePath();
  ctx.fill();

  // Crisp beveled outer edge
  ctx.strokeStyle = 'rgba(15,23,42,0.26)';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 120, 120);

  // Bright inner chamfer highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.88)';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, 104, 104);

  // Crisp top-left specular glint
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.beginPath();
  ctx.arc(24, 24, 4, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Crisp frosted-white daylight glass signage sprite for Hub portals & stations */
export function createLabelSprite(
  title: string,
  subtitle: string,
  accentHex: string
): THREE.Sprite {
  const [c, ctx] = makeCanvas(512, 160);

  const r = 24;
  const tracePill = (x: number, y: number, w: number, h: number, radius: number) => {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

  // Soft coastal shadow behind card
  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.26)';
  ctx.shadowBlur = 15;
  ctx.shadowOffsetY = 5;

  // Frosted-white daylight glass card
  ctx.fillStyle = 'rgba(255, 253, 250, 0.94)';
  tracePill(14, 14, 484, 128, r);
  ctx.fill();
  ctx.restore();

  // Subtle top inner glass highlight
  ctx.save();
  tracePill(14, 14, 484, 128, r);
  ctx.clip();
  const topGrad = ctx.createLinearGradient(0, 14, 0, 56);
  topGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
  topGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(14, 14, 484, 42);
  ctx.restore();

  // Crisp colored border
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 5;
  tracePill(14, 14, 484, 128, r);
  ctx.stroke();

  // Accent bar left
  ctx.fillStyle = accentHex;
  ctx.fillRect(32, 40, 8, 76);

  // Dark slate title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 42px "Space Grotesk", "Segoe UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 56, 64);

  // Crisp colored subtitle
  ctx.fillStyle = accentHex;
  ctx.font = '700 24px "Inter", "Segoe UI", sans-serif';
  ctx.fillText(subtitle, 56, 110);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(4.8, 1.5, 1);
  return sprite;
}
