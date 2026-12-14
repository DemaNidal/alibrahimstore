# متجر الإبراهيم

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
| `src/components/Hero.jsx` | الهيرو «شو بدك تعبّي؟» |
| `src/components/BackgroundSection.jsx` | سكشن المجالات: الفقاعة، العلبة، الأسهم، وألوان كل مجال |
| `src/components/AreasNav.jsx` | دوائر «تصفّح حسب الاستخدام» |
| `src/components/BottleStage.jsx` | العلبة وانعكاسها وحركة التبديل بين العلب |
| `src/data/areas.js` | المجالات: الاسم، الصورة، مكان الانعكاس، والألوان |
| `src/hooks/useSnapScroll.js` | الانتقال بحركة سكرول وحدة من الهيرو للسكشن |
| `src/hooks/useInView.js` | بيعرف إذا السكشن ظاهر، عشان حركات الدخول |
| `src/index.css` | Tailwind، والخط، وكل الحركات (keyframes) |

## إضافة صورة لمجال

1. حط الصورة بـ `src/assets/img/` (الأحسن WebP بخلفية شفافة).
2. بـ `src/data/areas.js` غيّر `image` و `alt` للمجال.
3. إذا الانعكاس طلع بعيد عن العلبة أو راكب عليها، عدّل `reflect`.
