import { useEffect, useRef } from "react";
import { policy } from "../data/policy.js";

/** نافذة «سياستنا». بتتسكّر بالكبسة، أو Esc، أو بالكبس برّاها */
export default function PolicyDialog({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (open) ref.current.showModal();
    else ref.current.close();
    // الصفحة اللي ورا النافذة ما بتتحرك وهي مفتوحة
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // حركة التنقل بين السكاشن بتسمع على window، فما منوصّللها اللي بيصير جوّا النافذة
  const stop = (e) => e.stopPropagation();

  return (
    <dialog
      ref={ref}
      aria-labelledby="policy-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onWheel={stop}
      onTouchStart={stop}
      onTouchMove={stop}
      onTouchEnd={stop}
      onKeyDown={stop}
      className="m-auto max-h-[85svh] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-[2rem] bg-white text-[#1e2a6b] shadow-2xl backdrop:bg-[#0a1c55]/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-center justify-between gap-4">
          <h2 id="policy-title" className="text-3xl font-bold">
            سياستنا
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="سكّر"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-[#f0f5fe] transition-colors hover:bg-[#dbe7fb]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <dl className="mt-6 space-y-5">
          {policy.map((p) => (
            <div key={p.title}>
              <dt className="text-lg font-bold">{p.title}</dt>
              <dd className="mt-1 leading-relaxed text-slate-600">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </dialog>
  );
}
