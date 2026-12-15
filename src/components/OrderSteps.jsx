import { orderSteps } from "../data/orderSteps.js";

const STEP = 450; // الوقت بين كل مرحلة واللي بعدها (ملي ثانية)

// مكان كل مرحلة من 768 وفوق: 1 يمين، 2 شمال، 3 تحت 2، و4 تحت 1
const PLACES = [
  "md:col-start-1 md:row-start-1",
  "md:col-start-2 md:row-start-1",
  "md:col-start-2 md:row-start-2",
  "md:col-start-1 md:row-start-2",
];

const dashes = { stroke: "#b4c0da", strokeWidth: 1.5, strokeDasharray: "8 8", fill: "none" };

/** خط مقطّع بينرسم بالتدريج. hidden: من وين مقصوص قبل ما يبيّن (clip-path) */
function Dashed({ shown, delay, hidden, className, children }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute overflow-hidden p-px transition-[clip-path] duration-700 ease-in-out motion-reduce:transition-none ${className}`}
      style={{ clipPath: shown ? "inset(0)" : hidden, transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      <svg className="block h-full w-full overflow-visible">{children}</svg>
    </div>
  );
}

/**
 * مراحل الطلب بأرقام وخطوط مقطّعة بينها، وبتظهر بالترتيب.
 * - من 768 وفوق: عمودين، والخط بيمشي 1 ← 2، بيلف من الشمال لـ 3، وبيرجع لـ 4.
 * - أصغر من هيك: تحت بعض، والخط نازل من رقم لرقم.
 * المسافات مربوطة بحجم الدائرة (2.75rem، يعني نصها 1.375rem) وبمسافة السطور (--gap)، وهي بتكبر مع طول الشاشة.
 */
export default function OrderSteps({ shown }) {
  return (
    <ol className="grid [--gap:clamp(2rem,6svh,4.5rem)] gap-y-(--gap) md:grid-cols-2 md:gap-x-8 md:[--gap:clamp(2rem,26svh-6rem,11rem)] lg:gap-x-12">
      {orderSteps.map((step, i) => {
        const lineDelay = i * STEP + 250;
        return (
          <li key={step.title} className={`relative min-h-24 pr-16 md:pr-0 ${PLACES[i]}`}>
            <div
              className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
                shown ? "opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: shown ? `${i * STEP}ms` : "0ms" }}
            >
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 flex h-11 w-11 items-center justify-center rounded-full bg-sky-600 text-[0.9375rem] font-semibold text-white md:static"
              >
                0{i + 1}
              </span>
              {/* مرحلة 2 و3: مسافة من الشمال عشان الكلام ما يوصل للخط اللي بيلف */}
              <div className={`md:mt-8 ${i === 1 || i === 2 ? "md:pl-14 lg:pl-24" : "md:pl-6"}`}>
                <h3 className="pt-1 text-[clamp(1.5rem,3.2vw,2.5rem)] leading-tight font-light text-[#1e2a6b] md:pt-0">{step.title}</h3>
                <p className="mt-2 max-w-md text-base text-balance leading-relaxed text-[#4a5590] md:mt-4 lg:text-lg">{step.description}</p>
              </div>
            </div>

            {/* الموبايل: خط نازل للرقم اللي بعده */}
            {i < orderSteps.length - 1 && (
              <Dashed
                shown={shown}
                delay={lineDelay}
                hidden="inset(0 0 100% 0)"
                className="top-[3.375rem] right-[1.3125rem] bottom-[calc(0.625rem-var(--gap))] w-1 md:hidden"
              >
                <line x1="0" y1="0" x2="0" y2="100%" {...dashes} />
              </Dashed>
            )}

            {/* 1 ← 2 فوق، و 3 ← 4 تحت: خط مستقيم جنب الرقم */}
            {(i === 0 || i === 3) && (
              <Dashed
                shown={shown}
                delay={i === 0 ? lineDelay : 2 * STEP + 250}
                hidden={i === 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)"}
                className="top-[1.3125rem] right-20 left-4 hidden h-1 md:block lg:right-28"
              >
                <line x1="0" y1="0" x2="100%" y2="0" {...dashes} />
              </Dashed>
            )}

            {/* 2 ← 3: بيطلع من جنب 2، بيلف من الشمال، وبيرجع لجنب 3. المستطيل أعرض من الإطار فجهته اليمين مقصوصة */}
            {i === 1 && (
              <Dashed
                shown={shown}
                delay={lineDelay}
                hidden="inset(0 0 100% 0)"
                className="top-[1.3125rem] right-20 bottom-[calc(-1.4375rem-var(--gap))] left-0 hidden md:block lg:right-28"
              >
                <rect x="0" y="0" width="200%" height="100%" rx="48" {...dashes} />
              </Dashed>
            )}
          </li>
        );
      })}
    </ol>
  );
}
