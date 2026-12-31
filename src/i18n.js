import { useEffect, useState } from "react";
import en from "./locales/en.json";
import ta from "./locales/ta.json";

const catalogs = { en, ta };
const key = "portfolio.language";

function initialLanguage() {
  try {
    const saved = localStorage.getItem(key);
    if (Object.hasOwn(catalogs, saved)) return saved;
  } catch {
    // Storage may be blocked by browser settings.
  }
  return navigator.language.split("-")[0] === "ta" ? "ta" : "en";
}

export function useLanguage() {
  const [language, setLanguage] = useState(initialLanguage);
  const copy = catalogs[language];
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${copy.hero.name} — ${copy.hero.role}`;
    try {
      localStorage.setItem(key, language);
    } catch {
      // Keep the language in memory for this visit.
    }
  }, [language, copy]);
  return { language, setLanguage, copy };
}
