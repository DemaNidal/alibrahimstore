import { useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import BackgroundSection from "./components/BackgroundSection.jsx";
import ThirdSection from "./components/ThirdSection.jsx";
import FourthSection from "./components/FourthSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import LocationSection from "./components/LocationSection.jsx";
import Footer from "./components/Footer.jsx";
import useSnapScroll from "./hooks/useSnapScroll.js";

function App() {
  const mainRef = useRef(null);
  useSnapScroll(mainRef);

  // تفاصيل طلب السعر: بيكتبها الزبون بالفورم، وكبسة «اطلب عرض سعر» بكرت المنتج بتضيف عليها سطر
  const [details, setDetails] = useState("");
  const addToQuote = (p) => {
    const item = `${p.name}، ${p.size}، ${p.color.name}`;
    setDetails((d) => (d.includes(item) ? d : `${d.trim() ? `${d.trimEnd()}\n` : ""}${item}، الكمية: `));
  };

  // المختار بالسكشنين محفوظ هون، عشان روابط الفوتر تقدر تغيّره
  const [area, setArea] = useState({ id: "medical", dir: 1 });
  const [category, setCategory] = useState("all");

  return (
    <>
      <Header />
      <main ref={mainRef}>
        <Hero />
        <BackgroundSection selection={area} onSelectionChange={setArea} />
        <ThirdSection category={category} onCategoryChange={setCategory} onQuote={addToQuote} />
        <FourthSection details={details} onDetailsChange={setDetails} />
        <ServicesSection />
        <LocationSection />
      </main>
      <Footer onCategory={setCategory} onArea={(id) => setArea({ id, dir: 1 })} />
    </>
  );
}

export default App;
