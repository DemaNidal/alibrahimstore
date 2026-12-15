import dropper from "../assets/img/hero-dropper.webp";
import pump from "../assets/img/hero-pump.webp";
import pink from "../assets/img/hero-pink.webp";

const uses = ["تجميل", "غذائي", "طبي", "تخزين", "تنظيف"];

export default function Hero() {
  return (
    // الهيرو مع الهيدر بيغطّوا 95% من أول شاشة، وزواياه اللي تحت مدوّرة وراكبة فوق السكشن اللي بعده (z-10)
    <section className="relative z-10 flex min-h-[calc(95svh-4rem)] items-center overflow-hidden rounded-b-[2rem] bg-gradient-to-b from-white via-sky-50 to-sky-200 lg:rounded-b-[3.5rem]">
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-4 py-8 sm:gap-10 sm:px-6 lg:grid-cols-2">
        <div className="text-center lg:text-right">
          <span className="inline-block rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700">
            عبوات بلاستيك وزجاج
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            شو بدك <span className="text-sky-600">تعبّي؟</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-600 lg:mx-0">
            عبوات لكل استخدام، مع خدمات التعبئة والتغليف بالسليف وتصميم وطباعة الملصقات، واستيراد الأصناف حسب طلبك.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {uses.map((u) => (
              <span key={u} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm text-slate-700 shadow-sm">
                {u}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#products" className="rounded-full bg-sky-600 px-7 py-3 font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700">
              تصفّح المنتجات
            </a>
            <a href="#quote" className="rounded-full border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-800 transition hover:border-sky-600 hover:text-sky-600">
              اطلب عرض سعر
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-56 w-full max-w-lg sm:h-[min(42vh,28rem)] lg:h-[min(60vh,36rem)] lg:max-w-xl">
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-sky-100 to-pink-100" />
          <img src={pump} alt="عبوة بمضخة" className="absolute bottom-4 right-6 h-[75%] -rotate-6 object-contain drop-shadow-2xl" />
          <img src={dropper} alt="عبوة قطّارة زجاج" className="absolute top-0 left-1/2 h-[85%] -translate-x-1/2 object-contain drop-shadow-2xl" />
          <img src={pink} alt="عبوة وردية" className="absolute bottom-2 left-4 h-[55%] object-contain drop-shadow-2xl" />
        </div>
      </div>
    </section>
  );
}
