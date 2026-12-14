import { useEffect, useState } from "react";
import { areas } from "../data/areas.js";

// أيقونات بسيطة مرسومة بـ SVG، لون الخط بياخد لون النص
const icons = {
  cosmetics: "M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z",
  food: "M12 8c-1.6-1.4-5-1-5.8 2.1-.8 3.2 1.3 8.4 3.8 8.4 1 0 1.3-.5 2-.5s1 .5 2 .5c2.5 0 4.6-5.2 3.8-8.4C17 7 13.6 6.6 12 8z M12 8c0-2.2 1-3.6 3-4.5",
  medical: "M10.5 3.5a4.95 4.95 0 0 1 7 7l-7 7a4.95 4.95 0 0 1-7-7z M7 7l7 7",
  storage: "M7 3.5h10v3.5H7z M6 7h12v11.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z M9.5 12.5h5",
  cleaning: "M8 10.5h7l1 10H7z M10 10.5V6.5h4v4 M14 6.5l4-2 M18.5 7.5h2 M18.5 10l1.5 1",
  disposable: "M6 4h12l-1.6 15.6a1.5 1.5 0 0 1-1.5 1.4H9.1a1.5 1.5 0 0 1-1.5-1.4z M6.6 9h10.8",
};

const POP = "cubic-bezier(0.34, 1.56, 0.64, 1)"; // حركة فيها نطّة خفيفة بالآخر
const STAGGER = 90; // ms بين كل دائرة والتانية
const START = 250; // ms قبل أول دائرة

// المجال المختار محفوظ عند السكشن، عشان الأسهم كمان تقدر تغيّره
export default function AreasNav({ shown, active, onSelect }) {
  // الدائرة المختارة بتغمق بعد ما يكمل الصف كله
  const settleDelay = START + areas.length * STAGGER + 150;
  // بعد ما تخلص حركة الدخول، التأخيرات بتنلغى عشان الضغط على دائرة يتجاوب فوراً
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setEntered(shown), shown ? settleDelay + 600 : 0);
    return () => clearTimeout(t);
  }, [shown, settleDelay]);
  const delays = shown && !entered;

  return (
    <div>
      <p
        className="flex items-center gap-2 text-sm font-bold tracking-wide text-slate-600"
        style={{ transition: `opacity 500ms ease-out ${shown ? 100 : 0}ms`, opacity: shown ? 1 : 0 }}
      >
        {/* أيقونة الفئات: 3 مربعات ودائرة */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
          <circle cx="17.25" cy="17.25" r="3.9" />
        </svg>
        تصفّح حسب الاستخدام
      </p>

      {/* حجم الدائرة مربوط بحجم الشاشة زي العلبة، فبتضل النسبة بينهم ثابتة (تقريباً 13% من عرض العلبة).
          - موبايل (أقل من 440): الدوائر بتتوزّع على عرض الشاشة كله، وبتصغر شوي على الشاشات الصغيرة كثير.
          - 440 لحد 1023 (موبايل كبير وتابلت): الدائرة بتكبر مع عرض الشاشة لحد 64px، والفراغ نص دائرة.
          - 1024 وأكبر: الدائرة مربوطة بالعرض والطول زي العلبة، والفراغ ثلث دائرة. */}
      <div
        role="tablist"
        aria-label="تصفّح حسب الاستخدام"
        className="mt-4 flex flex-wrap justify-between gap-y-3 [--dot:min(42px,12vw)] min-[440px]:justify-start min-[440px]:gap-x-[calc(var(--dot)*0.5)] min-[440px]:[--dot:clamp(42px,7.2vw,64px)] lg:gap-x-[calc(var(--dot)*0.35)] lg:[--dot:clamp(44px,min(5.6vw,7.2vh),70px)]"
      >
        {areas.map((area, i) => {
          const isActive = area.id === active;
          return (
            <button
              key={area.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={area.label}
              title={area.label}
              onClick={() => onSelect(area.id)}
              // شكل زجاجي: لون شفاف + تغبيش للي وراه + حافة بيضا + لمعة من فوق
              className={`relative grid h-[var(--dot)] w-[var(--dot)] cursor-pointer place-items-center overflow-hidden rounded-full border backdrop-blur-md backdrop-saturate-150 ${
                isActive
                  ? `border-white/50 text-white ${shown ? "bg-[color-mix(in_srgb,var(--tint-deep)_85%,transparent)]" : "bg-[color-mix(in_srgb,var(--tint-mid)_55%,transparent)]"}`
                  : "border-white/80 bg-white/35 text-[color-mix(in_srgb,var(--tint-deep)_70%,#64748b)] hover:bg-white/60 hover:text-[var(--tint-deep)]"
              }`}
              style={{
                opacity: shown ? 1 : 0,
                transform: shown ? "scale(1)" : "scale(0.55)",
                // التأخيرات جوّا transition نفسها (مش بـ transitionDelay لحالها)، عشان React ما يخلط بينهم
                transition: delays
                  ? `opacity 350ms ease-out ${START + i * STAGGER}ms, transform 550ms ${POP} ${START + i * STAGGER}ms, background-color 450ms ease-out ${isActive ? settleDelay : 0}ms, color 300ms, box-shadow 450ms ease-out ${isActive ? settleDelay : 0}ms`
                  : `opacity 350ms ease-out, transform 550ms ${POP}, background-color 450ms ease-out, color 300ms, box-shadow 450ms ease-out`,
                boxShadow:
                  isActive && shown
                    ? "inset 0 1px 1px rgba(255,255,255,0.6), inset 0 -8px 16px color-mix(in srgb, var(--tint-deep) 45%, #0f172a 15%), 0 10px 22px -8px color-mix(in srgb, var(--tint-deep) 60%, transparent)"
                    : "inset 0 1px 1px rgba(255,255,255,0.95), inset 0 -8px 16px color-mix(in srgb, var(--tint-mid) 30%, transparent), 0 8px 20px -10px color-mix(in srgb, var(--tint-deep) 35%, transparent)",
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.85),rgba(255,255,255,0)_45%)]"
              />
              <svg className="relative" width="42%" height="42%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icons[area.id]} />
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
}
