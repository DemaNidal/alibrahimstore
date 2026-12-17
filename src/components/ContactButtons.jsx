import { email, whatsappUrl } from "../data/contact.js";

const icon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-[46%] w-[46%]",
};

/** زرّين دائريين: واتساب وإيميل. className: ترتيبهم، button: شكل الزر الواحد وحجمه */
export default function ContactButtons({ className = "", button = "" }) {
  const style = `grid place-items-center rounded-full transition-colors hover:bg-white hover:text-[#0b3bd1] ${button}`;

  return (
    <div className={className}>
      <a href={whatsappUrl()} target="_blank" rel="noopener" aria-label="واتساب" title="واتساب" className={style}>
        <svg {...icon}>
          <path d="M3.5 20.500l1.2-4.300a8.7 8.7 0 1 1 3.2 3.100z" />
          <path d="M9 8.200c-.8.8-.8 2 .3 3.7 1.2 1.8 2.7 3 4.3 3.5 1 .3 1.9 0 2.4-.8l-2-1.4-1 .8c-1-.5-1.9-1.3-2.4-2.400l.8-1z" />
        </svg>
      </a>
      <a href={`mailto:${email}`} aria-label="إيميل" title="إيميل" className={style}>
        <svg {...icon}>
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="M4 7.500l8 6 8-6" />
        </svg>
      </a>
    </div>
  );
}
