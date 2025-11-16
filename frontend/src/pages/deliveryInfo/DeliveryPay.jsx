import React, { useEffect, useState } from "react";
import { useCart } from "../../cartContext/CartContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const DeliveryPay = () => {
  const navigate = useNavigate();
  const { totalCartAmount, apiCart, setRender, render } = useCart();
  const cartItems = apiCart.map((i) => ({
    item: {
      name: i.name,
      price: i.price,
    },
    quantity: i.quantity,
  }));

  const data = new URLSearchParams(window.location.search).get("data");
  useEffect(() => {
    if (data) {
      toast.success("payment successfull.");
    }
  }, []);
  const [proceed, setProceed] = useState(false);
  const [signature, setSignature] = useState(0);
  const [formData, setFormData] = useState({
    amount: totalCartAmount,
    tax_amount: 0,
    total_amount: totalCartAmount,
    transaction_uuid: Math.floor(Math.random() * 10000000),
    product_code: "EPAYTEST",
    product_service_charge: 0,
    product_delivery_charge: 0,
    success_url: "http://localhost:5173/delivery-info",
    failure_url: "http://localhost:5173/pay/failure",
    signed_field_names: "total_amount,transaction_uuid,product_code",
  });

  const sign = async () => {
    const { data } = await axios.post(
      "http://localhost:4000/api/signature",
      formData
    );

    setSignature(data.signature);
  };

  useEffect(() => {
    sign();

    const pay_data = JSON.parse(localStorage.getItem("pay_state"));
    if (pay_data) {
      setDeliveryInfo(pay_data);
    }
  }, []);
  //pay

  const [deliveryInfo, setDeliveryInfo] = useState({
    email: "",
    fullName: "",
    city: "",
    street: "",
    phoneNumber: "",
    items: cartItems,
    paymentMethod: "",
    paymentStatus: "",
    status: "",

    total: totalCartAmount,
  });
  const onChangeHandler = (e) => {
    setDeliveryInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const finishHandler = async () => {
    if (data) {
      // Decode Base64 → JSON
      const decodedString = atob(data);
      const decodedJson = JSON.parse(decodedString);

      if (decodedJson.status === "COMPLETE") {
        if (localStorage.getItem("pay_state")) {
          const pay_data = JSON.parse(localStorage.getItem("pay_state"));
          setDeliveryInfo(pay_data);
          pay_data.paymentStatus = "paid";
          console.log(pay_data);
          const res = await axios.post(
            "http://localhost:4000/api/order",
            pay_data,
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
            localStorage.removeItem("pay_state");
            toast.success(res.data.message);
            const result = await axios.delete(
              "http://localhost:4000/api/cart",
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem(
                    "customer_token"
                  )}`,
                },
              }
            );
            if (result.data.success) {
              setRender(!render);
            }
          }
        }
      }
    }
  };
  const proceedHandler = () => {
    localStorage.setItem("pay_state", JSON.stringify(deliveryInfo));
  };
  const codHandler = async () => {
    console.log(deliveryInfo);
    const fixedInfo = {
      ...deliveryInfo,

      paymentStatus: "pending",
    };
    try {
      const res = await axios.post(
        "http://localhost:4000/api/order",
        fixedInfo,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("customer_token")}`,
          },
        }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        setDeliveryInfo({
          email: "",
          fullName: "",
          city: "",
          street: "",
          phoneNumber: "",
          items: [],
          paymentMethod: "",
          paymentStatus: "",
          status: "",

          total: 0,
        });
        const result = await axios.delete("http://localhost:4000/api/cart", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("customer_token")}`,
          },
        });
        if (result.data.success) {
          setRender(!render);
        }
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  return (
    <>
      <div className=" pt-25 flex fixed top-10 w-[100vw] h-[100vh] flex-col space-y-13 justify-start items-center">
        <p className="cursive-nav text-amber-900 text-4xl font-bold">
          Delivery Details
        </p>
        <input
          className="w-[50%] h-[4vh] border-1 pl-2"
          type="text"
          placeholder="Full Name"
          name="fullName"
          value={deliveryInfo.fullName}
          onChange={onChangeHandler}
        />
        <input
          className="w-[50%] h-[4vh] border-1 pl-2"
          type="email"
          name="email"
          placeholder="Email"
          value={deliveryInfo.email}
          onChange={onChangeHandler}
        />
        <input
          className="w-[50%] h-[4vh] border-1 pl-2"
          type="text"
          name="phoneNumber"
          placeholder="PhoneNumber"
          value={deliveryInfo.phoneNumber}
          onChange={onChangeHandler}
        />
        <div className="flex justify-between gap-4 w-[50%]">
          <input
            className="w-[50%] h-[4vh] border-1 pl-2"
            type="text"
            name="city"
            placeholder="City"
            value={deliveryInfo.city}
            onChange={onChangeHandler}
          />
          <input
            className="w-[50%] h-[4vh] border-1 pl-2"
            type="text"
            name="street"
            placeholder="Street"
            value={deliveryInfo.street}
            onChange={onChangeHandler}
          />
        </div>
        <select
          className="px-5 py-2 border-1"
          name="paymentMethod"
          value={deliveryInfo.paymentMethod}
          onChange={onChangeHandler}
        >
          <option value="">Select Pay Method </option>
          <option value="cod">Cash On Delivery</option>
          <option value="online">Online Pay</option>
        </select>
        {/* <p className="cursive-nav text-4xl text-amber-900 font-bold">
        Rs.{totalCartAmount}
      </p>
      <button className=" px-4 py-2 cursor-pointer bg-green-600 hover:bg-green-700 text-white font-bold ">
        Pay with eSewa
      </button> */}
        {proceed ? (
          <div className=" mt-3 flex flex-col space-y-4">
            <p className="cursive-nav font-bold text-3xl">Esewa Payement</p>
            <p className="cursive-nav font-bold ">Total Amount</p>
            <p className="cursive-nav font-bold">Rs.{formData.total_amount}</p>
            <form
              action="esewa post request/form submission link "
              method="POST"
            >
              <input
                type="hidden"
                id="amount"
                name="amount"
                value={formData.amount}
                required
              />
              <input
                type="hidden"
                id="tax_amount"
                name="tax_amount"
                value={formData.tax_amount}
                required
              />
              <input
                type="hidden"
                id="total_amount"
                name="total_amount"
                value={formData.total_amount}
                required
              />
              <input
                type="hidden"
                id="transaction_uuid"
                name="transaction_uuid"
                value={formData.transaction_uuid}
                required
              />
              <input
                type="hidden"
                id="product_code"
                name="product_code"
                value={formData.product_code}
                required
              />
              <input
                type="hidden"
                id="product_service_charge"
                name="product_service_charge"
                value={formData.product_service_charge}
                required
              />
              <input
                type="hidden"
                id="product_delivery_charge"
                name="product_delivery_charge"
                value={formData.product_delivery_charge}
                required
              />
              <input
                type="hidden"
                id="success_url"
                name="success_url"
                value={formData.success_url}
                required
              />
              <input
                type="hidden"
                id="failure_url"
                name="failure_url"
                value={formData.failure_url}
                required
              />
              <input
                type="hidden"
                id="signed_field_names"
                name="signed_field_names"
                value={formData.signed_field_names}
                required
              />
              <input
                type="hidden"
                id="signature"
                name="signature"
                value={signature}
                required
              ></input>
              <input
                className="border-2 border-amber-50 bg-green-500 text-white font-bold px-5 py-2 hover:bg-green-600 cursor-pointer"
                value="Pay with eSewa"
                type="submit"
              ></input>
            </form>
          </div>
        ) : data ? (
          <button
            onClick={() => {
              finishHandler();
              navigate("/");
            }}
            className="border-1 border-amber-800 px-5 py-2 font-bold hover:bg-amber-900 hover:text-white cursor-pointer"
          >
            Finish
          </button>
        ) : deliveryInfo.paymentMethod === "cod" ? (
          <button
            onClick={() => {
              codHandler();
              navigate("/");
            }}
            className="border-1 border-amber-800 px-5 py-2 font-bold hover:bg-amber-900 hover:text-white cursor-pointer"
          >
            Place Order
          </button>
        ) : (
          <button
            onClick={() => {
              setProceed(!proceed);
              proceedHandler();
            }}
            className="border-1 border-amber-800 px-5 py-2 font-bold hover:bg-amber-900 hover:text-white cursor-pointer"
          >
            Proceed
          </button>
        )}
      </div>
    </>
  );
};

export default DeliveryPay;
