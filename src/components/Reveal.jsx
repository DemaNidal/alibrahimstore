import { useEffect, useRef, useState } from "react";

const STEP = 150; // الوقت بين كل كرت واللي بعده (ملي ثانية)
const COLUMNS = 3; // عدد الكروت بالصف على الشاشة الكبيرة

/**
 * بيظهّر كرت بحركة لفوق أول ما يوصله السكرول، وكروت الصف بتطلع واحد ورا التاني.
 * - ready: طول ما هي false الكرت مخفي. ولما ترجع true الحركة بتنعاد من أولها.
 * - index: رقم الكرت بالقائمة.
 */
export default function Reveal({ ready, index, children }) {
  const ref = useRef(null);
  const [delay, setDelay] = useState(null); // null = لسا مخفي

  useEffect(() => {
    if (!ready) return;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // الكروت المبيّنة من أول ما فتح السكشن بتطلع كلها بالدور (شاشة كبيرة ببيّن فيها صفين)،
        // واللي بيوصلها السكرول بعدين بتطلع حسب مكانها بالصف
        if (entry.isIntersecting) {
          setDelay((first ? index : index % COLUMNS) * STEP);
          observer.disconnect();
        }
        first = false;
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      setDelay(null);
    };
  }, [ready, index]);

  const shown = delay !== null;

  // المراقبة على الغلاف الثابت، والحركة على اللي جوّاه
  return (
    <div ref={ref}>
      <div
        className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
          shown ? "opacity-100" : "translate-y-16 opacity-0"
        }`}
        style={{ transitionDelay: `${delay ?? 0}ms` }}
      >
        {children}
      </div>
    </div>
  );
}
