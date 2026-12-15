import { useRef } from "react";
import useInView from "../hooks/useInView.js";
import OrderSteps from "./OrderSteps.jsx";
import QuoteForm from "./QuoteForm.jsx";
import SectionTitle from "./SectionTitle.jsx";

// أيقونة المراحل: ثلاث طبقات فوق بعض
function LayersIcon({ className }) {
  return (
    <svg viewBox="80 80 190 190" fill="currentColor" stroke="currentColor" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path strokeWidth="14" d="M175 95l76 43-76 44-76-44z" />
      <path strokeWidth="6" d="M105 165l70 40 70-40 14 9-84 48-84-48z" />
      <path strokeWidth="6" d="M105 201l70 40 70-40 14 9-84 48-84-48z" />
    </svg>
  );
}

/**
 * السكشن الرابع: مراحل الطلب، وتحتها بطاقة طلب عرض سعر.
 * أبيض، وفوقه توهّج أزرق فيه شعاع أبيض مايل، بيبهت لتحت لحد ما يصير أبيض.
 */
export default function FourthSection({ details, onDetailsChange }) {
  const ref = useRef(null);
  const shown = useInView(ref, { keepWhenPassed: true });

  return (
    <section ref={ref} className="relative bg-white">
      <div aria-hidden="true" className="section-glow pointer-events-none absolute inset-x-0 top-0 h-[24rem] lg:h-[32rem]" />
      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 lg:pt-[clamp(2rem,7svh,3.5rem)] lg:pb-[calc(3.5rem+clamp(1.5rem,6svh,3.5rem))]">
        <SectionTitle icon={LayersIcon} shown={shown}>
          مراحل الطلب
        </SectionTitle>

        <div className="mt-[clamp(2rem,12svh-2rem,6rem)]">
          <OrderSteps shown={shown} />
        </div>

        <div className="mt-[clamp(3rem,10svh,7rem)]">
          <QuoteForm details={details} onDetailsChange={onDetailsChange} />
        </div>
      </div>
    </section>
  );
}
