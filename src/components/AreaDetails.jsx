import { quoteNote } from "../data/areas.js";

// لون الكتابة: كحلي غامق مايل للون المجال
const ink = "text-[color-mix(in_srgb,var(--tint-deep)_40%,#0f172a)]";

/**
 * كتابة المجال المختار: عنوان كبير، وصف، مميزات، زر، وسطر صغير تحت.
 * بتنحط بـ key={area.id}، فلما يتغيّر المجال بتنبني من جديد وبتدخل بحركة (details-in).
 */
export default function AreaDetails({ area }) {
  return (
    <div className="max-w-xl">
      {/* حجم العنوان محسوب عشان أطول عنوان («استعمال لمرة واحدة») يضل بسطر واحد بكل الشاشات.
          من 1024 مربوط بالعرض والطول، لأن السكشن كله لازم يوسع بشاشة وحدة. */}
      <h2 className={`details-in text-[clamp(1.875rem,10vw,3.5rem)] leading-[1.2] lg:text-[clamp(2.75rem,min(5.2vw,9vh),4.125rem)] font-light ${ink}`}>
        {area.title}
      </h2>

      <p className="details-in mt-4 text-base leading-[1.8] text-slate-600 [animation-delay:60ms] sm:text-lg sm:leading-[1.8] 2xl:text-xl 2xl:leading-[1.8]">
        {area.description}
      </p>

      <ul className="details-in mt-6 space-y-2.5 text-base [animation-delay:120ms] sm:text-[1.0625rem] 2xl:text-lg">
        {area.features.map((f) => (
          <li key={f} className={`flex items-center gap-3 ${ink}`}>
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full border-[1.5px] border-[var(--tint-deep)]" />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#products"
        className={`details-in group mt-8 inline-flex items-center gap-3 rounded-full border border-[color-mix(in_srgb,var(--tint-deep)_40%,#0f172a)] px-6 py-2.5 font-semibold transition-colors [animation-delay:180ms] hover:border-[var(--tint-deep)] hover:bg-[var(--tint-deep)] hover:text-white ${ink}`}
      >
        تصفّح العبوات
        {/* السهم لجهة الشمال لأن الصفحة بالعربي */}
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
          <path d="M17 5H1 M5 1 1 5l4 4" />
        </svg>
      </a>

      <p className="details-in mt-8 text-sm text-slate-500 [animation-delay:240ms] 2xl:text-base">{quoteNote}</p>
    </div>
  );
}
