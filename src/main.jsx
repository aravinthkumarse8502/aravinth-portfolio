import React from "react";
import { createRoot } from "react-dom/client";
import { useLanguage } from "./i18n";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Works } from "./components/Works";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { ClickBurst } from "./components/ClickBurst";
import "@fontsource/anton/latin-400.css";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "./style.css";

function App() {
  const { language, setLanguage, copy } = useLanguage();
  return <>
    <ClickBurst />
    <Header copy={copy} language={language} onLanguage={setLanguage} />
    <main>
      <Hero copy={copy.hero} />
      <Skills copy={copy.skills} />
      <div className="wrap">
        <Works copy={copy.works} />
        <About copy={copy.about} />
        <Contact copy={copy.contact} />
      </div>
    </main>
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
