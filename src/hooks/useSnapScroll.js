import { useEffect } from "react";

const DURATION = 900; // ms
const PEEK = 0.95; // السكشن اللي بعده بيبيّن بآخر 5% من الشاشة

// بداية ناعمة، بعدين سريعة، وبتهدى على مهلها بالآخر
function ease(t) {
  const s = t * t * (3 - 2 * t);
  return 1 - Math.pow(1 - s, 2.5);
}

/**
 * بين سكاشن الصفحة (أولاد containerRef): حركة سكرول وحدة بتنقلك للسكشن اللي بعده أو اللي قبله.
 * - السكرول بيوقف عند رأس السكشن ناقص scroll-margin-top تبعه.
 * - إذا السكشن أطول من الشاشة (زي الموبايل)، السكرول جوّاه عادي، وبينقلك بس لما توصل لآخره.
 * - بعد آخر سكشن السكرول عادي.
 */
export default function useSnapScroll(containerRef) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animating = false;
    let touch = null; // وين بلّشت اللمسة: x و y للإصبع، و scroll للصفحة، و axis اتجاه السحب

    // لوين لازم ننتقل من مكان الصفحة y؟ null يعني سكرول عادي
    const target = (down, y) => {
      const sections = [...(containerRef.current?.children ?? [])];
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const stops = sections.map((el, i) =>
        i === 0 ? 0 : Math.min(max, el.offsetTop - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)),
      );
      // آخر السكشن i: المكان اللي بيبلّش يبيّن فيه اللي بعده. إذا السكشن قد الشاشة، هو نفسه نقطة وقوفه
      const endOf = (i) => Math.max(stops[i], Math.min(stops[i + 1], sections[i + 1].offsetTop - window.innerHeight * PEEK));

      if (down) {
        const i = stops.findLastIndex((s) => s <= y + 2);
        if (i < 0 || i === stops.length - 1) return null;
        return y >= endOf(i) - 2 ? stops[i + 1] : null;
      }
      const i = stops.findLastIndex((s) => s < y - 2);
      if (i < 0 || i === stops.length - 1) return null;
      return y > endOf(i) + 2 ? endOf(i) : null;
    };

    const scrollToY = (to) => {
      if (reduce) {
        window.scrollTo(0, to);
        return;
      }
      animating = true;
      const start = window.scrollY;
      const distance = to - start;
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, Math.max(0, (now - t0) / DURATION));
        window.scrollTo(0, start + distance * ease(t));
        if (t < 1) requestAnimationFrame(step);
        else animating = false;
      };
      requestAnimationFrame(step);
    };

    // بيرجّع true إذا تعامل مع الحركة
    const go = (down, y = window.scrollY) => {
      const to = target(down, y);
      if (to === null) return false;
      scrollToY(to);
      return true;
    };

    const onWheel = (e) => {
      // Ctrl + العجلة = تكبير وتصغير الصفحة، فبنتركها للمتصفح
      if (e.ctrlKey) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      // سكرول بالعرض (زي صف الدوائر) مش شغلنا
      if (Math.abs(e.deltaY) < 4 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (go(e.deltaY > 0)) e.preventDefault();
    };

    const onKey = (e) => {
      const down = ["ArrowDown", "PageDown", " "].includes(e.key);
      const up = ["ArrowUp", "PageUp"].includes(e.key);
      if (!down && !up) return;
      // بالحقول والأزرار، المفتاح إله شغل تاني (المسافة بتكبس الزر)
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      if (e.key === " " && e.target.closest?.("button, a")) return;
      if (animating || go(down)) e.preventDefault();
    };

    // باللمس، القرار بيكون حسب المكان اللي بلّشت فيه اللمسة، عشان ما نقطع سكرول عادي بنصّه
    const onTouchStart = (e) => {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, scroll: window.scrollY, axis: null } : null;
    };
    const onTouchMove = (e) => {
      if (!touch) return;
      const dy = touch.y - e.touches[0].clientY;
      // أول حركة بتحدد الاتجاه: إذا السحب بالعرض (زي صف الدوائر) بنتركه للمتصفح
      if (!touch.axis) touch.axis = Math.abs(touch.x - e.touches[0].clientX) > Math.abs(dy) ? "x" : "y";
      if (touch.axis === "x" || !e.cancelable) return;
      if (animating || (dy !== 0 && target(dy > 0, touch.scroll) !== null)) e.preventDefault();
    };
    const onTouchEnd = (e) => {
      if (!touch) return;
      const dy = touch.y - e.changedTouches[0].clientY;
      const { scroll: from, axis } = touch;
      touch = null;
      if (axis === "y" && !animating && Math.abs(dy) > 30) go(dy > 0, from);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [containerRef]);
}
