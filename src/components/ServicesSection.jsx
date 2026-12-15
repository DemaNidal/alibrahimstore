import { useRef } from "react";
import useInView from "../hooks/useInView.js";
import SectionTitle from "./SectionTitle.jsx";
import { services } from "../data/services.js";

// أيقونة الخدمات: صندوق مع نجمة
function ServicesIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M3 10.500h18V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z M9.5 14.500h5 M5 10.500l1.5-3h3 M19 10.500l-1.5-3h-3" />
      <path d="M12 2l.9 2.3 2.3.9-2.3.9L12 8.400l-.9-2.3-2.3-.9 2.3-.9z" />
    </svg>
  );
}

/**
 * خدماتنا: سكشن صغير بعد فورم الطلب، 4 كروت بصف واحد (وعلى الموبايل 2 بالصف).
 * زواياه اللي فوق مدوّرة، وراكب فوق آخر السكشن اللي قبله (z-10 و -mt بقد التدويرة).
 */
export default function ServicesSection() {
  const ref = useRef(null);
  const shown = useInView(ref, { keepWhenPassed: true });

  return (
    <section
      ref={ref}
      id="services"
      className="relative z-10 -mt-[2rem] scroll-mt-[4svh] rounded-t-[2rem] bg-[#f0f5fe] lg:-mt-[3.5rem] lg:rounded-t-[3.5rem]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 lg:pt-14 lg:pb-28">
        <SectionTitle icon={ServicesIcon} shown={shown}>
          خدماتنا
        </SectionTitle>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {services.map((s, i) => (
            <li
              key={s.title}
              className={`rounded-[1.75rem] bg-white p-4 transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none sm:p-6 ${
                shown ? "opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: shown ? `${200 + i * 120}ms` : "0ms" }}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e6edfd] text-sky-700">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={s.icon} />
                </svg>
              </span>
              <h3 className="mt-4 text-base leading-snug font-medium text-[#1e2a6b] sm:text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a5590] sm:text-base">{s.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
