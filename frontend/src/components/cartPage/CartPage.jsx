import React, { useState } from "react";
import { useCart } from "../../cartContext/CartContext";
import { MdDelete } from "react-icons/md";
import axios from "axios";

const CartPage = () => {
  const {
    // cartItem,
    // addCartItem,
    // emptyCart,
    // removeCartItem,
    apiCart,
    setRender,
    render,
  } = useCart();
  // const [quantity, setQuantity] = useState(0);
  return (
    <div className="relative flex flex-col items-center justify-center top-20 mt-17 mb-25 w-[100vw]">
      <p className="text-[5rem] cursive-nav text-amber-900">Your Cart</p>
      <div className="mt-10 p-7 w-[100%] flex flex-col sm:flex-row space-x-7 space-y-7 items-center justify-center   flex-wrap">
        {apiCart.map((i) => {
          return (
            <div
              className=" w-[55%] sm:w-[34%] rounded-2xl md:w-[30%] lg:w-[25%] h-[38vh] sm:h-[43vh] md:h-[44vh] lg:h-[47vh]  sm:p-8 bg-amber-500/10 border-1 border-amber-500 shadow-2xl hover:shadow-amber-700/50 hover:relative hover:-top-2"
              key={i.name}
            >
              <img
                className="w-full h-[40%] sm:h-1/2 object-contain"
                src={i.image}
              />
              <div className="w-full text-center space-y-1 mt-3">
                <p className="italic text-[19px] font-bold ">{i.name}</p>
                <p className="font-bold text-amber-950"> Rs.{i.price} </p>
              </div>
              <div className="flex w-full justify-center mt-5 gap-4">
                <button
                  className="rounded-full h-6 cursor-pointer w-6 hover:bg-amber-800 hover:text-white text-amber-900 border-1 border-amber-800 "
                  onClick={async () => {
                    if (i.quantity > 0) {
                      // removeCartItem(i.id);
                      const res = await axios.post(
                        "http://localhost:4000/api/cart/sub",
                        { item: i.id },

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
                  }}
                >
                  -
                </button>
                <p className="w-[4.5%] animate-bounce text-center">
                  {i.quantity}
                </p>
                <button
                  className="rounded-full h-6 w-6 cursor-pointer hover:bg-amber-800 hover:text-white text-amber-900 border-1 border-amber-800 "
                  onClick={async () => {
                    // if (quantity === 0) setQuantity(i.quantity);
                    // setQuantity((prev) => prev + 1);
                    // addCartItem(i.id);
                    const res = await axios.post(
                      "http://localhost:4000/api/cart/add",
                      { item: i.id },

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
                  }}
                >
                  +
                </button>
              </div>

              <div className="flex px-5  sm:px-1 md:px-3  lg:p-5 justify-between mt-8 lg:mb-9">
                <MdDelete
                  className=" text-2xl md:text-3xl  text-amber-900 hover:scale-125 cursor-pointer"
                  onClick={async () => {
                    // emptyCart(i.id);
                    const res = await axios.post(
                      "http://localhost:4000/api/cart/delete",
                      { item: i.id },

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
                  }}
                />
                <span className=" font-normal sm:font-bold">
                  = Rs.{i.price * i.quantity}
                </span>
              </div>
            </div>
          );
        })}
        {/* {cartItem.map((i) => {
          return (
            <div
              className=" w-[55%] sm:w-[34%] rounded-2xl md:w-[30%] lg:w-[25%] h-[38vh] sm:h-[43vh] md:h-[44vh] lg:h-[47vh]  sm:p-8 bg-amber-500/10 border-1 border-amber-500 shadow-2xl hover:shadow-amber-700/50 hover:relative hover:-top-2"
              key={i.id}
            >
              <img
                className="w-full h-[40%] sm:h-1/2 object-contain"
                src={i.item.image}
              />
              <div className="w-full text-center space-y-1 mt-3">
                <p className="italic text-[19px] font-bold ">{i.item.name}</p>
                <p className="font-bold text-amber-950"> Rs.{i.item.price} </p>
              </div>
              <div className="flex w-full justify-center mt-5 gap-4">
                <button
                  className="rounded-full h-6 cursor-pointer w-6 hover:bg-amber-800 hover:text-white text-amber-900 border-1 border-amber-800 "
                  onClick={() => {
                    if (i.quantity > 0) {
                      setQuantity((prev) => prev - 1);
                      removeCartItem(i.id);
                    }
                  }}
                >
                  -
                </button>
                <p className="w-[4.5%] animate-bounce text-center">
                  {i.quantity}
                </p>
                <button
                  className="rounded-full h-6 w-6 cursor-pointer hover:bg-amber-800 hover:text-white text-amber-900 border-1 border-amber-800 "
                  onClick={() => {
                    if (quantity === 0) setQuantity(i.quantity);
                    setQuantity((prev) => prev + 1);
                    addCartItem(i.id);
                  }}
                >
                  +
                </button>
              </div>

              <div className="flex px-5  sm:px-1 md:px-3  lg:p-5 justify-between mt-8 lg:mb-9">
                <MdDelete
                  className=" text-2xl md:text-3xl  text-amber-900 hover:scale-125 cursor-pointer"
                  onClick={() => emptyCart(i.id)}
                />
                <span className=" font-normal sm:font-bold">
                  = Rs.{i.price * i.quantity}
                </span>
              </div>
            </div>
          );
        })} */}
      </div>
    </div>
  );
};

export default CartPage;
