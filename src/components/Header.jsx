import { useState } from "react";
import ContactButtons from "./ContactButtons.jsx";
import Logo from "./Logo.jsx";
import { links } from "../data/links.js";

// شكل الرابط: بالكبسولة، وبقائمة الموبايل
const pill =
  "rounded-full px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors hover:bg-white/15 aria-[current]:bg-white/20 lg:px-4 xl:px-5";
const row = "block rounded-2xl px-4 py-2.5 font-medium hover:bg-white/10";

/**
 * الهيدر شفاف وراكب فوق الهيرو (الهيرو بيطلع لتحته بـ -mt-16)، وبيطلع مع الصفحة لما تنزل.
 * الروابط جوّا كبسولة زجاجية بالنص، وعلى الموبايل بتفتح بقائمة تحت الهيدر.
 */
export default function Header({ onPolicy }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#0f2d80]/75 p-1 backdrop-blur-md md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              aria-current={l.href === "#" ? "page" : undefined}
              // على التابلت المساحة ضيقة، والشعار نفسه بيرجّع للرئيسية
              className={`${pill} ${l.href === "#" ? "md:max-lg:hidden" : ""}`}
            >
              {l.label}
            </a>
          ))}
          <button type="button" onClick={onPolicy} className={`cursor-pointer ${pill}`}>
            سياستنا
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <ContactButtons className="flex gap-2 md:hidden" button="h-10 w-10 border border-white/10 bg-[#0a2a7a]/35 backdrop-blur-md" />
          <a
            href="#quote"
            className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#1e2a6b] shadow-sm transition-colors hover:bg-sky-100 md:inline-block"
          >
            اطلب عرض سعر
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-[#0a2a7a]/35 backdrop-blur-md transition-colors hover:bg-white/20 md:hidden"
            aria-label="القائمة"
            aria-expanded={open}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="absolute inset-x-4 top-full rounded-3xl border border-white/15 bg-[#14317d]/95 p-3 shadow-2xl backdrop-blur-md md:hidden">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className={row}>
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onPolicy();
            }}
            className={`w-full cursor-pointer text-start ${row}`}
          >
            سياستنا
          </button>
          <a href="#quote" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-white px-5 py-2.5 text-center font-semibold text-[#1e2a6b]">
            اطلب عرض سعر
          </a>
        </nav>
      )}
    </header>
  );
}
