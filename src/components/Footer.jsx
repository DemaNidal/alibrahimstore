import { useRef, useState } from "react";
import Logo from "./Logo.jsx";
import { areas } from "../data/areas.js";
import { categories } from "../data/categories.js";
import { address, email, hours, whatsappLabel, whatsappUrl } from "../data/contact.js";
import { links } from "../data/links.js";

const link = "inline-block py-1 underline-offset-4 hover:underline";
const round =
  "grid h-11 w-11 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white hover:text-[#0b3bd1]";

function Column({ title, children, className = "" }) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="text-sm text-white/75">{title}</h2>
      <ul className="mt-3 space-y-0.5">{children}</ul>
    </nav>
  );
}

// سطر واحد بيفتح واتساب برسالة جاهزة. للطلب المفصّل في فورم «اطلب عرض سعر»
function QuickRequest() {
  const [text, setText] = useState("");
  const input = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      input.current.focus();
      return;
    }
    window.open(whatsappUrl(`مرحبا، بدي عرض سعر: ${text.trim()}`), "_blank", "noopener");
  };

  return (
    <form onSubmit={submit} className="w-full max-w-sm">
      <label htmlFor="footer-request">اطلب عرض سعر على الواتساب:</label>
      <div className="mt-3 flex gap-2">
        <input
          ref={input}
          id="footer-request"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="شو بدك؟ المنتج والكمية"
          className="h-12 min-w-0 flex-1 rounded-2xl border border-white/35 bg-white/20 px-4 text-base text-white transition-colors outline-none placeholder:text-white/80 focus:border-white"
        />
        <button
          type="submit"
          aria-label="ابعت على واتساب"
          className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-2xl bg-white text-[#141d55] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M17 6H1 M6 1 1 6l5 5" />
          </svg>
        </button>
      </div>
    </form>
  );
}

/**
 * الفوتر: كرت أزرق بزوايا مدوّرة. المعلومات على اليمين، وأعمدة الروابط جنبها.
 * onCategory و onArea: الرابط بينقل للسكشن، وبيختار القسم أو المجال فيه كمان.
 */
export default function Footer({ onCategory, onArea }) {
  return (
    <footer className="bg-white p-1.5 sm:p-2">
      <div className="relative overflow-hidden rounded-t-[2rem] rounded-b-2xl bg-[linear-gradient(to_top_right,#0a2187,#0b3bc4_55%,#1557ff)] text-white lg:rounded-t-[3.5rem]">
        {/* خطوط مايلة خفيفة بالخلفية */}
        <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full fill-white/[0.06]">
          <path d="M0 8 12 0h24L0 22z M0 37 62 0h26l14 40H84L72 9 20 40H0z" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-5 pt-12 pb-6 sm:px-8 lg:pt-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
            <div className="col-span-full flex flex-col items-start lg:col-span-1">
              <Logo light />
              <a href={whatsappUrl()} target="_blank" rel="noopener" dir="ltr" className={`mt-6 ${link}`}>
                {whatsappLabel}
              </a>
              <a href={`mailto:${email}`} dir="ltr" className={link}>
                {email}
              </a>
              <p className="mt-6">{address}</p>
              <p className="mt-2 text-white/80">{hours}</p>
            </div>

            <Column title="الإبراهيم بلاست">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#quote" className={link}>
                  اطلب عرض سعر
                </a>
              </li>
            </Column>

            <Column title="المنتجات" className="row-span-2 md:row-span-1">
              {categories.map((c) => (
                <li key={c.id}>
                  <a href="#products" onClick={() => onCategory(c.id)} className={link}>
                    {c.id === "all" ? "كل المنتجات" : c.label}
                  </a>
                </li>
              ))}
            </Column>

            <Column title="الاستخدام">
              {areas.map((a) => (
                <li key={a.id}>
                  <a href="#areas" onClick={() => onArea(a.id)} className={link}>
                    {a.label}
                  </a>
                </li>
              ))}
            </Column>
          </div>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <QuickRequest />
            <div className="flex gap-2">
              <a href={whatsappUrl()} target="_blank" rel="noopener" aria-label="واتساب" className={round}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 20.500l1.2-4.300a8.7 8.7 0 1 1 3.2 3.100z" />
                  <path d="M9 8.200c-.8.8-.8 2 .3 3.7 1.2 1.8 2.7 3 4.3 3.5 1 .3 1.9 0 2.4-.8l-2-1.4-1 .8c-1-.5-1.9-1.3-2.4-2.400l.8-1z" />
                </svg>
              </a>
              <a href={`mailto:${email}`} aria-label="إيميل" className={round}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                  <path d="M4 7.500l8 6 8-6" />
                </svg>
              </a>
            </div>
          </div>

          <p className="mt-8 border-t border-white/20 pt-5 text-center text-sm text-white/80">
            © {new Date().getFullYear()} الإبراهيم بلاست. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
