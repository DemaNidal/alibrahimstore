/**
 * شعار الإبراهيم بلاست، كتابة بس: الاسم بالعربي، وتحته بالإنجليزي بنفس العرض.
 * light: للخلفيات الغامقة (الفوتر)
 */
export default function Logo({ light = false }) {
  return (
    <span className="inline-flex flex-col">
      <span className={`text-2xl leading-8 font-extrabold whitespace-nowrap ${light ? "text-white" : "text-[#1e2a6b]"}`}>
        الإبراهيم <span className={light ? "text-sky-200" : "text-sky-600"}>بلاست</span>
      </span>
      {/* كل حرف لحاله، وموزّعين على عرض الاسم العربي بالزبط */}
      <span
        dir="ltr"
        role="img"
        aria-label="Al Ibrahem Plast"
        className={`flex justify-between text-[0.6875rem] leading-3 font-bold ${light ? "text-white/80" : "text-[#4a5590]"}`}
      >
        {[..."AL IBRAHEM PLAST"].map((letter, i) => (
          <span key={i} aria-hidden="true" className={letter === " " ? "w-1" : ""}>
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}
