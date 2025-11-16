import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ search, setSearch, searchHandler }) => {
  return (
    <form className=" relative top-30 mb-35  w-[100vw] h-[5vh]  flex  justify-center items-center">
      <input
        type="text"
        className="border-2 border-amber-600 italic h-full   w-[50%] sm:w-[50%] md:w-[40%] px-3 py-2"
        placeholder="Discover fav meals.."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <FaSearch
        onClick={searchHandler}
        className="border-2 md:text-[10px] lg:text-[11px] border-amber-700 h-full w-[13%] sm:w-[12%] md:w-[10%]  text-amber-700 p-2 hover:bg-amber-700 hover:text-white"
      />
    </form>
  );
};

export default SearchBar;
