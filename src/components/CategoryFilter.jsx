import { categories } from "../data/categories.js";

/**
 * أزرار أنواع المنتجات: المختار أزرق والباقي أبيض، وبيظهروا واحد ورا التاني لما يوصل السكشن.
 * على الشاشات الصغيرة الصف بيتحرك بالعرض لحد حواف الشاشة، ومن 1024 بيبيّنوا كلهم بدون قصّ.
 */
export default function CategoryFilter({ shown, active, onSelect }) {
  const select = (e, id) => {
    onSelect(id);
    // إذا الزر مقصوص عند الحافة، بيجي لنص الصف
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div
      role="group"
      aria-label="أنواع المنتجات"
      className="relative -mx-4 flex gap-1.5 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:flex-wrap lg:overflow-visible"
    >
      {categories.map((c, i) => (
        // الحركة على الغلاف، عشان تأخير الدخول ما يأثر على تغيير لون الزر
        <div
          key={c.id}
          className={`shrink-0 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${
            shown ? "opacity-100" : "translate-y-3 opacity-0"
          }`}
          style={{ transitionDelay: shown ? `${100 + i * 40}ms` : "0ms" }}
        >
          <button
            type="button"
            aria-pressed={c.id === active}
            onClick={(e) => select(e, c.id)}
            className={`h-11 cursor-pointer rounded-full px-5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-300 sm:px-6 sm:text-base lg:px-4 lg:text-[0.9375rem] ${
              c.id === active ? "bg-sky-600 text-white" : "bg-white text-[#1e2a6b] hover:bg-sky-100"
            }`}
          >
            {c.label}
          </button>
        </div>
      ))}
    </div>
  );
}
