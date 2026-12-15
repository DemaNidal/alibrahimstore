import { useEffect, useState } from "react";

/**
 * بيصير true لما العنصر يوصل لنص الشاشة، وبيضل true طول ما في جزء منه مبيّن،
 * فمحتوى السكشن ما بيختفي وهو طالع. بيرجع false لما يطلع كامل، أو لما يضل منه
 * بس طرفه بآخر 15% من الشاشة، وهيك حركة الدخول بتنعاد لما ترجعله.
 * (بنقيس بنص الشاشة مش بنسبة من العنصر، لأنه على الموبايل السكشن أطول من الشاشة)
 * keepWhenPassed: إذا نزلت لتحت السكشن بيضل true، عشان محتواه ما يختفي وينعاد لما ترجع تطلعله من تحت.
 */
export default function useInView(ref, { keepWhenPassed = false } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const enter = new IntersectionObserver(([entry]) => entry.isIntersecting && setInView(true), {
      rootMargin: "-45% 0px -45% 0px",
    });
    const leave = new IntersectionObserver(
      ([entry]) => {
        const passed = entry.boundingClientRect.top < 0;
        if (!entry.isIntersecting && !(keepWhenPassed && passed)) setInView(false);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    enter.observe(el);
    leave.observe(el);
    return () => {
      enter.disconnect();
      leave.disconnect();
    };
  }, [ref, keepWhenPassed]);

  return inView;
}
