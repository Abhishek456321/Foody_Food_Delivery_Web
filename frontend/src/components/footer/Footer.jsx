import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div className="flex flex-col w-[100vw] space-y-5 items-center px-5 py-12 bg-amber-100/70">
      <div className=" flex flex-col items-stretch space-y-10 sm:flex-row border-b-amber-700/30 border-b-2 w-[80vw]  justify-between pb-10 ">
        <div className="flex flex-col md:px-8  space-y-4 w-full sm:w-[50%]">
          <p className="text-[2rem] lg:text-[3.5rem] md:text-[2.8rem] sm:text-[2rem]  italic cursive-nav mb-7 font-semibold text-amber-800">
            Foody Lab
          </p>
          <p className=" text-[16px] lg:text-[1rem] md:text-[0.8rem] sm:text-[0.8rem] italic text-amber-600 font-bold">
            When culinary artistry meets doorstep convenience. Savor handcrafted
            perfection, delivered with care.
          </p>
          <p className="italic font-bold">Get Exclusive Offer</p>
          <div>
            <input
              className="border-2 w-[70%] px-2  lg:w-[80%] md:w-[80%] sm:w-[70%] border-amber-600  sm:px-2 md:px-2 py-1"
              type="text"
              placeholder="Email"
            />
            <button className=" border-2 w-[30%] sm:w-[30%] md:w-[20%] sm:px-1 lg:px-3  md:px-2 py-1 border-amber-600 hover:bg-amber-700 hover:text-white cursor-pointer">
              Join
            </button>
          </div>
        </div>

        <div className="flex flex-col  items-start sm:items-center sm:px-4 space-y-3  w-full sm:w-[25%]">
          <h3 className="border-l-6 italic sm:border-l-4 font-bold sm:text-[14px] md:text-[16px] lg:text-[18px] px-2 text-amber-950  border-amber-500 mb-3">
            Navigation
          </h3>
          <div className="flex flex-col  space-y-3">
            <Link
              to="/"
              className="before:content-['>'] before:mr-2  before:text-amber-500 text-amber-700 before:font-bold  font-bold mb-2 hover:relative hover:left-2"
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="before:content-['>'] hover:relative hover:left-2 before:mr-2 before:text-amber-500 text-amber-700  before:font-bold font-bold mb-2"
            >
              Menu
            </Link>
            <Link
              to="/about"
              className="before:content-['>'] hover:relative hover:left-2 before:mr-2 before:text-amber-500 text-amber-700  before:font-bold font-bold mb-2"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="before:content-['>'] hover:relative hover:left-2 before:mr-2 before:text-amber-500 text-amber-700  font-bold before:font-bold"
            >
              Contact
            </Link>
          </div>
        </div>
        <div className="flex flex-col sm:items-end lg:items-center md:items-end  w-full sm:w-[25%] ">
          <h3 className="border-l-6 sm:border-l-4 italic font-bold sm:text-[14px] md:text-[16px] lg:text-[18px] px-2 text-amber-950  border-amber-500 mb-5">
            Social Content
          </h3>
          <div className="flex relative lg:left-6  md:left-8 sm:left-5 space-x-5">
            <FaFacebook className="lg:text-3xl md:text-2xl cursor-pointer text-blue-800 hover:scale-130" />
            <FaInstagram className="lg:text-3xl md:text-2xl text-red-700 cursor-pointer hover:scale-130" />
            <FaXTwitter className="lg:text-3xl md:text-2xl text-black cursor-pointer hover:scale-130" />
            <FaYoutube className="lg:text-3xl md:text-2xl text-red-600 cursor-pointer hover:scale-130" />
          </div>
        </div>
      </div>
      <div>
        <p className="text-center text-amber-800 font-bold text-[16px] my-3">
          &copy; 2025 Foodie Lab. All rights reserved.
        </p>
        <p className="text-center  text-amber-800 italic text-[14px] mb-7">
          Designed by Nex pvt ltd
        </p>
      </div>
    </div>
  );
};

export default Footer;
