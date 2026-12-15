/**
 * السكشن الخامس: زواياه اللي فوق مدوّرة، وراكب فوق آخر السكشن الرابع (z-10 و -mt بقد التدويرة)،
 * وبيجي بعد بطاقة طلب عرض السعر. لما توصله بيضل فوقه 4% من الشاشة مبيّن فيها طرف الرابع.
 * لسا فاضي، محتواه بينحط جوّا الـ div.
 */
export default function FifthSection() {
  return (
    <section className="relative z-10 -mt-[2rem] min-h-[96svh] scroll-mt-[4svh] rounded-t-[2rem] bg-[#f0f5fe] lg:-mt-[3.5rem] lg:rounded-t-[3.5rem]">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:pt-14"></div>
    </section>
  );
}
