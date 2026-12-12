"use client";

import { createContext, useContext, useState } from "react";

const LandingLanguage = createContext(null);

export function LandingLanguageProvider({ children }) {
  const [german, setGerman] = useState(false);
  return <LandingLanguage.Provider value={{ german, setGerman }}>{children}</LandingLanguage.Provider>;
}

export function useLandingLanguage() {
  return useContext(LandingLanguage);
}
