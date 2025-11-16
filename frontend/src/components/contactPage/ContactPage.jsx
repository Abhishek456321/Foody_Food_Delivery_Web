import React, { useState } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { IoCall } from "react-icons/io5";
import { CiMail } from "react-icons/ci";
import { toast } from "react-toastify";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    address: "",
    dish: "",
    query: "",
  });
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(formData);
    toast.success("Query submitted successfully.");
    setFormData({
      name: "",
      phoneNumber: "",
      email: "",
      address: "",
      dish: "",
      query: "",
    });
  };
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  return (
    <div className="mt-23  mb-20 flex flex-col space-y-3 ">
      <div>
        <p className="cursive-nav  text-3xl md:text-5xl font-extrabold text-center text-amber-800 pt-5">
          Connect with us
        </p>
      </div>
      <div className="w-[100vw] mt-10 sm:mt-0 h-[100vh] space-y-2 mx-auto flex flex-col md:flex-row justify-center md:space-x-2 lg:space-x-5 items-center ">
        <div className=" rounded-2xl space-y-5 p-3 flex  space-x-4 justify-center flex-col w-[75%] sm:w-[50%]  md:h-[50%] md:w-[40%] lg:w-[30%]">
          <div className="flex flex-col justify-center items-center  rounded-2xl space-y-3 bg-amber-700/20 md:p-2 p-4">
            <div className="flex space-x-2 lg:space-x-3 ">
              <IoLocationOutline className=" font-bold text-2xl  mt-1 sm:mt-2" />
              <p className="mt-1 font-bold  text-[1rem] md:text-[1.3rem] italic">
                Our Headquater
              </p>
            </div>
            <p className=" ml-5 md:ml-10">Biratnagar-15, Province-1</p>
          </div>
          <div className="flex flex-col justify-center items-center  rounded-2xl space-y-3 bg-amber-700/20 md:p-2 p-4">
            <div className="flex space-x-2 lg:space-x-3  ">
              <IoCall className=" font-bold text-2xl mt-1 sm:mt-2" />
              <p className="mt-1 font-bold text-[1rem] md:text-[1.3rem] italic">
                Contact Number
              </p>
            </div>
            <p className="  md:ml-10">+977 9822221122</p>
          </div>
          <div className="flex flex-col justify-center items-center  rounded-2xl space-y-3 bg-amber-700/20 md:p-2 p-4">
            <div className="flex space-x-6 lg:space-x-3 ">
              <CiMail className=" font-bold text-2xl mt-1 sm:mt-2" />
              <p className="mt-1 font-bold text-[1rem] md:text-[1.3rem] italic">
                Email Address
              </p>
            </div>
            <p className=" ml-5 md:ml-10">Nex_pvt_ltd.000@gmail.com</p>
          </div>
        </div>
        <form
          onSubmit={submitHandler}
          className="flex flex-col rounded-2xl justify-center space-y-7 h-[100%] w-[80%] sm:w-[70%] md:space-y-8 lg:space-y-10  md:h-[85%] lg:h-[80%] md:w-[50%] lg:w-[45%] xl:w-[35%] bg-amber-700/10 border-1 mt-8 border-amber-400"
        >
          <input
            className="w-[90%] font-bold mx-auto h-[7%] lg:h-[7%] px-3 border-2  rounded border-amber-900/50"
            type="text"
            placeholder="Full Name"
            name="name"
            onChange={handleChange}
            value={formData.name}
          />
          <input
            className="w-[90%] font-bold mx-auto h-[7%] lg:h-[7%]  px-3 border-2  rounded border-amber-900/50"
            type="text"
            placeholder="Phone Number"
            name="phoneNumber"
            onChange={handleChange}
            value={formData.phoneNumber}
          />
          <input
            className="w-[90%] font-bold mx-auto h-[7%] lg:h-[7%]  px-3 border-2  rounded border-amber-900/50"
            type="text"
            placeholder="Email Address"
            name="email"
            onChange={handleChange}
            value={formData.email}
          />
          <input
            className="w-[90%] font-bold mx-auto h-[7%] lg:h-[7%]  px-3 border-2  rounded border-amber-900/50"
            type="text"
            placeholder="Address"
            name="address"
            onChange={handleChange}
            value={formData.address}
          />
          <input
            className="w-[90%] font-bold mx-auto h-[7%] lg:h-[7%]  px-3 border-2  rounded border-amber-900/50"
            type="text"
            placeholder="Dish Name"
            name="dish"
            onChange={handleChange}
            value={formData.dish}
          />
          <textarea
            className="w-[90%] font-bold mx-auto md:pt-2 lg:pt-3 h-[12%] lg:h-[14%]  px-3 border-2  rounded border-amber-900/50"
            placeholder="Query ?"
            name="query"
            onChange={handleChange}
            value={formData.query}
          ></textarea>
          <button
            className="border-2 w-[90%] h-[7%] lg:h-[7%]   font-bold cursor-pointer hover:bg-amber-900/60   hover:text-white mx-auto rounded border-amber-900/50"
            type="submit"
          >
            Submit Query
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
