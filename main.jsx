import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import header from "./components/Header.jsx";
import searchandfilters from "./components/SearchandFilters.jsx";
import productgrid from "./components/Productgrid.jsx";
import productmodal from "./components/ProductModal.jsx";
import cartdrawer from "./components/CartDrawer.jsx";
import checkoutmodal from "./components/CheckoutModal.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);