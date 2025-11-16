import React from "react";
import CartPage from "../../components/cartPage/CartPage";
import NavBar from "../../components/navbar/NavBar";
import Footer from "../../components/footer/Footer";
import { useCart } from "../../cartContext/CartContext";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const Cart = () => {
  const { totalCartAmount, apiCart, setRender, render } = useCart();

  return (
    <>
      <NavBar></NavBar>
      <CartPage></CartPage>
      <div className="h-[0.2vh] bg-amber-950 w-[90vw] mx-auto"></div>
      <div className="flex justify-between w-[90vw] mx-auto mb-20">
        <Link
          className=" font-bold animate-bounce h-[3rem] flex justify-center items-center text-amber-900 border-1 px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-2 lg:px-5 lg:py-3 hover:bg-amber-900 hover:text-white mt-10 "
          to="/menu"
        >
          Continue shopping
        </Link>
        <div className="flex  flex-col sm:flex-row items-center justify-center gap-10 mt-10">
          <p className=" text-[1.2rem]   md:text-3xl lg:text-4xl italic text-red-800 font-bold">
            Total = Rs.{totalCartAmount}
          </p>
          <Link
            to="/delivery-info"
            className="  flex justify-center items-center px-2 py-1 h-[3rem] font-bold text-amber-900 border-1 sm:px-3 sm:py-1 md:px-4 md:py-2 lg:px-5 lg:py-3 hover:bg-amber-900 hover:text-white "
          >
            Checkout Now
          </Link>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
};

export default Cart;
