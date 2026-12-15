import { useState } from "react";
import jar from "../assets/img/white-jar.webp";
import { email, whatsappLabel, whatsappNumber } from "../data/contact.js";

const field =
  "block w-full rounded-2xl border bg-white/15 px-5 py-3.5 text-base text-white placeholder:text-white/75 transition-colors outline-none focus:border-white focus:bg-white/20";

// الأرقام العربية (٠-٩) لأرقام عادية، وبنشيل كل إشي غير الأرقام
const digitsOf = (text) => text.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g, "");

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 px-2 text-sm text-amber-200">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * بطاقة طلب عرض سعر: بتفتح واتساب برسالة جاهزة، والزبون هو اللي بيكبس إرسال.
 * details عند App مش هون، عشان كرت المنتج يقدر يكتب اسم المنتج فيها.
 */
export default function QuoteForm({ details, onDetailsChange }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const digits = digitsOf(phone);
    const found = {};
    if (!name.trim()) found.name = "اكتب اسمك";
    if (digits.length < 9 || digits.length > 15) found.phone = "اكتب رقم واتساب صحيح";
    if (!details.trim()) found.details = "اكتب شو بدك والكمية";
    const first = Object.keys(found)[0];
    if (first) {
      setErrors(found);
      document.getElementById(`quote-${first}`).focus();
      return;
    }
    setErrors({});
    const message = `مرحبا، بدي عرض سعر.\n\nالاسم: ${name.trim()}\nالواتساب: ${digits}\n\nالطلب:\n${details.trim()}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };

  // أول ما الزبون يعدّل الخانة، رسالة الخطأ تبعتها بتروح
  const clearError = (key) => setErrors((all) => ({ ...all, [key]: undefined }));

  // كرت المنتج ممكن يعبّي التفاصيل من برّا، فخطأها بيروح كمان لما تتعبّى
  const shownErrors = details.trim() ? { ...errors, details: undefined } : errors;

  const props = (key, value, onChange) => ({
    id: `quote-${key}`,
    value,
    onChange: (e) => {
      onChange(e.target.value);
      clearError(key);
    },
    "aria-required": true,
    "aria-invalid": Boolean(shownErrors[key]),
    "aria-describedby": shownErrors[key] ? `quote-${key}-error` : undefined,
    className: `${field} ${shownErrors[key] ? "border-amber-200" : "border-white/30"}`,
  });

  return (
    <div
      id="quote"
      className="relative scroll-mt-6 overflow-hidden rounded-[2rem] bg-[linear-gradient(to_top_left,#141d55,#1b3a8f_45%,#0369a1)] p-6 text-white sm:p-10 lg:p-12"
    >
      {/* المرطبان بين العنوان والفورم، وآخره مقصوص مع حافة البطاقة. على الشاشات الصغيرة ما في إله مكان */}
      <img
        src={jar}
        alt=""
        className="pointer-events-none absolute -bottom-14 left-[50.5%] hidden w-52 -rotate-[18deg] drop-shadow-2xl lg:block xl:-bottom-20 xl:left-[53%] xl:w-72"
      />

      <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <h3 className="text-[clamp(1.75rem,4vw,3rem)] leading-tight font-light text-balance">احكيلنا شو بدك، وبنجهّزلك عرض سعر</h3>
          <p className="mt-4 max-w-sm leading-relaxed text-white/85 lg:text-lg">عبّي التفاصيل، وبنرد عليك على الواتساب.</p>
          <div className="mt-4 flex flex-col items-start gap-1 lg:text-lg">
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener" dir="ltr" className="py-1 underline-offset-4 hover:underline">
              {whatsappLabel}
            </a>
            <a href={`mailto:${email}`} dir="ltr" className="py-1 underline-offset-4 hover:underline">
              {email}
            </a>
          </div>
          <p className="mt-auto hidden max-w-56 pt-8 text-sm leading-relaxed text-white/75 lg:block">
            الزر بيفتح واتساب برسالة جاهزة، وإنت بتكبس إرسال.
          </p>
        </div>

        <form onSubmit={submit} noValidate className="space-y-3">
          <Field id="quote-name" label="الاسم" error={shownErrors.name}>
            <input {...props("name", name, setName)} placeholder="* الاسم" autoComplete="name" />
          </Field>
          <Field id="quote-phone" label="رقم الواتساب" error={shownErrors.phone}>
            <input
              {...props("phone", phone, setPhone)}
              type="tel"
              placeholder="* رقم الواتساب"
              autoComplete="tel"
              // الرقم من الشمال لليمين، بس لازق على اليمين زي باقي الخانات
              dir={phone ? "ltr" : "rtl"}
              style={{ textAlign: "right" }}
            />
          </Field>
          <Field id="quote-details" label="شو بدك؟ المنتج والكمية" error={shownErrors.details}>
            <textarea
              {...props("details", details, onDetailsChange)}
              rows={4}
              placeholder="* شو بدك؟ المنتج، الكمية، وأي تفاصيل"
            />
          </Field>
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-white py-3.5 font-bold text-[#1e2a6b] transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ابعت الطلب على واتساب
          </button>
        </form>
      </div>
    </div>
  );
}
