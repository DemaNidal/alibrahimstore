import amberBottle from "../assets/img/amber-bottle.webp";
import blueBottle from "../assets/img/blue-bottle.webp";
import goldJar from "../assets/img/gold-jar.webp";
import orangeBottle from "../assets/img/orange-bottle.webp";
import whiteDropper from "../assets/img/white-dropper.webp";
import whiteJar from "../assets/img/white-jar.webp";

// منتجات السكشن الثالث. مؤقتاً مكتوبة هون، ولاحقاً بتيجي من السيرفر.
// id و categoryId نفس أرقام المخزن. كل لون منتج لحاله.
// image: العبوة لحالها بخلفية شفافة، ومقصوصة على قدها من تحت عشان الانعكاس يلزق فيها.
export const products = [
  { id: 316, name: "علب نص قبة", categoryId: 3, size: "125 مل", color: { name: "برتقالي", hex: "#F97316" }, image: orangeBottle },
  { id: 180, name: "زجاج غطاء كولا", categoryId: 4, size: "300 مل", color: { name: "بني", hex: "#92400E" }, image: amberBottle },
  { id: 219, name: "جار 3 سن", categoryId: 3, size: "300 مل", color: { name: "أبيض", hex: "#F8FAFC" }, image: whiteJar },
  { id: 61, name: "علب بلاستيكية LB ال بي", categoryId: 3, size: "800 مل", color: { name: "أزرق", hex: "#2563EB" }, image: blueBottle },
  { id: 187, name: "جار مجور", categoryId: 3, size: "500 مل", color: { name: "ذهبي", hex: "#D4AF37" }, image: goldJar },
  { id: 168, name: "قطرة", categoryId: 2, size: "8 مل", color: { name: "أبيض", hex: "#F8FAFC" }, image: whiteDropper },
];
