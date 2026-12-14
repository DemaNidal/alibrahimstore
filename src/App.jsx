import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import BackgroundSection from "./components/BackgroundSection.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BackgroundSection>
          {/* محتوى القسم اللي بعد الهيرو بينحط هون */}
        </BackgroundSection>
      </main>
    </>
  );
}

export default App;
