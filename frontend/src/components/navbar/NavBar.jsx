import React, { useEffect, useState } from "react";
import { GiFoodTruck } from "react-icons/gi";

import { FaShoppingCart } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi"; // menu and close icons
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../cartContext/CartContext";
import axios from "axios";
import { toast } from "react-toastify";
const NavBar = () => {
  const { token, setToken } = useCart();
  const navigate = useNavigate();
  // useCart is store room to solve prop drilling problem using useReducer and contextAPI

  const { totalCartItems } = useCart();

  // useCart is store room to solve prop drilling problem using useReducer and contextAPI

  const [isOpen, setIsOpen] = useState(false); // --> hamburger menu

  // showing login and create page

  const [loginState, setLoginState] = useState(false);
  const [createAccount, setCreateAccount] = useState(false);

  // showing login and create page

  //login and create Account Page states

  const [loginInfo, setLoginInfo] = useState({ email: "", password: "" });
  const [createInfo, setCreateInfo] = useState({
    username: "",
    email: "",
    password: "",
  });

  //login and create Account Page states

  const loginSubmitHandler = async (e) => {
    e.preventDefault();
    console.log(loginInfo); //network request
    const res = await axios.post(
      "http://localhost:4000/api/user/login",
      loginInfo,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    //network request
    if (res.data.success) {
      toast.success(res.data.message);
      setLoginInfo({ email: "", password: "" });
      localStorage.setItem("customer_token", res.data.token);

      setLoginState(!loginState);
      setToken(true);
    } else {
      toast.error(res.data.message);
    }
  };
  const creatSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:4000/api/user/register",
        createInfo,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      //network request
      if (res.data.success) {
        toast.success(res.data.message);
        setCreateInfo({
          username: "",
          email: "",
          password: "",
        });
        localStorage.setItem("customer_token", res.data.token);
        // setLoginState(!loginState);
        setCreateAccount(false);
        setToken(true);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  const onLoginChangeHandler = (e) => {
    setLoginInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const onCreateChangeHandler = (e) => {
    setCreateInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  // useEffect(() => {
  //   if (localStorage.getItem("customer_token")) {
  //     setToken(true);
  //   }
  // }, []);

  return (
    <nav className="flex justify-between items-center px-6 py-3 shadow-md bg-white fixed top-0 w-full z-15">
      <div
        onClick={() => {
          navigate("/");
        }}
        className="relative w-[7rem] h-[3rem] cursor-pointer select-none"
      >
        <GiFoodTruck className="absolute top-0 left-0 text-5xl text-amber-900 -rotate-50" />
        <div className=" cursive-nav translate-y-[1rem] translate-x-[3.5rem] text-amber-900 lg:text-2xl text-[16px] md:text-[19px] font-mono font-bold">
          Foody
        </div>
      </div>

      <div className="hidden sm:flex lg:w-[50%] md:w-[70%] sm:w-[60%] lg:justify-between sm:justify-evenly md:space-x-2 sm:space-x-7">
        <NavLink
          to="/"
          className="text-amber-900 hover:underline hover:scale-105 lg:text-[1.2rem] text-[16px] font-bold cursor-pointer text-center flex items-center"
        >
          Home
        </NavLink>
        <div
          onClick={() => {
            if (!token) {
              toast.error("please login ");
            } else {
              navigate("/menu");
            }
          }}
          className="text-amber-900 hover:underline hover:scale-105 lg:text-[1.2rem] text-[16px] font-bold cursor-pointer text-center flex items-center"
        >
          Menu
        </div>

        <NavLink
          to="/about"
          className="text-amber-900 hover:underline  hover:scale-105 lg:text-[1.2rem] text-[16px] font-bold cursor-pointer text-center flex items-center"
        >
          About
        </NavLink>

        <div
          onClick={() => {
            if (!token) {
              toast.error("please login ");
            } else {
              navigate("/contact");
            }
          }}
          className="text-amber-900 hover:underline hover:scale-105 lg:text-[1.2rem] text-[16px] font-bold cursor-pointer text-center flex items-center"
        >
          Contact
        </div>
        <div
          onClick={() => {
            if (!token) {
              toast.error("Please login.");
            } else {
              navigate("/my-order");
            }
          }}
          className="text-amber-900 hover:underline hover:scale-105 lg:text-[1.2rem] text-[16px] font-bold cursor-pointer text-center flex items-center"
        >
          Orders
        </div>
      </div>

      <div className="flex items-center space-x-4 relative ">
        {totalCartItems ? (
          <div className="absolute  h-[8px] w-[8px]  md:h-[8px] md:w-[8px] lg:h-[10px] lg:w-[10px]   rounded-full -top-1 right-27 sm:right-22 md:right-23 lg:right-25  bg-amber-600">
            {/* {totalCartItems} */}
          </div>
        ) : null}
        <FaShoppingCart
          onClick={() => {
            if (!token) {
              toast.error("please login ");
            } else {
              navigate("/cart");
            }
          }}
          className="text-amber-900 hover:scale-115 lg:text-2xl md:text-[19px] text-[16px] cursor-pointer hover:text-amber-700"
        />
        {token ? (
          <button
            onClick={() => {
              localStorage.removeItem("customer_token");
              setToken(false);

              toast.success("Logout successfully.");
            }}
            className="border-2 border-amber-900 rounded-2xl px-3.5 py-1 hover:bg-amber-900 hover:text-amber-100 cursor-pointer font-bold text-amber-900 text-sm md:text-base"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => {
              setLoginState(!loginState);
            }}
            className="border-2 border-amber-900 rounded-2xl px-3.5 py-1 hover:bg-amber-900 hover:text-amber-100 cursor-pointer font-bold text-amber-900 text-sm md:text-base"
          >
            Login
          </button>
        )}

        <button
          className="sm:hidden text-2xl text-amber-900 ml-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-4 gap-3 sm:hidden border-t border-amber-200 z-50">
          <NavLink className="text-amber-900 hover:underline font-bold text-[16px] cursor-pointer">
            Home
          </NavLink>
          <NavLink className="text-amber-900 hover:underline font-bold text-[16px] cursor-pointer">
            Menu
          </NavLink>
          <NavLink className="text-amber-900 hover:underline font-bold text-[16px] cursor-pointer">
            About
          </NavLink>
          <NavLink className="text-amber-900 hover:underline font-bold text-[16px] cursor-pointer">
            Contact
          </NavLink>
        </div>
      )} */}

      {/*hamburger menu */}

      {isOpen && (
        <div className="absolute top-full right-0 w-[10rem] h-[40vh] py-10 space-y-7 rounded shadow-amber-800  bg-white shadow-md flex flex-col items-center  gap-3 sm:hidden border-t border-amber-200 z-50">
          <NavLink
            to="/"
            className="hover:bg-amber-800 text-amber-900 hover:text-white font-bold text-[16px] hover:w-full hover:text-center cursor-pointer"
          >
            Home
          </NavLink>
          <div
            onClick={() => {
              if (!token) {
                toast.error("please login ");
              } else {
                navigate("/menu");
              }
            }}
            className="hover:bg-amber-800 text-amber-900 hover:text-white font-bold text-[16px] hover:w-full hover:text-center cursor-pointer"
          >
            Menu
          </div>
          <NavLink
            to="/about"
            className="hover:bg-amber-800 text-amber-900 hover:text-white font-bold text-[16px] hover:w-full hover:text-center cursor-pointer"
          >
            About
          </NavLink>
          <div
            onClick={() => {
              if (!token) {
                toast.error("please login ");
              } else {
                navigate("/contact");
              }
            }}
            className="hover:bg-amber-800 text-amber-900 hover:text-white font-bold text-[16px] hover:w-full hover:text-center cursor-pointer"
          >
            Contact
          </div>
          <div
            onClick={() => {
              if (!token) {
                toast.error("Please login.");
              } else {
                navigate("/my-order");
              }
            }}
            className="hover:bg-amber-800 text-amber-900 hover:text-white font-bold text-[16px] hover:w-full hover:text-center cursor-pointer"
          >
            My Orders
          </div>
        </div>
      )}

      {/* login page   */}

      {loginState && (
        <div className="z-60 fixed top-0 left-0 h-[100vh] w-[100vw] bg-black opacity-96 ">
          <FiX
            onClick={() => setLoginState(!loginState)}
            className="absolute top-17 right-17 text-amber-300 text-4xl cursor-pointer animate-bounce"
          />

          <form
            onSubmit={loginSubmitHandler}
            className=" relative top-[20vh] left-[50vw] h-[50vh] w-[70%] -translate-x-[50%] rounded-2xl flex flex-col justify-center space-y-7 border-4 border-white md:h-[45vh] lg:w-[40vw]  md:w-[48%] sm:w-[65vw] sm:h-[50vh]"
          >
            <p className="text-center text-white text-3xl font-bold">Login</p>
            <div className="text-center">
              <input
                className="p-2 border-2 w-[80%] lg:w-[50%] sm:w-[60%] border-white rounded  text-white bold"
                type="email"
                name="email"
                onChange={onLoginChangeHandler}
                value={loginInfo.email}
                placeholder="Email"
                required
              />
            </div>
            <div className="text-center">
              <input
                className="p-2 border-2 w-[80%] lg:w-[50%] sm:w-[60%] border-white rounded text-white bold"
                type="password"
                name="password"
                onChange={onLoginChangeHandler}
                value={loginInfo.password}
                placeholder="Password"
                required
              />
            </div>
            <div className="text-center flex  flex-col items-center space-y-3 sm:flex-row justify-center space-x-3">
              <button
                type="submit"
                className="cursor-pointer px-5 sm:px-6 sm:translate-x-13 rounded py-2 border-2 text-white border-white hover:bg-amber-50 hover:text-black "
              >
                Login
              </button>
              <p
                onClick={() => {
                  setLoginState(!loginState);
                  setCreateAccount(true);
                }}
                className="underline   sm:translate-x-14 pt-2 font-bold text-emerald-700 cursor-pointer"
              >
                Create New Account
              </p>
            </div>
            <p className="underline text-center font-bold cursor-pointer  text-red-500">
              Forgot Password ?
            </p>
          </form>
        </div>
      )}

      {/* create account page */}
      {createAccount && (
        <div className="z-60 fixed top-0 left-0 h-[100vh] w-[100vw] bg-black opacity-96 ">
          <FiX
            onClick={() => setCreateAccount(false)}
            className="absolute top-17 right-17 text-amber-300 text-4xl cursor-pointer animate-bounce"
          />

          <form
            onSubmit={creatSubmitHandler}
            className=" relative top-[20vh] left-[50vw] h-[60vh] w-[70%] -translate-x-[50%] rounded-2xl flex flex-col justify-center space-y-7 border-4 border-white md:h-[55vh] lg:w-[40vw]  md:w-[48%] sm:w-[65vw] sm:h-[55vh]"
          >
            <p className="text-center text-white text-3xl font-bold">
              Create Account
            </p>
            <div className="text-center">
              <input
                className="p-2 border-2 w-[80%] lg:w-[50%] sm:w-[60%] border-white rounded  text-white bold"
                type="text"
                name="username"
                onChange={onCreateChangeHandler}
                value={createInfo.username}
                placeholder="Username"
                required
              />
            </div>
            <div className="text-center">
              <input
                className="p-2 border-2 w-[80%] lg:w-[50%] sm:w-[60%] border-white rounded  text-white bold"
                type="email"
                name="email"
                onChange={onCreateChangeHandler}
                value={createInfo.email}
                placeholder="Email"
                required
              />
            </div>
            <div className="text-center">
              <input
                className="p-2 border-2 w-[80%] lg:w-[50%] sm:w-[60%] border-white rounded text-white bold"
                type="password"
                name="password"
                onChange={onCreateChangeHandler}
                value={createInfo.password}
                placeholder="Password"
                required
              />
            </div>
            <div className="text-center flex  flex-col items-center space-y-4 ">
              <button
                type="submit"
                className="cursor-pointer px-5 sm:px-6 -translate-x-1 rounded py-2 border-2 text-white border-white hover:bg-amber-50 hover:text-black "
              >
                Create
              </button>
              <button
                onClick={() => {
                  setCreateAccount(false);
                  setLoginState(true);
                }}
                className="cursor-pointer px-5 sm:px-6 -translate-x-1 rounded py-2 border-2 text-white border-white hover:bg-amber-50 hover:text-black "
              >
                Back to Login
              </button>
            </div>
          </form>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
