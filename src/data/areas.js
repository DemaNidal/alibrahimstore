import medicalBottle from "../assets/img/medicine_bottle_pills_transparent_corrected.png";
import cosmeticsBottle from "../assets/img/serum_bottle_no_label_no_shadow.png";
import cleaningBottle from "../assets/img/soap_bottle_transparent_body.png";
import foodBottle from "../assets/img/ZfowGSJVdWzHtjlPCm0DaZ_1797242274063_na1fn_L2hvbWUvdWJ1bnR1L21pbGtfYm90dGxlX2dsYXNzX3RyYW5zcGFyZW50.webp";

// مجالات الاستخدام بالترتيب اللي بتبيّن فيه (من اليمين للشمال).
// المجال اللي لسا ما إله صورة بياخد صورة العلبة الطبية لحد ما تنضاف صورته.
// reflect: من وين بيبلّش الانعكاس (% من طول الصورة)، عشان يلزق تحت آخر جزء ظاهر بالصورة.
// title / description / features: الكتابة اللي جنب العلبة.
// tint: ألوان الفقاعة والتموّجات والإضاءة لكل مجال: deep غامق، mid وسط، light فاتح.
export const areas = [
  { id: "cosmetics", label: "تجميل", image: cosmeticsBottle, alt: "علبة سيروم زجاج مع قطّارة", reflect: 83,
    tint: { deep: "#c98a4b", mid: "#e6b984", light: "#f6e4cc" },
    title: "عبوات التجميل",
    description: "عبوات زجاج وبلاستيك للسيروم والكريمات والزيوت والعطور، بأشكال بتعطي منتجك مظهر أنيق.",
    features: ["زجاج شفاف وملوّن", "قطّارات ومضخّات وبخّاخات", "إغلاق محكم ما بيسرّب", "أحجام من الصغير للكبير"] },
  { id: "food", label: "غذائي", image: foodBottle, alt: "قنينة حليب زجاج مع رشّة حليب", reflect: 72.5,
    tint: { deep: "#6aa863", mid: "#a9d4a0", light: "#e3f1dd" },
    title: "عبوات غذائية",
    description: "عبوات للعصائر والحليب والصوصات والبهارات، بتحافظ على الطعم والجودة.",
    features: ["مواد مناسبة للاستخدام الغذائي", "إغلاق محكم بيحافظ على الطزاجة", "زجاج وبلاستيك PET", "سهلة التعبئة والتخزين"] },
  { id: "medical", label: "طبي", image: medicalBottle, alt: "علبة دواء بلاستيك مع حبوب", reflect: 84,
    tint: { deep: "#4c84e0", mid: "#8fb4ec", light: "#d6e5fa" },
    title: "عبوات طبية",
    description: "عبوات لحفظ ونقل الأدوية والمكمّلات والمستلزمات الطبية، بتحمي المحتوى من الرطوبة والضو.",
    features: ["مقاومة عالية للمواد الكيميائية", "إغلاق محكم", "متينة وثابتة", "شفافة أو معتمة حسب الحاجة"] },
  { id: "storage", label: "تخزين", image: medicalBottle, alt: "علبة بلاستيك", reflect: 84,
    tint: { deep: "#5b8fa8", mid: "#9ec3d3", light: "#dfeef3" },
    title: "عبوات التخزين",
    description: "مرطبانات وعلب بأحجام مختلفة لتخزين الحبوب والمواد الجافة والقطع الصغيرة، بالبيت أو المحل أو المستودع.",
    features: ["أحجام متعددة", "أغطية محكمة", "بتترتّب فوق بعض", "قابلة لإعادة الاستخدام"] },
  { id: "cleaning", label: "تنظيف", image: cleaningBottle, alt: "عبوة صابون شفافة مع رغوة", reflect: 95.8,
    tint: { deep: "#36aebf", mid: "#8dd6df", light: "#d8f2f5" },
    title: "عبوات التنظيف",
    description: "عبوات قوية لسوائل الجلي والغسيل والمعقّمات، سهلة المسك والصب.",
    features: ["بلاستيك متين ومقاوم للكيماويات", "مقابض وأغطية سهلة الصب", "رشّاشات ومضخّات", "أحجام منزلية وتجارية"] },
  { id: "disposable", label: "استعمال مرة واحدة", image: medicalBottle, alt: "علبة بلاستيك", reflect: 84,
    tint: { deep: "#9583d3", mid: "#c4b8eb", light: "#ebe6fa" },
    title: "استعمال لمرة واحدة",
    description: "كاسات وعلب وصحون للمطاعم والمقاهي والمناسبات، خفيفة وعملية ومناسبة للطلبات الكبيرة.",
    features: ["خفيفة وعملية", "أغطية محكمة للطلبات الخارجية", "أحجام متعددة", "للمشروبات والأكل"] },
];


// السطر الصغير تحت الزر، نفسه لكل المجالات
export const quoteNote = "الكميات والأسعار حسب طلبك، اطلب عرض سعر ومنرد عليك.";
