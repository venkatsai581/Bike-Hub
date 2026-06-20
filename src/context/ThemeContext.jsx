/*
====================================================
ThemeContext.jsx
----------------------------------------------------
Purpose:
Manage Light and Dark Theme.

Concepts:
✔ Context API
✔ useState
====================================================
*/

import {
  createContext,
  useState
} from "react";

export const ThemeContext =
  createContext();

function ThemeProvider({
  children
}) {
  const [darkMode,
    setDarkMode] =
    useState(false);

  const toggleTheme = () => {
    setDarkMode(
      !darkMode
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;