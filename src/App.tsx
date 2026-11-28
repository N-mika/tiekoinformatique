import Navbar from "./Component/Navbar";
import Footer from "./Section/Footer";
import Hero from "./Section/Hero";
import Contact from "./Section/Contact";
import Realization from "./Section/Realisation";
import About from "./Section/About";
import Service from "./Section/Service";
import Process from "./Section/Process";
import Technologi from "./Section/Technologi";
import Why from "./Section/Why";

import { useEffect } from "react";

const App = () => {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <Service />
        <About />
        <Why />
        <Technologi />
        <Realization />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
export default App;