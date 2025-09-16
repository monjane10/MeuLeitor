import React, { createContext, useState, useContext, useEffect, ReactNode } from "react";

type ThemeName = "light" | "dark";
type Theme = { background: string; text: string };

const themes: Record<ThemeName, Theme> = {
  light: { background: "#fff", text: "#000" },
  dark: { background: "#121212", text: "#fff" },
};

type ThemeContextType = {
  theme: Theme;
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeName] = useState<ThemeName>("light");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 19 || hour < 6) setThemeName("dark");
    else setThemeName("light");
  }, []);

  const value: ThemeContextType = {
    theme: themes[themeName],
    themeName,
    setThemeName,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};