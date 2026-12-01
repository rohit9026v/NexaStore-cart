import React, { createContext, useState } from "react";

const ThemeCon = createContext(null);

const ThemeContex = ({ children }) => {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeCon.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeCon.Provider>
  );
};

export default ThemeContex;
export { ThemeCon };
