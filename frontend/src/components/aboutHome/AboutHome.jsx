import React from "react";
import "../aboutHome/aboutHome.css";
// import { FaBolt, FaRegClock, FaCalendarCheck, FaFire } from "react-icons/fa";
import { aboutfeature } from "../../assets/dummydata";
import { Link } from "react-router-dom";
const AboutHome = () => {
  return (
    <div className="w-[95vw] bg-amber-200/40 pt-8 pb-14 border-8 border-amber-300/50 flex flex-col space-y-15 p-3 mx-auto mt-7 mb-2">
      <h2 className="cursive sm:text-3xl md:text-5xl text-center ">
        Epicurean Elegance
      </h2>
      <p className="font-sans sm:text-2xl md:text-3xl text-center  italic font-extrabold">
        Where Flavors Dance & Memories Bloom
      </p>
      <div className="border-l-8 text-center w-[50%] mx-auto p-2 rounded border-amber-950 bg-amber-400/40 pl-1 text-[16px] italic">
        "In our kitchen, passion meets precision. We craft not just meals, but
        culinary journeys that linger on the palate and in the heart."
      </div>
      <div className="flex flex-col  sm:flex-row flex-wrap  gap-y-13 w-full mx-auto">
        {aboutfeature.map((i) => {
          const Icon = i.icon;
          return (
            <div
              key={i.title}
              className=" w-[85%] mx-auto sm:w-1/2 flex flex-col justify-center space-y-0.5 items-center "
            >
              <div>
                <Icon className="text-amber-800  text-2xl"></Icon>
              </div>
              <p className="italic text-center px-2  text-amber-600 text-[2rem] font-bold">
                {i.title}
              </p>
              <p className="italic text-[1rem]">{i.text}</p>
            </div>
          );
        })}
      </div>
      <Link
        className="border-2 border-amber-900 italic px-8 py-2 mx-auto font-bold hover:bg-amber-800 hover:text-white animate-bounce text-center rounded"
        to="/about"
      >
        more
      </Link>
    </div>
  );
};

export default AboutHome;
