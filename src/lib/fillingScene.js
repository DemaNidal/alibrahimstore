// رسم خط التعبئة على canvas. كل إطار بينحسب من الوقت لحاله (t بالثواني)، بدون أي حالة محفوظة.
// الصور (العبوات والسوائل وراس المكنة) جاهزة، وهون بس التحريك والتيار والفقاعات والسير.

export const STEP = 6; // مدة العبوة الوحدة
const MOVE = 1.5; // العبوة بتيجي
const POUR = 1.75; // السائل بيبلّش ينزل
const STOP = 5.2; // السائل بيوقف
const G = 1500; // تسارع نزول السائل (بكسل/ث²)

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v) => v * v * v * (v * (v * 6 - 15) + 10);
const mod = (a, n) => ((a % n) + n) % n;
const rand = (i) => mod(Math.sin(i * 127.1 + 3.7) * 43758.5453, 1); // رقم عشوائي ثابت لكل i

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

/** مقطع عرضي للتيار: غامق عالأطراف وإله لمعة، زي أي سائل شفاف مدوّر */
function streamStrip([r, g, b]) {
  const c = makeCanvas(64, 1);
  const x = c.getContext("2d");
  const grad = x.createLinearGradient(0, 0, 64, 0);
  const shade = (k, a) => `rgba(${r * k},${g * k},${b * k},${a})`;
  grad.addColorStop(0, shade(0.62, 0.55));
  grad.addColorStop(0.14, shade(0.74, 0.95));
  grad.addColorStop(0.3, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.42, shade(1.02, 0.85));
  grad.addColorStop(0.7, shade(0.95, 0.85));
  grad.addColorStop(0.84, "rgba(255,255,255,0.7)");
  grad.addColorStop(0.93, shade(0.7, 0.95));
  grad.addColorStop(1, shade(0.62, 0.5));
  x.fillStyle = grad;
  x.fillRect(0, 0, 64, 1);
  return c;
}

/** حدود السائل جوّا العبوة عند كل ارتفاع، من شفافية صورة السائل. القيم بالنسبة لطول العبوة */
function measure(img) {
  const c = makeCanvas(img.naturalWidth, img.naturalHeight);
  const x = c.getContext("2d", { willReadFrequently: true });
  x.drawImage(img, 0, 0);
  const { data, width: w, height: h } = x.getImageData(0, 0, c.width, c.height);
  const rows = [];
  for (let y = 0; y < h; y++) {
    let l = 0;
    let r = w - 1;
    while (l < w && data[(y * w + l) * 4 + 3] < 128) l++;
    while (r > l && data[(y * w + r) * 4 + 3] < 128) r--;
    rows.push(l < r ? [(l - w / 2) / h, (r - w / 2) / h] : [0, 0]);
  }
  return rows;
}

/** bottles: [{ glass, liquid, color, size, level }] والصور محمّلة */
export function createScene(head, bottles) {
  const kinds = bottles.map((b) => ({
    ...b,
    ratio: b.glass.naturalWidth / b.glass.naturalHeight,
    rows: measure(b.liquid),
    strip: streamStrip(b.color),
  }));

  return function draw(ctx, W, H, t) {
    const wide = W / H > 0.95;
    const tall = Math.min(H * (wide ? 0.46 : 0.53), W * (wide ? 0.52 : 0.74)); // طول أطول عبوة
    const gap = W * (wide ? 0.31 : 0.34); // بين عبوة وعبوة
    const cx = W / 2;
    const deck = Math.max(34, tall * 0.13); // عمق سطح السير
    const rail = Math.max(16, tall * 0.07);
    const deckY = H - Math.max(26, H * 0.06) - rail - deck;
    const base = deckY + deck * 0.62; // خط وقوف العبوات
    const tip = base - tall - tall * 0.045;
    const headScale = Math.min(0.8, (tall * 0.6) / 217, (tip - (wide ? 76 : 0)) / 250); // لازم يبيّن كله، وعلى الشاشات العريضة تحت الهيدر

    const n = Math.floor(t / STEP);
    const p = t - n * STEP;
    const m = ease(clamp(p / MOVE));
    const travel = (n + m) * gap;

    // ميلان السائل: عكس التسارع وهي ماشية، وبعدها اهتزاز بيخف
    const q = clamp(p / MOVE);
    const tilt = p < MOVE ? 0.1 * Math.sin(q * Math.PI * 2) : 0.06 * Math.exp(-(p - MOVE) * 2.2) * Math.sin((p - MOVE) * 11);

    ctx.clearRect(0, 0, W, H);

    /* ---------- السير ---------- */
    // قضيب التوجيه ورا العبوات
    const rodY = base - tall * 0.3;
    const rodH = Math.max(6, tall * 0.028);
    let g = ctx.createLinearGradient(0, rodY, 0, rodY + rodH);
    [[0, "#8f9db5"], [0.25, "#ffffff"], [0.5, "#c3cddf"], [0.72, "#6f7d98"], [1, "#b9c4d8"]].forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g;
    ctx.fillRect(0, rodY, W, rodH);

    g = ctx.createLinearGradient(0, deckY, 0, deckY + deck);
    [[0, "#aab6cc"], [0.12, "#cfd8e7"], [0.6, "#eef2f9"], [1, "#dbe2ee"]].forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g;
    ctx.fillRect(0, deckY, W, deck);
    // فواصل السير، ماشية مع العبوات بالزبط
    const slat = gap / 7;
    for (let x = cx - mod(travel, slat) - slat * 30; x < W + slat * 12; x += slat) {
      const x2 = x + (x - cx) * 0.1;
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(70,86,120,0.42)";
      ctx.beginPath();
      ctx.moveTo(x, deckY);
      ctx.lineTo(x2, deckY + deck);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      ctx.moveTo(x + 1.5, deckY);
      ctx.lineTo(x2 + 1.5, deckY + deck);
      ctx.stroke();
    }
    g = ctx.createLinearGradient(0, deckY + deck, 0, deckY + deck + rail);
    [[0, "#ffffff"], [0.1, "#e8edf6"], [0.38, "#aeb9ce"], [0.62, "#76849f"], [0.8, "#97a4bd"], [1, "#56637f"]].forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g;
    ctx.fillRect(0, deckY + deck, W, rail);
    g = ctx.createLinearGradient(0, deckY + deck + rail, 0, H);
    g.addColorStop(0, "rgba(30,48,92,0.42)");
    g.addColorStop(1, "rgba(30,48,92,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, deckY + deck + rail, W, H);

    /* ---------- العبوات ---------- */
    for (let j = n - 3; j <= n + 3; j++) {
      const k = kinds[mod(j, kinds.length)];
      const h = tall * k.size;
      const w = h * k.ratio;
      const x = cx + (j + 1) * gap - travel;
      if (x < -w || x > W + w) continue;
      const top = base - h;
      const filling = j === n;

      // السائل: وقت وصول أول نقطة لقاع العبوة، وآخر نقطة لوجه السائل
      const fall = (from, y) => from + (Math.sqrt(90 * 90 + 2 * G * Math.max(0, y - tip)) - 90) / G;
      const hit = fall(POUR, base - h * 0.05);
      const last = fall(STOP, top + h * k.level);
      const f = j < n ? 1 : filling ? clamp((p - hit) / (last - hit)) : 0;
      const bottom = base - h * 0.035;
      const surface = bottom - f * (bottom - (top + h * k.level));
      const [l, r] = k.rows[clamp(Math.round(((surface - top) / h) * (k.rows.length - 1)), 0, k.rows.length - 1)];
      const hw = ((r - l) / 2) * h;
      const sx = x + ((r + l) / 2) * h;
      const ry = hw * 0.13;
      const a = f > 0 ? tilt * (filling ? 0 : 1) : 0;
      const pouring = filling && p > hit && p < last;

      // ظل وانعكاس على السير
      ctx.save();
      ctx.translate(x, base - h * 0.012);
      ctx.scale(1, 0.17);
      g = ctx.createRadialGradient(0, 0, w * 0.25, 0, 0, w * 0.72);
      g.addColorStop(0, "rgba(30,44,80,0.55)");
      g.addColorStop(1, "rgba(30,44,80,0)");
      ctx.fillStyle = g;
      ctx.fillRect(-w, -w, w * 2, w * 2);
      ctx.restore();
      const room = deckY + deck - base;
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x - w, base + (room * i) / 6, w * 2, room / 6);
        ctx.clip();
        ctx.globalAlpha = 0.34 * (1 - i / 6);
        ctx.translate(x, base - h * 0.03);
        ctx.scale(1, -1);
        if (f > 0.06) ctx.drawImage(k.liquid, -w / 2, -h, w, h);
        ctx.drawImage(k.glass, -w / 2, -h, w, h);
        ctx.restore();
      }

      if (f > 0) {
        // جسم السائل: كل اللي تحت وجهه
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x - w, surface - a * w);
        ctx.lineTo(sx - hw, surface - a * hw);
        ctx.ellipse(sx, surface, hw, ry, a, Math.PI, 0, true);
        ctx.lineTo(x + w, surface + a * w);
        ctx.lineTo(x + w, base + 4);
        ctx.lineTo(x - w, base + 4);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(k.liquid, x - w / 2, top, w, h);
        ctx.restore();

        // وجه السائل
        const [cr, cg, cb] = k.color;
        ctx.save();
        ctx.translate(sx, surface);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.ellipse(0, 0, hw, ry, 0, 0, Math.PI * 2);
        g = ctx.createLinearGradient(-hw, 0, hw, 0);
        g.addColorStop(0, `rgba(${cr * 0.72},${cg * 0.72},${cb * 0.72},0.9)`);
        g.addColorStop(0.3, "rgba(255,255,255,0.75)");
        g.addColorStop(0.55, `rgba(${cr},${cg},${cb},0.75)`);
        g.addColorStop(1, `rgba(${cr * 0.75},${cg * 0.75},${cb * 0.75},0.9)`);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = `rgba(${cr * 0.6},${cg * 0.6},${cb * 0.6},0.55)`;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 1.2, hw * 0.97, ry, 0, 0.15, Math.PI - 0.15);
        ctx.strokeStyle = "rgba(255,255,255,0.75)";
        ctx.stroke();
        // تموّج حوالين مكان نزول السائل
        if (pouring) {
          ctx.clip();
          for (let i = 0; i < 4; i++) {
            const z = mod(t * 1.5 + i / 4, 1);
            ctx.beginPath();
            ctx.ellipse(cx - sx, 0, hw * z, ry * z, 0, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - z)})`;
            ctx.stroke();
          }
        }
        ctx.restore();

        // فقاعات: بتنزل مع التيار وبترجع تطلع، وبتختفي بعد ما يوقف
        const alive = filling ? clamp((p - hit) * 3) * clamp(1 - (p - last) / 0.7) : 0;
        if (alive > 0) {
          const depth = Math.min(bottom - surface, h * 0.42);
          const px = tall / 330;
          for (let i = 0; i < 70; i++) {
            const age = t * (0.9 + rand(i) * 0.7) + rand(i + 99);
            const z = mod(age, 1);
            const s = rand(i + Math.floor(age) * 13);
            const side = (s - 0.5) * 2;
            const reach = 0.35 + rand(i + 7) * 0.65;
            const by = surface + ry * 0.5 + depth * reach * Math.sin(Math.PI * Math.pow(z, 0.6));
            const bx = cx + side * hw * 0.62 * Math.pow(z, 1.3) + Math.sin(age * 9) * 1.2;
            const br = (0.7 + rand(i + 31) * 1.9) * px;
            if (by > bottom - br * 2) continue;
            ctx.globalAlpha = alive * 0.85 * Math.min(1, (1 - z) * 5);
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, 7);
            ctx.fillStyle = `rgba(${cr * 0.8},${cg * 0.8},${cb * 0.8},0.35)`;
            ctx.fill();
            ctx.lineWidth = 0.7 * px;
            ctx.strokeStyle = "rgba(255,255,255,0.8)";
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(bx - br * 0.35, by - br * 0.35, br * 0.32, 0, 7);
            ctx.fillStyle = "#fff";
            ctx.fill();
          }
          // رغوة خفيفة عند نقطة النزول
          for (let i = 0; i < 16; i++) {
            const ang = rand(i + 50) * 7 + t * 0.6;
            const d = (0.12 + rand(i + 60) * 0.3) * (1 + 0.15 * Math.sin(t * 8 + i));
            ctx.globalAlpha = alive * 0.8;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * hw * d, surface + Math.sin(ang) * ry * d * 1.6, (1 + rand(i + 70) * 1.6) * px, 0, 7);
            ctx.fillStyle = "rgba(255,255,255,0.5)";
            ctx.fill();
            ctx.strokeStyle = "rgba(255,255,255,0.9)";
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }

      // التيار: راسه بينزل بتسارع، وبيرفع لما يبعد عن الفوهة، وبيرفّ شوي
      if (filling && p > POUR && p < last + 0.05) {
        const drop = (s) => (s > 0 ? 90 * s + (G * s * s) / 2 : 0);
        const end = f > 0 ? surface + ry * 0.3 : bottom;
        const from = tip - 3 + drop(p - STOP);
        const to = Math.min(end, tip + drop(p - POUR));
        const w0 = tall * 0.034;
        for (let y = from; y < to; y += 1) {
          const d = (y - tip) / tall;
          const wob = Math.sin(y * 0.055 - t * 26) * 0.5 + Math.sin(y * 0.021 - t * 15) * 0.5;
          let sw = w0 * Math.pow(1 + Math.max(0, d) * 9, -0.25) * (1 + 0.07 * wob);
          if (p > STOP) sw *= clamp((y - from) / 14, 0.15, 1); // ذيله بيرفع
          if (to < end) sw *= Math.sqrt(clamp((to - y) / 7, 0.05, 1)); // وراسه مدوّر
          if (f > 0) sw *= 1 + 0.9 * Math.pow(clamp(1 - (end - y) / (tall * 0.03)), 2); // وبيفتح لما يلمس الوجه
          ctx.drawImage(k.strip, cx - sw / 2 + wob * clamp(d * 3) * 0.9, y, sw, 1.5);
        }
      }

      ctx.drawImage(k.glass, x - w / 2, top, w, h);
    }

    /* ---------- راس التعبئة ---------- */
    const hwid = 260 * headScale;
    const hh = 367 * headScale;
    const pipe = tip - hh;
    if (pipe > 0) ctx.drawImage(head, 0, 0, head.naturalWidth, 60, cx - hwid / 2, 0, hwid, pipe + 1); // المواسير لحد السقف
    ctx.drawImage(head, cx - hwid / 2, pipe, hwid, hh);

    // نقطة أخيرة بعد ما يوقف السائل
    const late = p - STOP - 0.35;
    if (late < 0 && late > -0.3) {
      const grow = 1 + late / 0.3;
      ctx.drawImage(kinds[mod(n, kinds.length)].strip, cx - 2.5 * grow, tip - 1, 5 * grow, 4 * grow);
    }
  };
}
