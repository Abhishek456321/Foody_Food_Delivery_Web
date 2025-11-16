import React from "react";
import { dummyMenuData } from "../../assets/OmhDD";
import { menuData } from "../../assets/OmDD";
import NCard from "../card/NCard";
import { Link } from "react-router-dom";

const HomeMenu = () => {
  return (
    <div className="flex flex-col space-y-10 mb-10  items-center mt-20">
      <p className="cursive text-center">Our Exquisite Menu</p>
      <p className="italic text-2xl font-bold text-center">
        A Symphony of Flavours
      </p>
      <div className="w-[100vw] mt-8 p-7 gap-7  rounded mx-auto  flex flex-col items-center  sm:flex-row sm:justify-center  flex-wrap">
        {menuData.map((i) => (
          <NCard key={i.name} prop={i} />
        ))}
      </div>
      <Link
        className="border-2 font-extrabold translate-x-4 sm:translate-x-6 border-amber-950 px-5 py-2 italic text-amber-900 hover:text-white hover:bg-amber-800 animate-bounce"
        to="/menu"
      >
        Explore Full Menu
      </Link>
    </div>
  );
};

export default HomeMenu;
