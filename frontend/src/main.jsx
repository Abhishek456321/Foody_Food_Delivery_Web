import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./cartContext/CartContext.jsx";
import { ToastContainer, toast } from "react-toastify";

createRoot(document.getElementById("root")).render(
  <CartProvider>
    <ToastContainer
      position="top-center"
      autoClose={2000}
      hideProgressBar={false}
      closeOnClick
      style={{
        width: "300px",
        height: "100px",
        marginTop: "20px",
      }}
    />
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </CartProvider>
);
