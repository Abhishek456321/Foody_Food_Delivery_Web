import React, { useEffect, useState } from "react";
import NavBar from "../../components/navbar/NavBar";
import axios from "axios";
import { FaBoxOpen } from "react-icons/fa";
import { GoDotFill } from "react-icons/go";
import { useCart } from "../../cartContext/CartContext";
const MyOrder = () => {
  const [order, setOrder] = useState([]);
  const { render, setRender } = useCart();
  const getOrder = async () => {
    const res = await axios.get("http://localhost:4000/api/order/my-order", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("customer_token")}`,
      },
    });
    console.log(res.data.data);
    if (res.data.success) {
      setOrder(res.data.data);
    }
  };
  useEffect(() => {
    getOrder();
  }, [render]);
  if (!order[0]) {
    return (
      <>
        <NavBar></NavBar>
        <p className="cursive-nav font-bold text-[3rem] mt-50 text-center text-amber-900">
          No orders
        </p>
      </>
    );
  } else {
    return (
      <>
        <NavBar></NavBar>
        <div className="mt-40 flex flex-col justify-center space-y-13  items-center w-[100vw] ">
          {order.map((i) => (
            <div
              key={i._id}
              className="w-[50%] flex justify-around items-center border-1 p-8"
            >
              <FaBoxOpen className="text-[5rem] text-amber-950"></FaBoxOpen>

              <div className="space-y-2 flex flex-col">
                <p>
                  <span className="text-amber-950 italic font-bold">
                    Address:
                  </span>{" "}
                  {i.address.city} city, {i.address.street} street
                </p>
                <div className="flex flex-col bprder-1 bg-amber-600/30 p-4">
                  {i.items.map((j) => (
                    <p>
                      {j.item.name} X {j.quantity}
                    </p>
                  ))}
                </div>

                <p className="italic font-bold flex space-x-8">
                  <span> Total Rs. {i.total}</span>
                  <div className="flex justify-center items-center">
                    {" "}
                    <GoDotFill
                      className={
                        i.paymentStatus === "paid"
                          ? "text-green-700 font-bold"
                          : "text-red-500 font-bold"
                      }
                    ></GoDotFill>
                    <span
                      className={
                        i.paymentStatus === "paid"
                          ? "text-green-700 font-bold"
                          : "text-red-500 font-bold"
                      }
                    >
                      {i.paymentStatus}
                    </span>
                  </div>
                </p>
              </div>
              <p className="flex justify-center items-center">
                <GoDotFill
                  className={
                    i.status === "processing"
                      ? "text-green-700 font-bold"
                      : i.status === "outForDelivery"
                      ? "text-yellow-600 font-bold"
                      : "text-red-500 font-bold"
                  }
                ></GoDotFill>
                <span
                  className={
                    i.status === "processing"
                      ? "text-green-700 font-bold"
                      : i.status === "outForDelivery"
                      ? "text-yellow-600 font-bold"
                      : "text-red-500 font-bold"
                  }
                >
                  {i.status}
                </span>
              </p>
              <button
                onClick={async () => {
                  const res = await axios.delete(
                    `http://localhost:4000/api/order/${i._id}`,
                    {
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem(
                          "customer_token"
                        )}`,
                      },
                    }
                  );
                  if (res.data.success) {
                    setRender(!render);
                  }
                }}
                className=" px-4 py-1 font-bold hover:bg-amber-900 hover:text-white hover:cursor-pointer border-1 border-amber-900"
              >
                {i.status === "delivered" ? "Received" : "Cancel"}
              </button>
            </div>
          ))}
        </div>
      </>
    );
  }
};

export default MyOrder;
