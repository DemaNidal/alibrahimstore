/**
 * كارد منتج: العبوة طالعة من فوق الكارد، وانعكاسها تحتها.
 * كل لون منتج لحاله، فالكارد بيعرض لون واحد باسمه بدل صف ألوان.
 */
export default function ProductCard({ product, onQuote }) {
  return (
    // flow-root لازم: بدونها الـ -mt تبع العبوة بيرفع الكارد كله بدل ما تطلع منه
    <article className="flow-root rounded-[1.75rem] bg-white px-6 pb-6">
      {/* كل العبوات بتوقف على نفس الخط مهما كان طولها. -mt هو الجزء الطالع من الكارد */}
      <div className="-mt-20">
        <img src={product.image} alt={`${product.name} ${product.color.name}`} className="mx-auto h-56 w-3/5 object-contain object-bottom" />
        {/* الانعكاس: نفس الصورة مقلوبة، وبيبيّن منها أول جزء بس وبيبهت */}
        <div
          aria-hidden="true"
          className="h-12 overflow-hidden opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        >
          <img src={product.image} alt="" className="mx-auto h-56 w-3/5 -scale-y-100 object-contain object-bottom blur-[1px]" />
        </div>
      </div>

      <h3 className="mt-2 text-xl font-medium text-[#1e2a6b]">{product.name}</h3>

      <div className="mt-3 flex flex-wrap gap-2 text-sm text-[#4a5590]">
        <span className="rounded-full bg-[#e6edfd] px-3 py-1">{product.size}</span>
        <span className="flex items-center gap-2 rounded-full border border-[#dfe6f7] px-3 py-1">
          <span aria-hidden="true" className="h-3 w-3 rounded-full ring-1 ring-black/10" style={{ background: product.color.hex }} />
          {product.color.name}
        </span>
      </div>

      <div className="mt-5 space-y-2 text-center font-medium">
        <a href="#quote" onClick={() => onQuote(product)} className="block rounded-full bg-sky-600 py-2.5 text-white transition-colors hover:bg-sky-700">
          اطلب عرض سعر
        </a>
        <a href={`#product-${product.id}`} className="block rounded-full bg-[#e6edfd] py-2.5 text-[#4a5590] transition-colors hover:bg-[#d8e3fb]">
          التفاصيل
        </a>
      </div>
    </article>
  );
}
