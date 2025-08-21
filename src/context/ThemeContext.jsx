import { useState } from "react";
import { createContext } from "react";
export const ThemeContext = createContext(null);
const lightTheme = {
  background: "#ffffff",
  text: "#222222",
  primary: "#1976d2",
};

const darkTheme = {
  background: "#121212",
  text: "#ffffff",
  primary: "#bb86fc",
};
const ThemeContextProvider = ({ children }) => {
  const [theme, setTheme] = useState(lightTheme);
  function toggleTheme() {
    setTheme((prev) => (prev === lightTheme ? darkTheme : lightTheme));
  }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, lightTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContextProvider;
