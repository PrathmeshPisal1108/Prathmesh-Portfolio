import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

// Default context shape for safe fallback & autocompletion
export const ThemeContext = createContext({
  dark: true,
  theme: "dark",
  setDark: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  // Initialize theme from localStorage with system preference fallback and SSR/try-catch safety
  const [dark, setDark] = useState(() => {
    try {
      if (typeof window === "undefined") return true;

      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark") return true;
      if (savedTheme === "light") return false;

      // Check OS/system color scheme preference
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
        return false;
      }
      return true; // Default to modern dark theme
    } catch {
      return true;
    }
  });

  // Keep DOM class and localStorage in sync whenever dark state changes
  useEffect(() => {
    try {
      const root = document.documentElement;
      if (dark) {
        root.classList.add("dark");
        root.classList.remove("light");
        root.style.colorScheme = "dark";
      } else {
        root.classList.remove("dark");
        root.classList.add("light");
        root.style.colorScheme = "light";
      }
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Gracefully handle sandboxed/restricted iframe environments
    }
  }, [dark]);

  // Listen to OS system color scheme changes if user hasn't explicitly set a preference
  useEffect(() => {
    try {
      if (typeof window === "undefined" || !window.matchMedia) return;
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      const handleChange = (e) => {
        const savedTheme = localStorage.getItem("theme");
        if (!savedTheme) {
          setDark(e.matches);
        }
      };

      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    } catch {
      // Ignore media query errors on older environments
    }
  }, []);

  // Memoized toggle function
  const toggleTheme = useCallback(() => {
    setDark((prev) => !prev);
  }, []);

  // Memoized value to prevent unnecessary re-renders of consumers
  const contextValue = useMemo(
    () => ({
      dark,
      theme: dark ? "dark" : "light",
      setDark,
      toggleTheme,
    }),
    [dark, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook for easier and cleaner usage across components
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export default ThemeProvider;
