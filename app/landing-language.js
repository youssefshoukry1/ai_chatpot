"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import germanCopy from "./german-copy";

const languageKey = "shopreply-language";
const LandingLanguage = createContext({ german: false, setGerman: () => {}, t: value => value });

export function LandingLanguageProvider({ children }) {
  const [german, setGermanState] = useState(false);

  useEffect(() => {
    try {
      setGermanState(window.localStorage.getItem(languageKey) === "de");
    } catch {
      // The language switch still works when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = german ? "de" : "en";
  }, [german]);

  function setGerman(next) {
    setGermanState(next);
    try {
      window.localStorage.setItem(languageKey, next ? "de" : "en");
    } catch {
      // Keep the new language for this visit.
    }
  }

  const t = useCallback(value => (
    german && typeof value === "string" && Object.hasOwn(germanCopy, value) ? germanCopy[value] : value
  ), [german]);

  return <LandingLanguage.Provider value={{ german, setGerman, t }}>{children}</LandingLanguage.Provider>;
}

export function useLandingLanguage() {
  return useContext(LandingLanguage);
}

export function LocalizedText({ children }) {
  const { t } = useLandingLanguage();
  return t(children);
}
