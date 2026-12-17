import { useEffect, useRef } from "react";
import head from "../assets/img/fill-head.webp";
import milk from "../assets/img/fill-milk.webp";
import milkLiquid from "../assets/img/fill-milk-liquid.webp";
import round from "../assets/img/fill-round.webp";
import roundLiquid from "../assets/img/fill-round-liquid.webp";
import slim from "../assets/img/fill-slim.webp";
import slimLiquid from "../assets/img/fill-slim-liquid.webp";
import tall from "../assets/img/fill-tall.webp";
import tallLiquid from "../assets/img/fill-tall-liquid.webp";
import { createScene } from "../lib/fillingScene.js";

// عبوات شفافة حقيقية من المخزن، وكل وحدة إلها سائل.
// color: لون السائل. size: الطول بالنسبة لأطول عبوة. level: لوين بتتعبّى (من فوق)
const bottles = [
  { glass: milk, liquid: milkLiquid, color: [255, 158, 122], size: 1, level: 0.3 },
  { glass: round, liquid: roundLiquid, color: [255, 170, 30], size: 0.88, level: 0.31 },
  { glass: tall, liquid: tallLiquid, color: [52, 178, 236], size: 1, level: 0.27 },
  { glass: slim, liquid: slimLiquid, color: [150, 200, 96], size: 0.93, level: 0.3 },
];

const load = (src) =>
  new Promise((done, fail) => {
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = fail;
    img.src = src;
  });

/** خط التعبئة بالهيرو. الرسم كله بـ lib/fillingScene.js، وبيوقف لما الهيرو يطلع من الشاشة */
export default function FillingLine({ className = "" }) {
  const box = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.current.getContext("2d");
    let draw;
    let frame = 0;
    let size = [0, 0];
    let visible = true;
    let closed = false;
    let time = 3.4; // أول ما تفتح الصفحة يكون السائل نازل
    let before = 0;

    const paint = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, ...size, time);
    };
    const tick = (now) => {
      // لو الصفحة كانت واقفة، منكمّل من وين ما وقفنا بدون قفزة
      time += Math.min(0.05, (now - before) / 1000);
      before = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!draw || !size[0]) return;
      if (still) return paint();
      if (visible) {
        before = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = [width, height];
      canvas.current.width = Math.round(width * dpr);
      canvas.current.height = Math.round(height * dpr);
      if (draw && width) paint();
      update();
    });
    resize.observe(box.current);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    seen.observe(box.current);

    Promise.all([
      load(head),
      ...bottles.map(async (b) => ({ ...b, glass: await load(b.glass), liquid: await load(b.liquid) })),
    ]).then(([headImg, ...ready]) => {
      if (closed) return;
      draw = createScene(headImg, ready);
      canvas.current.style.opacity = 1;
      update();
    });

    return () => {
      closed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
    </div>
  );
}
