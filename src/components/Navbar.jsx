import React, { useContext } from "react";
import {ThemeCon} from "../context/ThemeContex";

const Navbar = () => {
  const {theme,setTheme} = useContext(ThemeCon);

  function handleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
    console.log(theme);
  }

  return (
    <div className={`flex justify-between p-4 px-6 border-b items-center border-gray-200 ${theme === "dark" ? "bg-slate-950" : "bg-[#FAF9F6]" } `}>
      <h1 className="text-3xl font-bold ">NexaStore</h1>
      <div className="flex gap-8">
        <button
          type="button"
          onClick={() => {
            handleTheme();
          }}
          className="rounded-lg p-2 px-4 font-semibold bg-[#fffcf3] border border-gray-200 cursor-pointer active:scale-95 transition text-black ease-in-out duration-200"
        >
          Toggle Theme
        </button>
        <button
          type="button"
          className="bg-indigo-800 rounded-lg p-2 px-4 text-white font-semibold cursor-pointer active:scale-95 transition ease-in-out duration-200"
        >
          {" "}
          Login
        </button>
      </div>
    </div>
  );
};

export default Navbar;
