import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ThemeCon from "./context/ThemeContex";
import  CartCon  from "./context/CartContext.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeCon>
    <CartCon>
      <App />
    </CartCon>
  </ThemeCon>,
);
