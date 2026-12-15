import { useRef, useState } from "react";
import useInView from "../hooks/useInView.js";
import AreasNav from "./AreasNav.jsx";
import AreaDetails from "./AreaDetails.jsx";
import BottleStage from "./BottleStage.jsx";
import { areas } from "../data/areas.js";

// حركة دخول: كل عنصر بيبلّش مخفي، وبيظهر لما السكشن يوصل، مع تأخير بسيط بين العناصر
const reduceMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function reveal(shown, delay, hidden) {
  if (reduceMotion) return {};
  const d = shown ? delay : 0;
  return {
    transition: `opacity 700ms ease-out ${d}ms, transform 900ms cubic-bezier(0.22, 1, 0.36, 1) ${d}ms, filter 700ms ease-out ${d}ms`,
    opacity: shown ? 1 : 0,
    transform: shown ? "none" : hidden,
    filter: shown ? "none" : "blur(10px)",
  };
}

// سهم رفيع وطويل، رمادي فاتح، وبيغمق وبيتحرك شوي لجهته لما تمرّر عليه
function ArrowButton({ direction, label, onClick, className, style }) {
  const path = direction === "left" ? "M43 6H1 M7 1 1 6l6 5" : "M1 6h42 M37 1l6 5-6 5";
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`group pointer-events-auto absolute top-1/2 z-10 -mt-6 grid h-12 w-14 cursor-pointer place-items-center text-slate-400 hover:text-slate-700 ${className}`}
      style={style}
    >
      <svg
        width="44"
        height="12"
        viewBox="0 0 44 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`transition-transform duration-300 ${direction === "left" ? "group-hover:-translate-x-1.5" : "group-hover:translate-x-1.5"}`}
      >
        <path d={path} />
      </svg>
    </button>
  );
}

export default function BackgroundSection() {
  const ref = useRef(null);
  const shown = useInView(ref);

  // المجال المختار: بتغيّره الدوائر أو الأسهم
  // dir بيحدد من وين بتدخل العلبة الجديدة: 1 للي بعده، -1 للي قبله
  const [selection, setSelection] = useState({ id: "medical", dir: 1 });
  const current = areas.find((a) => a.id === selection.id);

  // من الأسهم: step = 1 للي بعده، -1 للي قبله، وبيلف من الآخر للأول
  const go = (step) => {
    setSelection(({ id }) => {
      const i = areas.findIndex((a) => a.id === id);
      return { id: areas[(i + step + areas.length) % areas.length].id, dir: step };
    });
  };

  // من الدوائر: الاتجاه حسب مكان الدائرة الجديدة من القديمة
  const select = (id) => {
    setSelection((prev) => {
      const from = areas.findIndex((a) => a.id === prev.id);
      const to = areas.findIndex((a) => a.id === id);
      return { id, dir: to >= from ? 1 : -1 };
    });
  };

  return (
    <section
      ref={ref}
      id="areas"
      // طالع لفوق بقد تدويرة الهيرو، عشان خلفيته تبيّن ورا زوايا الهيرو
      // scroll-mt بالسالب: السكرول بيوقف بعد ما يختفي الهيرو كامل.
      className="tinted relative -mt-[2rem] w-full scroll-mt-[-2rem] overflow-hidden lg:-mt-[3.5rem] lg:scroll-mt-[-3.5rem]"
      // ألوان المجال المختار. الانتقال بين الألوان ناعم (معرّف بـ index.css)
      style={{ "--tint-deep": current.tint.deep, "--tint-mid": current.tint.mid, "--tint-light": current.tint.light }}
    >
      {/* الخلفية ثابتة وبتكون موجودة قبل ما يدخل المحتوى، ولونها بيميل للون المجال */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, #fff, color-mix(in srgb, var(--tint-light) 50%, #fff) 55%, #fff)" }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: "color-mix(in srgb, var(--tint-mid) 40%, transparent)" }}
      />

      {/* التوزيع:
          - شاشة كبيرة (1024+): عمودين. الدوائر والكتابة يمين بنص الطول، والعلبة شمال.
          - أصغر: تحت بعض: الدوائر، بعدين العلبة، بعدين الكتابة.
          الطول = 95% من الشاشة + الجزء اللي تحت زوايا الهيرو + الجزء اللي بيغطّيه السكشن الثالث. */}
      <div className="relative mx-auto grid min-h-[calc(95svh+4rem)] max-w-7xl content-start gap-x-10 px-4 pt-16 pb-24 sm:px-6 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:min-h-[calc(95svh+7rem)] lg:content-stretch lg:pt-24 lg:pb-24">
        {/* دوائر مجالات الاستخدام، وبتدخل واحدة ورا التانية */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <AreasNav shown={shown} active={selection.id} onSelect={select} />
        </div>

        {/* --w عرض العلبة. --empty الفراغ الشفاف تحت العلبة بالصورة (نسبة من العرض)، بيختلف من صورة لصورة.
            تحت 1024 الهامش بيطرحه، فالمسافة بين آخر العلبة والكتابة بتضل 21% من عرضها لكل الصور. */}
        <div
          className="pointer-events-none relative mx-auto mb-[calc(var(--w)*(0.21-var(--empty)))] w-[var(--w)] transition-[margin] duration-500 [--w:min(78vw,48vh,460px)] sm:mt-4 lg:col-start-2 lg:row-span-full lg:my-0 lg:self-center lg:[--w:min(38vw,62vh,560px)]"
          style={{ "--empty": (1 - current.reflect / 100) * (2288 / 1984) }}
        >
          {/* الدائرة ورا العلبة: فقاعة مية شفافة، شكلها بيتموّج، وفيها لمعات بتتحرك، وبتطلع منها تموّجات */}
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2">
            <div className="h-full w-full" style={reveal(shown, 0, "scale(0.85)")}>
              {/* تموّجات بتكبر وبتختفي، زي حجر بالمية */}
              <div className="water-ripple absolute inset-0 rounded-full border" style={{ borderColor: "color-mix(in srgb, var(--tint-mid) 80%, transparent)" }} />
              <div className="water-ripple absolute inset-0 rounded-full border [animation-delay:-2.5s]" style={{ borderColor: "color-mix(in srgb, var(--tint-light) 90%, transparent)" }} />

              {/* جسم المية */}
              <div
                className="water-blob absolute inset-0 overflow-hidden border border-white/70 backdrop-blur-[6px]"
                style={{
                  background:
                    `radial-gradient(circle at 50% 115%, color-mix(in srgb, var(--tint-deep) 55%, transparent) 0%, color-mix(in srgb, var(--tint-mid) 35%, transparent) 45%, color-mix(in srgb, var(--tint-light) 25%, transparent) 75%, rgba(255,255,255,0.2) 100%)`,
                  boxShadow:
                    `inset 0 0 50px rgba(255,255,255,0.75), inset 0 -40px 70px color-mix(in srgb, var(--tint-deep) 35%, transparent), 0 40px 80px -24px color-mix(in srgb, var(--tint-deep) 40%, transparent)`,
                }}
              >
                {/* بقع ضو بتدور ببطء جوّا المية */}
                <div
                  className="water-caustics absolute -inset-1/4 opacity-80 mix-blend-screen blur-md"
                  style={{
                    background:
                      `radial-gradient(circle at 32% 38%, rgba(255,255,255,0.7), transparent 18%), radial-gradient(circle at 68% 62%, rgba(255,255,255,0.45), transparent 16%), radial-gradient(circle at 58% 30%, color-mix(in srgb, var(--tint-light) 80%, transparent), transparent 24%), radial-gradient(circle at 40% 70%, color-mix(in srgb, var(--tint-mid) 60%, transparent), transparent 22%)`,
                  }}
                />
                {/* لمعة كبيرة فوق على الشمال، ولمعة صغيرة تحت على اليمين */}
                <div className="absolute top-[9%] left-[16%] h-[16%] w-[36%] -rotate-[28deg] rounded-full bg-white/75 blur-[6px]" />
                <div className="absolute right-[18%] bottom-[14%] h-[6%] w-[12%] -rotate-[28deg] rounded-full bg-white/60 blur-[3px]" />
              </div>
            </div>
          </div>

          {/* الأسهم على جنبين العلبة. الصفحة بالعربي، فالسهم الشمال بيروح للمجال اللي بعده */}
          <ArrowButton
            direction="right"
            label="المجال السابق"
            onClick={() => go(-1)}
            className="-right-2 lg:-right-[11%]"
            style={reveal(shown, 500, "translateX(16px)")}
          />
          <ArrowButton
            direction="left"
            label="المجال التالي"
            onClick={() => go(1)}
            className="-left-2 lg:-left-[11%]"
            style={reveal(shown, 500, "translateX(-16px)")}
          />

          {/* العلبة وانعكاسها: بتطلع باهتة ومغبّشة ونازلة شوي، وبعدين بتوضح. ولما يتغيّر المجال بتتبدّل بحركة */}
          <div className="relative" style={reveal(shown, 150, "translateY(40px) scale(0.96)")}>
            <BottleStage src={current.image} alt={current.alt} reflect={current.reflect} dir={selection.dir} />
          </div>
        </div>

        {/* كتابة المجال: بتدخل بعد العلبة بشوي، وبتتبدّل بحركة لما يتغيّر المجال */}
        <div className="lg:col-start-1 lg:row-start-3 lg:mt-10" style={reveal(shown, 300, "translateY(24px)")}>
          <AreaDetails key={current.id} area={current} />
        </div>
      </div>
    </section>
  );
}
