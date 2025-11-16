import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { IoMdDownload } from "react-icons/io";
import { bannerAssets } from "../../assets/dummydata";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:item-center md:flex-row md:h-[60vh] font-bold mx-3 mt-17 h-[70vh] sm:h-[70vh] shadow-2xl lg:h-[60vh] pt-4">
      <div className="flex flex-col w-[60vw] translate-x-[35%] md:-translate-x-[1%] items-center justify-start space-y-10 translate-y-2 p-5 ">
        <h2 className="text-amber-900 text-3xl">We're Here</h2>
        <h2 className="text-amber-700 text-3xl">For Food & Delivery</h2>
        <p className="italic text-amber-950">
          Best cooks and delivery guys are here at your service.Hot tasty food
          will reach you in 60 min.
        </p>
        <form className=" w-[100%] md:w-[50%] h-[8%] flex">
          <input
            type="text"
            className="border-2 border-amber-600 italic  w-[100%] px-3 py-2"
            placeholder="Discover fav meals.."
            onFocus={() => navigate("/menu")}
          />

          <FaSearch
            onClick={() => navigate("/menu")}
            className="border-2 md:text-[10px] lg:text-[11px] border-amber-700 h-full md:w-[27%] w-[20%] text-amber-700 p-2 hover:bg-amber-700 hover:text-white"
          />
        </form>
        <button className="text-amber-800  text-[12px] md:text-[15px] animate-bounce border-2 border-amber-800 px-4 py-2 md:px-7 md:py-3 hover:bg-amber-700 hover:text-white translate-y-2">
          <IoMdDownload className=" text-2xl inline" />
          Download App
        </button>
      </div>
      <div className=" hidden md:block bg-amber-900 w-[40vw] text-center">
        <img
          src={bannerAssets.bannerImage}
          className="h-full w-full object-contain"
          alt="banner"
        />
      </div>
    </div>
  );
};

export default Banner;
