import React, { useEffect, useState } from "react";

import { FcLike } from "react-icons/fc";
import { FaStar } from "react-icons/fa";
import { useCart } from "../../cartContext/CartContext";
import { toast } from "react-toastify";
import axios from "axios";

const NCard = ({ prop }) => {
  const { _id, name, rating, description, hearts, image, price } = prop;

  // const [quantity, setQuantity] = useState(0);
  const {
    // cartItem,
    // addCartItem,
    // removeCartItem,
    apiCart,
    token,
    render,
    setRender,
  } = useCart();
  const exist = apiCart.find((i) => i.id === _id);
  // useEffect(() => {
  //   setQuantity(exist?.quantity || quantity);
  // }, []);
  if (exist) {
    return (
      <div className="flex  p-10 flex-col w-[65vw] h-[50vh]  space-y-5 md:w-[28vw] md:h-[49vh] sm:w-[36vw] sm:h-[49vh] lg:w-[22vw] lg:h-[50vh] rounded-2xl mt-2 sm:p-6  bg-amber-500/10 shadow-2xl hover:relative hover:-top-2 transition-all duration-200 ease-in-out hover:shadow-amber-500">
        <div className="bg-amber-800/10 relative rounded-2xl w-[98%] h-[60%]">
          <img
            className=" w-full h-full object-contain"
            src={image}
            alt="kebab image"
          />
          <div className=" absolute bottom-0.5  w-[95%] px-2 md:py-1 rounded-3xl left-2 flex justify-between bg-black opacity-70 text-amber-700">
            <p className="text-yellow-400 font-bold">
              <FaStar className="inline" />
              <span className="  text-[11px] md:text-[13px] mx-2">
                {rating}
              </span>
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
          {name}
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
              onClick={async () => {
                if (token) {
                  if (exist.quantity > 0) {
                    // setQuantity((prev) => prev - 1);

                    const res = await axios.post(
                      "http://localhost:4000/api/cart/sub",
                      { item: _id },

                      {
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${localStorage.getItem(
                            "customer_token"
                          )}`,
                        },
                      }
                    );
                    setRender(!render);
                  }
                } else {
                  toast.error("please login.");
                }
              }}
            >
              -
            </button>
            <p className=" mx-2 md:mx-3 w-3 lg:mx-2  text-center animate-bounce  sm:text-[13px] md:text-[1rem] text-amber-950 font-bold italic">
              {exist.quantity}
            </p>
            <button
              className="border-2 cursor-pointer h-[1.7rem] w-[1.7rem] border-amber-800 text-amber-800 hover:bg-amber-700 hover:text-white active:bg-amber-600/60 sm:h-[1.7rem] sm:w-[1.7rem] md:h-[1.9rem] md:w-[1.9rem]  sm:text-[14px] md:text-2xl text-center rounded-full "
              onClick={async () => {
                if (token) {
                  // setQuantity((prev) => prev + 1);
                  // addCartItem(_id, price, {
                  //   _id,

                  //   name,
                  //   rating,
                  //   description,
                  //   hearts,
                  //   image,
                  //   price,
                  // });
                  const res = await axios.post(
                    "http://localhost:4000/api/cart/add",
                    { item: _id },

                    {
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem(
                          "customer_token"
                        )}`,
                      },
                    }
                  );
                  setRender(!render);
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
  } else {
    return (
      <div className="flex  p-10 flex-col w-[65vw] h-[50vh]  space-y-5 md:w-[28vw] md:h-[49vh] sm:w-[36vw] sm:h-[49vh] lg:w-[22vw] lg:h-[50vh] rounded-2xl mt-2 sm:p-6  bg-amber-500/10 shadow-2xl hover:relative hover:-top-2 transition-all duration-200 ease-in-out hover:shadow-amber-500">
        <div className="bg-amber-800/10 relative rounded-2xl w-[98%] h-[60%]">
          <img
            className=" w-full h-full object-contain"
            src={image}
            alt="kebab image"
          />
          <div className=" absolute bottom-0.5  w-[95%] px-2 md:py-1 rounded-3xl left-2 flex justify-between bg-black opacity-70 text-amber-700">
            <p className="text-yellow-400 font-bold">
              <FaStar className="inline" />
              <span className="  text-[11px] md:text-[13px] mx-2">
                {rating}
              </span>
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
          {name}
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
              onClick={async () => {
                if (token) {
                  // if (quantity > 0) {
                  // setQuantity((prev) => prev - 1);
                  // removeCartItem(_id);
                  const res = await axios.post(
                    "http://localhost:4000/api/cart/sub",
                    { item: _id },

                    {
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem(
                          "customer_token"
                        )}`,
                      },
                    }
                  );
                  setRender(!render);
                  // }
                } else {
                  toast.error("please login");
                }
              }}
            >
              -
            </button>
            <p className=" mx-2 md:mx-3 w-3 lg:mx-2  text-center animate-bounce  sm:text-[13px] md:text-[1rem] text-amber-950 font-bold italic">
              {exist?.quantity ? exist.quantity : 0}
            </p>
            <button
              className="border-2 cursor-pointer h-[1.7rem] w-[1.7rem] border-amber-800 text-amber-800 hover:bg-amber-700 hover:text-white active:bg-amber-600/60 sm:h-[1.7rem] sm:w-[1.7rem] md:h-[1.9rem] md:w-[1.9rem]  sm:text-[14px] md:text-2xl text-center rounded-full "
              onClick={async () => {
                if (token) {
                  // setQuantity((prev) => prev + 1);
                  // addCartItem(_id, price, {
                  //   _id,

                  //   name,
                  //   rating,
                  //   description,
                  //   hearts,
                  //   image,
                  //   price,
                  // });
                  const res = await axios.post(
                    "http://localhost:4000/api/cart/add",
                    { item: _id },

                    {
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem(
                          "customer_token"
                        )}`,
                      },
                    }
                  );
                  setRender(!render);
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
  }
};

export default NCard;
