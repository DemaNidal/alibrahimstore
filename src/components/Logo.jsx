/**
 * شعار الإبراهيم بلاست، كتابة بس: الاسم بالعربي، وتحته بالإنجليزي بنفس العرض.
 * لونه فاتح لأنه دايماً على خلفية غامقة (الهيدر والفوتر)
 */
export default function Logo() {
  return (
    <span className="inline-flex flex-col">
      <span className="text-2xl leading-8 font-extrabold whitespace-nowrap text-white">
        الإبراهيم <span className="text-sky-200">بلاست</span>
      </span>
      {/* كل حرف لحاله، وموزّعين على عرض الاسم العربي بالزبط */}
      <span
        dir="ltr"
        role="img"
        aria-label="Al Ibrahem Plast"
        className="flex justify-between text-[0.6875rem] leading-3 font-bold text-white/80"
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
