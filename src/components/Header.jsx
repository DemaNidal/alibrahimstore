import { useState } from "react";

// «الخدمات» و«للشركات» بينضافوا هون لما ينعمل إلهم محتوى
const links = [
  { label: "الرئيسية", href: "#" },
  { label: "المنتجات", href: "#products" },
  { label: "تواصل معنا", href: "#quote" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="text-xl font-extrabold text-slate-900">
          متجر <span className="text-sky-600">الإبراهيم</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm font-medium text-slate-600 transition hover:text-sky-600">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#quote" className="hidden rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 sm:inline-block">
            اطلب عرض سعر
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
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
        <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-50">
              {l.label}
            </a>
          ))}
          <a href="#quote" onClick={() => setOpen(false)} className="mt-2 block rounded-full bg-sky-600 px-5 py-2 text-center font-semibold text-white">
            اطلب عرض سعر
          </a>
        </nav>
      )}
    </header>
  );
}
