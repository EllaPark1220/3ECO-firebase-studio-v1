"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type A11yContextType = {
  fontSize: number;
  incrementFontSize: () => void;
  decrementFontSize: () => void;
};

const A11yContext = createContext<A11yContextType | undefined>(undefined);

export function A11yProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState(16);

  useEffect(() => {
    const saved = localStorage.getItem("a11y-font-size");
    if (saved) setFontSize(parseInt(saved, 10));
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    localStorage.setItem("a11y-font-size", fontSize.toString());
  }, [fontSize]);

  const incrementFontSize = () => setFontSize((s) => Math.min(s + 2, 28));
  const decrementFontSize = () => setFontSize((s) => Math.max(s - 2, 14));

  return (
    <A11yContext.Provider value={{ fontSize, incrementFontSize, decrementFontSize }}>
      {children}
    </A11yContext.Provider>
  );
}

export const useA11y = () => {
  const context = useContext(A11yContext);
  if (!context) throw new Error("useA11y must be used within A11yProvider");
  return context;
};