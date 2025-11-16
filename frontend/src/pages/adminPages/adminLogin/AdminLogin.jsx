import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:4000/api/user/admin",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        localStorage.setItem("admin_token", res.data.token);
        navigate("/foody-admin/home");
      } else {
        toast.error(res.data.message);
        navigate("/foody-admin");
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  const changeHandler = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    console.log(formData);
  };
  return (
    <div className="border-2 border-amber-50 h-[100vh] flex justify-center items-center w-[100vw] bg-amber-900 fixed top-0">
      <form
        className="flex flex-col space-y-4 h-[40%] w-[80%] sm:w-[70%] md:w-[54%] lg:w-[40%] bg-amber-500/60 border-1 justify-center items-center  border-amber-50"
        onSubmit={submitHandler}
      >
        <h3 className="cursive-nav mb-5  text-[1.5rem] sm:text-[2rem] md:text-[2.3rem] font-bold ">
          Foody Admin Login
        </h3>
        <input
          className=" w-[80%] sm:w-[70%] h-[10%] bg-amber-50 pl-2 rounded"
          type="email"
          name="email"
          value={formData.email}
          placeholder="Email"
          onChange={changeHandler}
          required
        />
        <input
          className=" w-[80%] sm:w-[70%] h-[10%] bg-amber-50 pl-2 rounded"
          type="password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={changeHandler}
          required
        />
        <button
          className="bg-amber-50 border-1 font-bold hover:bg-amber-300 cursor-pointer border-white  px-3 sm:px-5 py-2 rounded"
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
