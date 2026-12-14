import { useEffect, useState } from "react";

/**
 * بيرجّع true لما العنصر يوصل لنص الشاشة، و false لما يطلع منها.
 * هيك حركة الدخول بتنعاد كل ما ترجع للسكشن.
 * (بنقيس بنص الشاشة مش بنسبة من العنصر، لأنه على الموبايل السكشن أطول من الشاشة)
 */
export default function useInView(ref) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "-45% 0px -45% 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}
