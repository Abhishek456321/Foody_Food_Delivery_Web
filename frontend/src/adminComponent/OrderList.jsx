import axios from "axios";
import React, { useEffect, useState } from "react";
import { BsFillBox2Fill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  // for manual re rendering with updated status useEffect dependencies array

  const [render, setRender] = useState(false);
  const getAllOrders = async () => {
    const res = await axios.get("http://localhost:4000/api/order", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
      },
    });
    console.log(res.data.data);
    setOrders(res.data.data);
  };
  useEffect(() => {
    getAllOrders();
  }, [render]);

  const onchangeHandler = async (e, id) => {
    const name = e.target.name;
    const value = e.target.value;

    const res = await axios.patch(
      `http://localhost:4000/api/order/${id}`,
      { [name]: value },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      }
    );

    setRender(!render);
  };
  return (
    <div className=" flex flex-col space-y-20 p-5 items-center w-[100vw] mt-33 ">
      {orders.map((i) => (
        <div
          key={i._id}
          className="flex border-1 w-[50%] p-7 justify-around items-center"
        >
          <BsFillBox2Fill className="text-6xl text-amber-950" />
          <div className="space-y-2">
            <p>
              <span className="italic font-bold mr-3 text-amber-800">
                Name:
              </span>
              {i.fullName}
            </p>
            <p>
              <span className="italic font-bold mr-3 text-amber-800">
                Address:
              </span>
              {i.address.city} city , {i.address.street} street
            </p>
            <p>
              <span className="italic font-bold mr-3 text-amber-800">
                Payment Method:
              </span>
              {i.paymentMethod === "cod" ? "cash on delivery" : "online"}
            </p>
            <p>
              <span className="italic font-bold mr-3 text-amber-800">
                Phone Number:
              </span>
              {i.phoneNumber}
            </p>
            <div className="space-y-1  my-4 bg-amber-900/20 p-4">
              <p className=" font-bold text-[1.3rem] mb-2 text-amber-800">
                Order items
              </p>
              {i.items.map((j) => (
                <div key={j.item.name} className="flex ">
                  <p>
                    {j.item.name} X {j.quantity}
                  </p>
                </div>
              ))}
            </div>
            <p className="cursive-nav font-bold">
              <span className=" mr-3 cursive-nav text-2xl  text-green-900">
                Total:
              </span>
              Rs. {i.total}
            </p>
          </div>
          <div className="space-x-4">
            <select
              name="paymentStatus"
              className={
                i.paymentStatus === "paid"
                  ? "border-1 border-black px-6 py-3 cursor-pointer text-green-900 font-bold  "
                  : "border-1 border-black px-6 py-3 cursor-pointer text-red-900 font-bold  "
              }
              value={i.paymentStatus}
              onChange={(e) => {
                onchangeHandler(e, i._id);
              }}
            >
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
            </select>
            <select
              name="status"
              className="border-1 px-6 py-3 cursor-pointer  font-bold"
              value={i.status}
              onChange={(e) => {
                onchangeHandler(e, i._id);
              }}
            >
              <option value="processing">Processing</option>
              <option value="outForDelivery">Out For Delivery</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>
          <MdDelete
            onClick={async () => {
              const res = await axios.delete(
                `http://localhost:4000/api/order/${i._id}`,

                {
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem(
                      "admin_token"
                    )}`,
                  },
                }
              );
              if (res.data.success) {
                toast.success(res.data.message);
                setRender(!render);
              }
            }}
            className="text-3xl text-amber-900 cursor-pointer"
          />
        </div>
      ))}
    </div>
  );
};

export default OrderList;
