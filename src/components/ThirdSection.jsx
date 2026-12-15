import { useEffect, useRef, useState } from "react";
import useInView from "../hooks/useInView.js";
import CategoryFilter from "./CategoryFilter.jsx";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { products } from "../data/products.js";

// أيقونة المنتجات: قنينة، عبوة بمضخة، ومرطبان. لون الخط بياخد لون النص
function ProductsIcon({ className }) {
  return (
    <svg viewBox="0 0 32 33" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {/* القنينة */}
      <rect x="1.2" y="11" width="9.8" height="20.8" rx="1.5" />
      <path d="M2.7 11V8.4a.9.9 0 0 1 .9-.9h5a.9.9 0 0 1 .9.9V11 M5 7.5V11 M7.2 7.5V11" />
      <path d="M3.4 15h5.4v6.6H3.4z M3.4 24.6v3 M3.4 29.3v.2" />
      {/* المضخة */}
      <path d="M17.8 31.8h-3.7a1.5 1.5 0 0 1-1.5-1.5V9.7a1.5 1.5 0 0 1 1.5-1.5H21a1.5 1.5 0 0 1 1.5 1.5V21" />
      <path d="M14.6 8.2V5.8a.8.8 0 0 1 .8-.8h4.4a.8.8 0 0 1 .8.8v2.4 M16.5 5V2.9h2.2V5 M17.6 2.9V.9 M11.3 2.3c0-.9.5-1.4 1.4-1.4h6.5" />
      <path d="M14.8 12.4h5.5V19h-5.5z" />
      {/* المرطبان */}
      <rect x="17.8" y="21" width="12.9" height="10.8" rx="1.8" />
      <path d="M17.8 24.3h12.9 M25.6 22.7h3 M19.9 26.4h8.7v3h-8.7z" />
    </svg>
  );
}

// العلب بتستنى هالوقت (ملي ثانية) بعد العنوان، لحد ما تطلع التصنيفات
const PRODUCTS_WAIT = 650;

/**
 * السكشن الثالث: زواياه اللي فوق مدوّرة، وراكب فوق آخر السكشن الثاني (z-10 و -mt بقد التدويرة).
 * طرفه بيبيّن بآخر 5% من الشاشة لما يكون السكشن الثاني مفتوح.
 * scroll-mt: لما توصله، بيضل فوقه 4% من الشاشة مبيّن فيها طرف السكشن الثاني.
 */
export default function ThirdSection({ onQuote }) {
  const ref = useRef(null);
  const shown = useInView(ref, { keepWhenPassed: true });
  // الترتيب دايماً: العنوان، بعدين التصنيفات، بعدين العلب، على كل قياسات الشاشات
  const [productsReady, setProductsReady] = useState(false);
  useEffect(() => {
    if (!shown) return;
    const timer = setTimeout(() => setProductsReady(true), PRODUCTS_WAIT);
    return () => {
      clearTimeout(timer);
      setProductsReady(false);
    };
  }, [shown]);

  const [category, setCategory] = useState("all");
  const visible = category === "all" ? products : products.filter((p) => p.categoryId === category);

  return (
    <section
      ref={ref}
      id="products"
      className="relative z-10 -mt-[2rem] min-h-[96svh] scroll-mt-[4svh] rounded-t-[2rem] bg-[#f0f5fe] lg:-mt-[3.5rem] lg:rounded-t-[3.5rem]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:pt-14">
        <SectionTitle icon={ProductsIcon} shown={shown}>
          منتجات الإبراهيم بلاست
        </SectionTitle>

        <div className="mt-6 lg:mt-8">
          <CategoryFilter shown={shown} active={category} onSelect={setCategory} />
        </div>

        {/* gap-y و mt كبار لأن العبوة طالعة 5rem من فوق الكارد */}
        <div className="mt-28 grid gap-x-4 gap-y-28 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            // بكل صف، الكروت بتطلع واحد ورا التاني
            <Reveal key={p.id} ready={productsReady} index={i}>
              <ProductCard product={p} onQuote={onQuote} />
            </Reveal>
          ))}
        </div>
        {visible.length === 0 && <p className="text-center text-slate-500">لسا ما ضفنا منتجات بهالقسم.</p>}

        <div className="mt-14 text-center lg:mt-20">
          <a
            href="#catalog"
            className="inline-block rounded-full border border-[#1e2a6b] px-8 py-3 font-medium text-[#1e2a6b] transition-colors hover:bg-[#1e2a6b] hover:text-white"
          >
            افتح الكتالوج
          </a>
        </div>
      </div>
    </section>
  );
}
