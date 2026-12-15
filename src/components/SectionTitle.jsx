/** عنوان سكشن مع أيقونته، بيظهر بحركة لفوق لما يوصل السكشن. الأيقونة بتاخد لون العنوان */
export default function SectionTitle({ icon: Icon, shown, children }) {
  return (
    <h2
      className={`flex items-center gap-3 text-lg font-bold text-[#1e2a6b] transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none sm:text-xl ${
        shown ? "opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <Icon className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      {children}
    </h2>
  );
}
