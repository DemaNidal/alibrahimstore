import { useEffect, useState } from "react";

/**
 * بيرجّع true لما العنصر يكون ظاهر بالشاشة بنسبة كافية، و false لما يطلع منها.
 * هيك حركة الدخول بتنعاد كل ما ترجع للسكشن.
 */
export default function useInView(ref, threshold = 0.6) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}
