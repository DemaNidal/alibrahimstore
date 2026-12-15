import { useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import BackgroundSection from "./components/BackgroundSection.jsx";
import ThirdSection from "./components/ThirdSection.jsx";
import FourthSection from "./components/FourthSection.jsx";
import FifthSection from "./components/FifthSection.jsx";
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

  return (
    <>
      <Header />
      <main ref={mainRef}>
        <Hero />
        <BackgroundSection />
        <ThirdSection onQuote={addToQuote} />
        <FourthSection details={details} onDetailsChange={setDetails} />
        <FifthSection />
      </main>
    </>
  );
}

export default App;
