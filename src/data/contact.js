// رقم الواتساب اللي بتوصل عليه طلبات الأسعار: مع مقدمة الدولة، أرقام بس، بدون + ولا 00 ولا مسافات.
export const whatsappNumber = "972528207902";
// نفس الرقم زي ما بيبيّن للزبون
export const whatsappLabel = "+972 52-820-7902";
// رابط بيفتح محادثة واتساب معنا. text: رسالة جاهزة (اختياري)
export const whatsappUrl = (text) =>
  `https://wa.me/${whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const email = "ibplast638@gmail.com";

// موقع المتجر على الخريطة، ولأزرار التوجيه
export const location = { lat: 32.203213, lng: 35.270168 };
// العنوان والدوام زي ما بيبيّنوا للزبون. طول ما هم فاضيين، سطرهم مخفي
export const address = "فلسطين، نابلس، جبل جرزيم";
export const hours = "يومياً من 7 الصبح لـ 3 العصر، ما عدا السبت";
