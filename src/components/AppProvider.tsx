"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Lang, translate } from "@/lib/i18n";

type Theme = "dark" | "light";

interface Toast {
  id: number;
  message: string;
  type: "success" | "info" | "warning" | "error";
}

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  t: (key: string) => string;
  toasts: Toast[];
  toast: (message: string, type?: Toast["type"]) => void;
  // Demo walkthrough
  walkthroughActive: boolean;
  walkthroughStep: number;
  startWalkthrough: () => void;
  stopWalkthrough: () => void;
  setWalkthroughStep: (n: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [walkthroughActive, setWalkthroughActive] = useState(false);
  const [walkthroughStep, setWalkthroughStep] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Load persisted preferences
  useEffect(() => {
    const savedLang = (localStorage.getItem("salesyncs-lang") as Lang) || "en";
    const savedTheme =
      (localStorage.getItem("salesyncs-theme") as Theme) || "dark";
    setLangState(savedLang);
    setThemeState(savedTheme);
    setMounted(true);
  }, []);

  // Apply theme class to <html>
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
    localStorage.setItem("salesyncs-theme", theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("salesyncs-lang", lang);
    document.documentElement.lang = lang;
  }, [lang, mounted]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const setTheme = useCallback((tn: Theme) => setThemeState(tn), []);
  const toggleTheme = useCallback(
    () => setThemeState((p) => (p === "dark" ? "light" : "dark")),
    []
  );

  const t = useCallback((key: string) => translate(lang, key), [lang]);

  const toast = useCallback(
    (message: string, type: Toast["type"] = "success") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((tt) => tt.id !== id));
      }, 3200);
    },
    []
  );

  const startWalkthrough = useCallback(() => {
    setWalkthroughStep(0);
    setWalkthroughActive(true);
  }, []);
  const stopWalkthrough = useCallback(() => setWalkthroughActive(false), []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        theme,
        setTheme,
        toggleTheme,
        t,
        toasts,
        toast,
        walkthroughActive,
        walkthroughStep,
        startWalkthrough,
        stopWalkthrough,
        setWalkthroughStep,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
