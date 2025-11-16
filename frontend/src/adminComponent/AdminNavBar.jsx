import React, { useState } from "react";
import { GiFoodTruck } from "react-icons/gi";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { IoIosAddCircle } from "react-icons/io";
import { LuBox } from "react-icons/lu";
import { FaClipboardList } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { IoIosMenu } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
const AdminNavBar = () => {
  const navigate = useNavigate();
  const [menu, setMenu] = useState(false);
  const logOutHandler = () => {
    localStorage.removeItem("admin_token");
    navigate("/foody-admin");
  };

  return (
    <nav className="fixed z-10 top-0 bg-white flex items-center sm:justify-center gap-35 lg:justify-between px-10 w-[100vw] h-[10vh] shadow-md ">
      <Link
        to="/foody-admin/home"
        className="flex justify-center items-center  lg:w-[30%] cursor-pointer text-amber-950  space-x-3"
      >
        <GiFoodTruck className="text-[3.6rem] sm:text-[3rem] md:text-[3.5rem] -rotate-20 mb-3"></GiFoodTruck>
        <p className="cursive-nav text-[1.5rem] sm:text-[1rem] md:text-[1.5rem] font-bold">
          Foody Admin
        </p>
      </Link>
      <div className="hidden sm:flex justify-center items-center h-[55%] cursor-pointer w-[40%] text-amber-950  space-x-5">
        <Link
          to="/foody-admin/home"
          className="flex justify-center items-center border-2 sm:w-[30%] md:w-[25%] border-amber-900  hover:bg-amber-900 hover:text-amber-50 space-x-2 px-3 py-2  "
        >
          Add
        </Link>
        <Link
          to="/foody-admin/items"
          className="flex justify-center items-center border-2 sm:w-[30%]  md:w-[25%] hover:bg-amber-900 hover:text-amber-50  border-amber-900  space-x-2  px-3 py-2   "
        >
          List
        </Link>
        <Link
          to="/foody-admin/orders"
          className="flex justify-center items-center border-2 sm:w-[30%] md:w-[25%] hover:bg-amber-900 hover:text-amber-50  border-amber-900   space-x-2 px-3 py-2  "
        >
          Orders
        </Link>
        <button
          onClick={logOutHandler}
          className="flex justify-center items-center sm:w-[30%] md:w-[25%] border-2 hover:bg-amber-900 hover:text-amber-50  border-amber-900   space-x-2 px-3 py-2  "
        >
          <p className="font-bold">LogOut</p>
        </button>
      </div>
      {menu ? (
        <div
          onClick={() => {
            setMenu(!menu);
          }}
          className=" absolute right-4 sm:hidden text-4xl text-amber-900 cursor-pointer"
        >
          <RxCross2></RxCross2>
        </div>
      ) : (
        <div
          onClick={() => {
            setMenu(!menu);
          }}
          className=" absolute right-4 sm:hidden text-4xl text-amber-900 cursor-pointer"
        >
          <IoIosMenu></IoIosMenu>
        </div>
      )}
      {menu && (
        <div className="absolute right-0 h-[30vh] w-[50vw] top-24 space-y-5 flex text-amber-900 flex-col justify-center items-center bg-amber-800/20 border-1 border-amber-300 shawdow-md">
          <Link className="font-bold  text-[1.2rem] cursive-nav underline">
            <IoIosAddCircle
              to="/foody-admin/home"
              className="text-2xl inline mr-2 text-black font-bold"
            />{" "}
            Add Items
          </Link>
          <Link
            to="/foody-admin/items"
            className="font-bold  text-[1.2rem] cursive-nav underline"
          >
            <FaClipboardList className="text-2xl inline mr-2 text-black font-bold" />{" "}
            List Items
          </Link>
          <Link
            to="/foody-admin/orders"
            className="font-bold  text-[1.2rem] cursive-nav underline"
          >
            <LuBox className="text-2xl inline mr-2 text-black font-bold" />
            Orders
          </Link>
          <Link
            onClick={logOutHandler}
            className="font-bold cursive-nav text-[1.2rem] underline"
          >
            <CiLogout className=" text-2xl inline mr-2 text-black font-bold" />{" "}
            LogOut
          </Link>
        </div>
      )}
    </nav>
  );
};

export default AdminNavBar;
