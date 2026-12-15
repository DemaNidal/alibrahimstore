import { useRef } from "react";
import useInView from "../hooks/useInView.js";
import SectionTitle from "./SectionTitle.jsx";
import { address, email, hours, location, whatsappLabel, whatsappUrl } from "../data/contact.js";

function PinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 21.500c4.7-4.8 7-8.5 7-11.500a7 7 0 1 0-14 0c0 3 2.3 6.7 7 11.500z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function Row({ label, children }) {
  return (
    <div className="border-b border-[#dfe6f7] py-4">
      <dt className="text-sm text-[#4a5590]">{label}</dt>
      <dd className="mt-1 text-lg text-[#1e2a6b]">{children}</dd>
    </div>
  );
}

const button = "flex-1 rounded-full px-5 py-3 text-center font-medium whitespace-nowrap transition-colors";
const link = "underline-offset-4 hover:underline";

/** زورونا: معلومات التواصل جنب الخريطة (على الموبايل فوقها). البيانات كلها من data/contact.js */
export default function LocationSection() {
  const ref = useRef(null);
  const shown = useInView(ref, { keepWhenPassed: true, early: true });
  const point = location && `${location.lat},${location.lng}`;

  return (
    <section
      ref={ref}
      id="contact"
      className="relative z-10 -mt-[2rem] scroll-mt-[4svh] rounded-t-[2rem] bg-white lg:-mt-[3.5rem] lg:rounded-t-[3.5rem]"
    >
      {/* توهّج أزرق ورا الخريطة من جهة الشمال: بقعة زرقا، وفوقها بقعة بيضا بتعطيها شكل القوس.
          على الشاشات الصغيرة بيضل تحت، ورا الخريطة بس، عشان الكتابة تضل واضحة */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[2rem] lg:rounded-t-[3.5rem]">
        <div className="absolute bottom-0 left-0 h-[22rem] w-full sm:h-[28rem] lg:h-full lg:w-[68%]">
          <div className="absolute top-[18%] -left-[12%] h-[78%] w-full rounded-[50%] bg-[#6b9bff]/50 blur-[40px] lg:top-[10%] lg:h-[88%] lg:blur-[60px]" />
          <div className="absolute -top-[30%] -left-[25%] hidden h-[75%] w-[85%] rounded-[50%] bg-white blur-[45px] lg:block" />
          <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-12 sm:px-6 lg:pt-14 lg:pb-16">
        <SectionTitle icon={PinIcon} shown={shown}>
          زورونا
        </SectionTitle>

        <div
          className={`mt-6 grid gap-8 transition-[opacity,translate] delay-200 duration-700 ease-out motion-reduce:transition-none lg:mt-8 lg:grid-cols-[1fr_2fr] lg:gap-12 ${
            shown ? "opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col">
            <dl>
              {address && <Row label="العنوان">{address}</Row>}
              {hours && <Row label="الدوام">{hours}</Row>}
              <Row label="واتساب">
                <a href={whatsappUrl()} target="_blank" rel="noopener" className={link}>
                  <bdi dir="ltr">{whatsappLabel}</bdi>
                </a>
              </Row>
              <Row label="الإيميل">
                <a href={`mailto:${email}`} className={link}>
                  <bdi dir="ltr">{email}</bdi>
                </a>
              </Row>
            </dl>

            {point && (
              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${point}`}
                  target="_blank"
                  rel="noopener"
                  className={`${button} bg-sky-600 text-white hover:bg-sky-700`}
                >
                  خرائط Google
                </a>
                <a
                  href={`https://waze.com/ul?ll=${point}&navigate=yes`}
                  target="_blank"
                  rel="noopener"
                  className={`${button} bg-[#e6edfd] text-[#1e2a6b] hover:bg-[#d8e3fb]`}
                >
                  Waze
                </a>
              </div>
            )}
          </div>

          <div className="h-72 overflow-hidden lg:ml-16 xl:ml-28 rounded-[2rem] bg-[#e6edfd] sm:h-96 lg:h-[clamp(20rem,52svh,32rem)]">
            {point ? (
              <iframe
                title="موقع المتجر على الخريطة"
                src={`https://www.google.com/maps?q=${point}&z=16&hl=ar&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-[#4a5590]">
                <PinIcon className="h-12 w-12" />
                <p>الخريطة بتنضاف قريباً</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
