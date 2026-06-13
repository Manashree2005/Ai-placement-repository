import { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {

  const [theme, setTheme] = useState("purple");

  const themes = {
    purple: {
      bg: "bg-slate-950",
      card: "bg-slate-900",
      primary: "bg-purple-600"
    },

    dark: {
      bg: "bg-black",
      card: "bg-zinc-900",
      primary: "bg-gray-700"
    },

    blue: {
      bg: "bg-blue-950",
      card: "bg-blue-900",
      primary: "bg-blue-600"
    },

    pink: {
      bg: "bg-pink-950",
      card: "bg-pink-900",
      primary: "bg-pink-600"
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        themes
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}