import React, { useEffect, useState } from "react";

import { FcLike } from "react-icons/fc";
import { FaStar } from "react-icons/fa";
import { useCart } from "../../cartContext/CartContext";
import { toast } from "react-toastify";

const Card = ({ prop }) => {
  const { id, title, name, rating, description, hearts, image, price, type } =
    prop;

  const [quantity, setQuantity] = useState(0);
  const {
    cartItem,
    addCartItem,
    removeCartItem,
    totalCartAmount,
    totalCartItems,
    token,
  } = useCart();
  // console.log("sum : ", totalCartAmount);
  // console.log("items : ", totalCartItems);

  return (
    <div className="flex  p-8 flex-col w-[100%] space-y-5 md:w-[27vw] sm:w-[30vw] lg:w-[21vw] rounded-2xl mt-2 sm:p-6  bg-amber-500/10 shadow-2xl hover:relative hover:-top-2 transition-all duration-200 ease-in-out hover:shadow-amber-500">
      <div className="bg-amber-800/10 relative rounded-2xl w-[98%] h-[60%]">
        <img
          className=" w-full h-full object-contain"
          src={image}
          alt="kebab image"
        />
        <div className=" absolute bottom-0.5  w-[95%] px-2 md:py-1 rounded-3xl left-2 flex justify-between bg-black opacity-70 text-amber-700">
          <p className="text-yellow-400 font-bold">
            <FaStar className="inline" />
            <span className="  text-[11px] md:text-[13px] mx-2">{rating}</span>
          </p>
          <p className="text-red-600 font-bold">
            <FcLike className="inline text-[1.3rem]" />
            {hearts ? (
              <span className="  text-[11px] md:text-[13px] mx-2">
                {hearts}
              </span>
            ) : (
              <span className="  text-[11px] md:text-[13px] mx-2">69</span>
            )}
          </p>
        </div>
      </div>
      <h3 className="font-bold sm:text-[1rem] lg:text-2xl italic text-amber-800">
        {title}
      </h3>
      <p className="font-bold italic  text-[12px] sm:text-[14px] ">
        {description}
      </p>
      <div className="flex justify-between gap-2 text-amber-700 mt-3">
        <p className="font-sans font-bold  text-[14px] sm:text-[15px] md:text-[1rem] lg:text-[1.1rem]">
          Rs.{price}
        </p>
        <div className="flex sm:justify-center ">
          <button
            className=" border-2 cursor-pointer h-[1.7rem] w-[1.7rem] border-amber-800 text-amber-800 hover:bg-amber-700 hover:text-white active:bg-amber-600/60 sm:h-[1.7rem] sm:w-[1.7rem] md:h-[1.9rem] md:w-[1.9rem]  sm:text-[14px] md:text-2xl text-center rounded-full "
            onClick={() => {
              if (token) {
                if (quantity > 0) {
                  setQuantity((prev) => prev - 1);
                  removeCartItem(id);
                }
              } else {
                toast.error("please login.");
              }
            }}
          >
            -
          </button>
          <p className=" mx-2 md:mx-3 w-3 lg:mx-2  text-center animate-bounce  sm:text-[13px] md:text-[1rem] text-amber-950 font-bold italic">
            {quantity}
          </p>
          <button
            className="border-2 cursor-pointer h-[1.7rem] w-[1.7rem] border-amber-800 text-amber-800 hover:bg-amber-700 hover:text-white active:bg-amber-600/60 sm:h-[1.7rem] sm:w-[1.7rem] md:h-[1.9rem] md:w-[1.9rem]  sm:text-[14px] md:text-2xl text-center rounded-full "
            onClick={() => {
              if (token) {
                setQuantity((prev) => prev + 1);
                addCartItem(id, price, {
                  id,
                  title,
                  name,
                  rating,
                  description,
                  hearts,
                  image,
                  price,
                  type,
                });
              } else {
                toast.error("please login.");
              }
            }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
