"use client";

import { useEffect, useState } from "react";

type Language = "en" | "ja" | "es";

const copy: Record<Language, {
  name: string;
  title: string;
  subtitle: string;
  continue: string;
  change: string;
}> = {
  en: {
    name: "English",
    title: "Welcome to Japan Green Tea Time",
    subtitle: "Choose the language you'd like to use on JGT. You can change it at any time.",
    continue: "Continue",
    change: "Language",
  },
  ja: {
    name: "日本語",
    title: "Japan Green Tea Timeへようこそ",
    subtitle: "JGTで使用する言語を選んでください。あとからいつでも変更できます。",
    continue: "はじめる",
    change: "言語",
  },
  es: {
    name: "Español",
    title: "Te damos la bienvenida a Japan Green Tea Time",
    subtitle: "Elige el idioma que quieres usar en JGT. Puedes cambiarlo cuando quieras.",
    continue: "Continuar",
    change: "Idioma",
  },
};

const languages: { code: Language; flag: string }[] = [
  { code: "en", flag: "🇬🇧" },
  { code: "ja", flag: "🇯🇵" },
  { code: "es", flag: "🇪🇸" },
];

export default function LanguageOnboarding() {
  const [language, setLanguage] = useState<Language>("en");
  const [ready, setReady] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("jgt-language");
    if (saved === "en" || saved === "ja" || saved === "es") {
      setLanguage(saved);
    } else {
      setShowWelcome(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = language;
    document.documentElement.dataset.jgtLanguage = language;
  }, [language, ready]);

  function chooseLanguage(next: Language) {
    setLanguage(next);
  }

  function confirmLanguage() {
    window.localStorage.setItem("jgt-language", language);
    setShowWelcome(false);
  }

  return (
    <>
      <div className="jgt-language-control">
        <label htmlFor="jgt-language-select">{copy[language].change}</label>
        <select
          id="jgt-language-select"
          value={language}
          onChange={(event) => {
            const next = event.target.value as Language;
            chooseLanguage(next);
            window.localStorage.setItem("jgt-language", next);
          }}
          aria-label="Choose interface language"
        >
          {languages.map((item) => (
            <option key={item.code} value={item.code}>
              {item.flag} {copy[item.code].name}
            </option>
          ))}
        </select>
      </div>

      {ready && showWelcome && (
        <div className="jgt-language-backdrop" role="dialog" aria-modal="true" aria-labelledby="jgt-welcome-title">
          <section className="jgt-language-modal">
            <div className="jgt-language-eyebrow">JAPAN GREEN TEA TIME</div>
            <h1 id="jgt-welcome-title">{copy[language].title}</h1>
            <p>{copy[language].subtitle}</p>
            <div className="jgt-language-options" role="group" aria-label="Available languages">
              {languages.map((item) => (
                <button
                  type="button"
                  key={item.code}
                  className={language === item.code ? "selected" : ""}
                  aria-pressed={language === item.code}
                  onClick={() => chooseLanguage(item.code)}
                >
                  <span>{item.flag}</span>
                  {copy[item.code].name}
                  {language === item.code && <span className="jgt-language-check">✓</span>}
                </button>
              ))}
            </div>
            <button type="button" className="jgt-language-continue" onClick={confirmLanguage}>
              {copy[language].continue}
            </button>
            <small>Japanese remains the language you are learning.</small>
          </section>
        </div>
      )}
    </>
  );
}
