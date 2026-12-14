import { useEffect } from "react";

const DURATION = 650; // ms

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * بين الهيرو والسكشن اللي بعده: حركة سكرول وحدة بتنقلك للسكشن كامل،
 * وحركة لفوق منه بترجعك للهيرو كامل. بعد السكشن، السكرول بيرجع عادي.
 */
export default function useSnapScroll(sectionRef) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animating = false;
    let touchStartY = null;

    const sectionTop = () => sectionRef.current?.offsetTop ?? 0;
    // داخل منطقة الانتقال: من أول الصفحة لحد رأس السكشن
    const inZone = () => window.scrollY < sectionTop() - 2;
    const atSectionTop = () => Math.abs(window.scrollY - sectionTop()) <= 2;

    const scrollToY = (target) => {
      if (reduce) {
        window.scrollTo(0, target);
        return;
      }
      animating = true;
      const start = window.scrollY;
      const distance = target - start;
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / DURATION);
        window.scrollTo(0, start + distance * easeInOutCubic(t));
        if (t < 1) requestAnimationFrame(step);
        else animating = false;
      };
      requestAnimationFrame(step);
    };

    // بيرجّع true إذا تعامل مع الحركة
    const go = (down) => {
      if (down && inZone()) {
        scrollToY(sectionTop());
        return true;
      }
      if (!down && window.scrollY > 0 && (inZone() || atSectionTop())) {
        scrollToY(0);
        return true;
      }
      return false;
    };

    const onWheel = (e) => {
      // Ctrl + العجلة = تكبير وتصغير الصفحة، فبنتركها للمتصفح
      if (e.ctrlKey) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      if (Math.abs(e.deltaY) < 4) return;
      if (go(e.deltaY > 0)) e.preventDefault();
    };

    const onKey = (e) => {
      const down = ["ArrowDown", "PageDown", " "].includes(e.key);
      const up = ["ArrowUp", "PageUp"].includes(e.key);
      if (!down && !up) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      if (animating || go(down)) e.preventDefault();
    };

    const onTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (touchStartY === null) return;
      const dy = touchStartY - e.touches[0].clientY;
      if (animating || (dy > 0 ? inZone() : inZone() || atSectionTop())) e.preventDefault();
    };
    const onTouchEnd = (e) => {
      if (touchStartY === null) return;
      const dy = touchStartY - e.changedTouches[0].clientY;
      touchStartY = null;
      if (!animating && Math.abs(dy) > 30) go(dy > 0);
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
  }, [sectionRef]);
}
