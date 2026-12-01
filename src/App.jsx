import React, { createContext, useContext, useState } from "react";
import Navbar from "./components/Navbar";
import CartPanel from "./components/CartPanel";
import Products from "./components/Products";
import { ThemeCon } from "./context/ThemeContex";


const App = () => {

  const {theme,setTheme} = useContext(ThemeCon)

  return (
    <div className={`flex flex-col ${theme === "dark" ? "bg-slate-900 text-white" : "bg-[#ffff]"}`}>
      <Navbar />
      <div className="flex">
        <Products />
        <CartPanel />
      </div>
    </div>
  );
};

export default App;
