import React from "react";
import {
  features,
  socialIcons,
  stats,
  teamMembers,
} from "../../assets/dummydata";
import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const AboutPage = () => {
  return (
    <div className="relative flex  flex-col items-center  bg-amber-500/30 top-20 mb-20 p-5 pb-10">
      <div>
        <p className="text-5xl cursive-nav my-5 px-4 text-amber-950 font-bold text-center">
          Culinary Express
        </p>
        <p className="text-center font-bold my-4 px-9">
          Crafting unforgettable dining experiences delivered to your doorstep.
        </p>
        <div className=" flex flex-col items-center space-y-7 sm:flex-row w-[100vw] py-7 gap-8 justify-center mx-auto px-15 mb-10 ">
          {features.map((i) => {
            const Icon = i.icon;
            return (
              <div
                key={i.id}
                className="flex w-[85%] md:w-[40%] border-1 border-amber-500   h-[60vh] sm:h-[50vh]  bg-amber-400/20  rounded-2xl shadow-2xl lg:w-[40%]  hover:relative hover:-top-2 transition-all duration-200 ease-in-out hover:shadow-amber-500 flex-col space-y-6 sm:w-[35%]"
              >
                <img
                  src={i.img}
                  className="w-full rounded-2xl h-[60%] object-cover"
                />
                <div className="flex flex-col  space-y-5 p-5 pb-7">
                  <Icon className="text-4xl text-amber-500"></Icon>
                  <div>
                    <p className="text-[20px] font-extrabold text-amber-800 mb-1">
                      {i.title}
                    </p>
                    <p>{i.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex w-full p-4 pt-8 bg-amber-800/10 h-[35vh] space-x-8 rounded-2xl items-center justify-center">
        {stats.map((i, p) => {
          const Icon = i.icon;
          return (
            <div
              key={i.label}
              className={` w-[30%] sm:w-[20%] animate-bounce border-1 border-amber-500  space-y-3 flex flex-col justify-center items-center bg-amber-400/20 h-[70%] rounded-2xl `}
              style={{
                animationDelay: `${p * 0.6}s`,
                animationDuration: "4s",
              }}
            >
              <Icon className=" text-3xl sm:text-4xl text-amber-950"></Icon>
              <p className=" text-[16px] sm:text-[25px] font-bold">
                {i.number}
              </p>
              <p className=" text-[9px] sm:text-[15px] italic font-bold  ">
                {i.label}
              </p>
            </div>
          );
        })}
      </div>
      <div className="mt-13">
        <p className=" text-[2rem]  md:text-[3rem] lg:text-[5rem] italic font-bold text-center text-amber-900 mb-8">
          Meet Our Culinary Artists
        </p>
        <div className="flex  flex-col items-center justify-around p-8 sm:flex-row sm:justify-center mb-7  md:space-x-10 sm:space-x-3">
          {teamMembers.map((i) => {
            return (
              <div
                key={i.bio}
                className="flex  bg-amber-400/20  h-[70vh] border-1 border-amber-500   rounded-2xl shadow-2xl  hover:relative hover:-top-2 transition-all duration-200 ease-in-out hover:shadow-amber-500 flex-col space-y-6 w-[100%]  pb-5 sm:p-2 md:p-5 lg:p-10  mb-6 s sm:w-[33%]"
              >
                <img
                  src={i.img}
                  className="w-full rounded-2xl h-[60%] object-cover"
                />
                <div className="flex flex-col  space-y-5 p-5 pb-7">
                  <div>
                    <p className="text-[25px] text-center font-extrabold text-amber-800 mb-1">
                      {i.name}
                    </p>
                    <p className="text-center font-bold"> {i.role}</p>
                  </div>
                  <p className="text-center italic">{i.bio}</p>
                </div>
                <div className="flex justify-center items-center mb-5 space-x-4  text-2xl sm:text-[20px] lg:text-3xl ">
                  <FaFacebook
                    className="text-blue-700
                  "
                  ></FaFacebook>
                  <FaInstagram className="text-red-700"></FaInstagram>
                  <FaXTwitter></FaXTwitter>
                  <FaYoutube className="text-red-700"></FaYoutube>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
