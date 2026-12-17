import ContactButtons from "./ContactButtons.jsx";
import FillingLine from "./FillingLine.jsx";

/**
 * الهيرو: العنوان على اليمين، وخط التعبئة على الشمال. على الموبايل والتابلت الخط تحت العنوان.
 * بيغطّي 95% من أول شاشة والهيدر الشفاف راكب فوقه (-mt-16)، وزواياه اللي تحت مدوّرة وراكبة فوق السكشن اللي بعده (z-10).
 */
export default function Hero() {
  return (
    <section className="relative z-10 -mt-16 flex min-h-[95svh] flex-col overflow-hidden rounded-b-[2rem] bg-[#3e6bc8] text-white lg:justify-center lg:rounded-b-[3.5rem]">
      {/* الخلفية: أزرق هادي فوق عشان الكتابة تبيّن، وبيفتح لتحت، مع ضو ناعم ورا العبوات */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,#2f56ab_0%,#3e6bc8_32%,#a9c1ec_58%,#e3ebf9_80%,#cddaf1_100%)] lg:bg-[radial-gradient(60%_85%_at_24%_62%,#eef3fc_0%,#cfdcf4_38%,rgba(160,186,234,0.6)_68%,transparent_100%),linear-gradient(to_bottom,#2f56ab,#3e6bc8_60%,#5b83d6)]"
      />

      {/* غمقة خفيفة ورا الهيدر عشان روابطه تبيّن */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(16,40,110,0.75),transparent)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-[calc(4rem+clamp(1rem,4svh,4rem))] sm:px-6 lg:pt-24 lg:pr-20 lg:pb-16 2xl:pr-6">
        <div className="flex flex-col items-center text-center lg:w-[46%] lg:items-start lg:text-right">
          <h1 className="text-[clamp(3rem,min(9vw,13svh),6rem)] leading-[1.35] font-bold whitespace-nowrap drop-shadow-[0_2px_20px_rgba(2,10,69,0.3)] lg:text-[clamp(3rem,min(5.8vw,14svh),6rem)]">
            شو بدك تعبّي؟
          </h1>
          <p className="mt-3 max-w-md text-lg leading-relaxed drop-shadow-[0_1px_10px_rgba(2,10,69,0.4)] lg:text-xl">
            عبوات بلاستيك وزجاج لكل استخدام، مع التعبئة والتغليف وطباعة الملصقات
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="#products" className="rounded-full bg-white px-5 py-3 font-semibold text-[#0b3bc4] transition-colors hover:bg-sky-100 sm:px-7">
              تصفّح المنتجات
            </a>
            <a
              href="#quote"
              className="rounded-full border border-white/30 bg-[#0a2a9e]/40 px-5 py-3 font-semibold backdrop-blur-md transition-colors hover:bg-white hover:text-[#0b3bc4] sm:px-7"
            >
              اطلب عرض سعر
            </a>
          </div>
        </div>
      </div>

      <FillingLine className="relative mt-6 min-h-[max(24rem,50svh)] w-full flex-1 lg:absolute lg:inset-y-0 lg:left-0 lg:mt-0 lg:min-h-0 lg:w-[54%] lg:[mask-image:linear-gradient(to_right,black_82%,transparent)]" />

      {/* تواصل سريع على اليمين. على الموبايل مكانهم بالهيدر */}
      <ContactButtons
        className="absolute top-[22%] right-6 z-20 hidden flex-col gap-3 md:flex lg:top-[46%] lg:right-4 lg:-translate-y-1/2 xl:right-6"
        button="h-12 w-12 border border-white/20 bg-white/15 backdrop-blur-md"
      />
    </section>
  );
}
