import React, { useEffect, useState } from "react";
import { useCart } from "../../cartContext/CartContext";
import axios from "axios";
const EsewaGate = () => {
  const { totalCartAmount } = useCart();
  const [signature, setSignature] = useState(0);
  const [formData, setFormData] = useState({
    amount: 500,
    tax_amount: 0,
    total_amount: 500,
    transaction_uuid: Math.floor(Math.random() * 10000000),
    product_code: "EPAYTEST",
    product_service_charge: 0,
    product_delivery_charge: 0,
    success_url: "http://localhost:5173/myOrder",
    failure_url: "http://localhost:5173/pay/failure",
    signed_field_names: "total_amount,transaction_uuid,product_code",
  });
  console.log(formData);
  const sign = async () => {
    const { data } = await axios.post(
      "http://localhost:4000/api/payment/signature",
      formData
    );

    setSignature(data.signature);
    console.log(formData);
  };
  useEffect(() => {
    sign();
    console.log(formData);
  }, []);
  return (
    <div>
      <h1>Esewa Payement</h1>
      <p>Total Amount</p>
      <p>Rs.{formData.total_amount}</p>
      <form
        action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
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
  );
};

export default EsewaGate;
