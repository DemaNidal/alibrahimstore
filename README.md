# الإبراهيم بلاست

واجهة متجر عبوات البلاستيك والزجاج. الزبون بيتصفّح العبوات حسب الاستخدام، وبيطلب عرض سعر (ما في أسعار بالموقع).

## التشغيل

```bash
npm install
npm run dev      # سيرفر التطوير على http://localhost:5173
npm run lint     # فحص الكود
npm run build    # نسخة الإنتاج بمجلد dist
```

## الأدوات

- React 19 + Vite
- Tailwind CSS 4
- خط Cairo، والصفحة عربية من اليمين لليسار (`dir="rtl"`)
- السيرفر رح يكون Flask بمشروع لحاله (لسا ما انبنى)

## مكان الأشياء

| المسار | شو فيه |
|---|---|
| `src/components/Header.jsx` | الهيدر وقائمة الموبايل |
| `src/components/Logo.jsx` | الشعار، كتابة بس |
| `src/components/Hero.jsx` | الهيرو «شو بدك تعبّي؟» |
| `src/components/FillingLine.jsx` | خط التعبئة بالهيرو (الرسم بـ `src/lib/fillingScene.js`) |
| `src/components/ContactButtons.jsx` | زرّين الواتساب والإيميل (الهيدر والهيرو والفوتر) |
| `src/components/PolicyDialog.jsx` | نافذة «سياستنا» (البنود بـ `src/data/policy.js`) |
| `src/components/BackgroundSection.jsx` | السكشن الثاني، المجالات: الفقاعة، العلبة، الأسهم، وألوان كل مجال |
| `src/components/AreasNav.jsx` | دوائر «تصفّح حسب الاستخدام» |
| `src/components/AreaDetails.jsx` | كتابة المجال المختار: العنوان، الوصف، والمميزات |
| `src/components/BottleStage.jsx` | العلبة وانعكاسها وحركة التبديل بين العلب |
| `src/components/ThirdSection.jsx` | السكشن الثالث: المنتجات |
| `src/components/CategoryFilter.jsx` | أزرار أقسام المنتجات |
| `src/components/ProductCard.jsx` | كرت المنتج وانعكاسه |
| `src/components/AboutSection.jsx` | عن الشركة: العنوان، العبوة المايلة، وكروت الأرقام |
| `src/components/FourthSection.jsx` | السكشن الرابع: مراحل الطلب وبطاقة عرض السعر |
| `src/components/OrderSteps.jsx` | المراحل المرقّمة والخطوط المقطّعة بينها |
| `src/components/QuoteForm.jsx` | فورم طلب عرض السعر، بيفتح واتساب برسالة جاهزة |
| `src/components/ServicesSection.jsx` | خدماتنا |
| `src/components/LocationSection.jsx` | زورونا: معلومات التواصل والخريطة |
| `src/components/Footer.jsx` | الفوتر |
| `src/components/SectionTitle.jsx` | عنوان سكشن مع أيقونته |
| `src/components/Reveal.jsx` | ظهور الكروت واحد ورا التاني |
| `src/data/areas.js` | المجالات: الاسم، الصورة، الكتابة، مكان الانعكاس، والألوان |
| `src/data/categories.js` | أقسام المنتجات، نفس أرقام المخزن |
| `src/data/products.js` | المنتجات المعروضة (مؤقتاً، لحد ما ينبنى السيرفر) |
| `src/data/orderSteps.js` | كلام مراحل الطلب |
| `src/data/contact.js` | رقم الواتساب، الإيميل، العنوان، الدوام، ومكان الخريطة |
| `src/data/stats.js` | أرقام الشركة |
| `src/data/services.js` | الخدمات: الاسم، الوصف، والأيقونة |
| `src/data/links.js` | روابط الهيدر والفوتر |
| `src/hooks/useSnapScroll.js` | الانتقال بين السكاشن بحركة سكرول وحدة |
| `src/hooks/useInView.js` | بيعرف إذا السكشن ظاهر، عشان حركات الدخول |
| `src/index.css` | Tailwind، والخط، وكل الحركات (keyframes) |

## إضافة صورة لمجال

1. حط الصورة بـ `src/assets/img/` (الأحسن WebP بخلفية شفافة).
2. بـ `src/data/areas.js` غيّر `image` و `alt` للمجال.
3. إذا الانعكاس طلع بعيد عن العلبة أو راكب عليها، عدّل `reflect`.
