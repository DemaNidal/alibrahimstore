import { useRef } from "react";
import bottle from "../assets/img/about-bottle.webp";
import useInView from "../hooks/useInView.js";
import { stats } from "../data/stats.js";

const enter = "transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none";

// الكروت مش على نفس الارتفاع: الوسطاني نازل أكتر من اللي جنبه
const cardOffset = ["sm:mt-0", "sm:mt-24", "sm:mt-10"];

/**
 * عن الشركة: لوحة بيضا مدوّرة فيها عنوان وعبوة مايلة، وفوقها كروت زجاجية بالأرقام نازلة عن حافتها.
 * الخلفية نفس لون سكشن المنتجات، فبيبيّنوا مكمّلين لبعض.
 */
export default function AboutSection() {
  const ref = useRef(null);
  const shown = useInView(ref, { keepWhenPassed: true });
  const state = shown ? "opacity-100" : "translate-y-8 opacity-0";

  return (
    <section ref={ref} id="about" className="relative z-10 bg-[#f0f5fe] pt-4 pb-12 lg:pb-[clamp(1.5rem,5svh,3.5rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-white px-5 pt-10 pb-[27rem] sm:px-10 sm:pb-[30rem] lg:h-[clamp(30rem,76svh,44rem)] lg:rounded-[3.5rem] lg:px-14 lg:pt-14 lg:pb-0">
          {/* توهّج أزرق خفيف ورا العبوة */}
          <div aria-hidden="true" className="absolute bottom-0 left-[5%] h-[60%] w-[70%] rounded-[50%] bg-[#6b9bff]/35 blur-[70px] lg:left-[8%] lg:h-[75%] lg:w-[45%]" />

          {/* العبوة مايلة، وآخرها مقصوص مع حافة اللوحة */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-20 left-1/2 w-36 -translate-x-1/2 sm:-bottom-28 sm:w-48 lg:-bottom-[14rem] lg:left-[51%] lg:w-[clamp(13rem,32svh,16rem)] ${enter} delay-200 ${
              shown ? "opacity-100" : "translate-y-16 opacity-0"
            }`}
          >
            <img src={bottle} alt="" className="w-full -rotate-[28deg] drop-shadow-[0_30px_40px_rgba(30,42,107,0.25)]" />
          </div>

          <h2 className={`relative text-[clamp(2rem,4.6vw,3.75rem)] leading-tight font-light text-balance text-[#1e2a6b] lg:max-w-[60%] ${enter} ${state}`}>
            كل العبوات اللي بتحتاجها، بمكان واحد
          </h2>
          <div className={`relative mt-4 max-w-sm lg:absolute lg:top-[22%] lg:left-14 lg:mt-0 lg:w-48 xl:w-64 ${enter} delay-150 ${state}`}>
            <p className="leading-relaxed text-[#4a5590] lg:text-lg">
              الإبراهيم بلاست بنابلس: عبوات بلاستيك وزجاج، ومعها التعبئة والتغليف وطباعة الملصقات.
            </p>
            <a
              href="#services"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#1e2a6b] px-6 py-2.5 font-medium text-[#1e2a6b] transition-colors hover:bg-[#1e2a6b] hover:text-white"
            >
              خدماتنا
              <svg width="16" height="10" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 6H1 M6 1 1 6l5 5" />
              </svg>
            </a>
          </div>
        </div>

        <ul className="relative -mt-[12rem] grid gap-3 px-3 sm:-mt-[10rem] sm:grid-cols-3 sm:items-start sm:gap-4 sm:px-6 lg:-mt-[13rem] lg:gap-5 lg:px-14">
          {stats.map((s, i) => (
            <li
              key={s.label}
              className={`flex items-center gap-4 rounded-[1.75rem] border border-white/80 bg-[#eaf0ff]/60 p-4 shadow-[0_20px_50px_-20px_rgba(30,42,107,0.25)] backdrop-blur-xl sm:block sm:p-5 lg:p-6 ${cardOffset[i]} ${enter} ${state}`}
              style={{ transitionDelay: shown ? `${350 + i * 130}ms` : "0ms" }}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#1e2a6b]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={s.icon} />
                </svg>
              </span>
              <div className="sm:mt-6 lg:mt-8">
                <p className="text-3xl leading-tight font-light text-[#1e2a6b] lg:text-5xl">
                  <bdi dir={s.value.startsWith("+") ? "ltr" : "rtl"}>{s.value}</bdi>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#3d4880] lg:mt-2 lg:text-base">{s.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
