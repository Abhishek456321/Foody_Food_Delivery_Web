import React, { useState } from "react";
import NavBar from "../../components/navbar/NavBar";
import Footer from "../../components/footer/Footer";
import MainMenu from "../../components/mainMenu/MainMenu";
import SearchBar from "../../components/searchBar/SearchBar";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(false);
  const searchHandler = (e) => {
    e.preventDefault();
    setShow(true);
  };

  return (
    <>
      <NavBar></NavBar>
      <SearchBar
        setSearch={setSearch}
        searchHandler={searchHandler}
      ></SearchBar>
      <MainMenu search={search} show={show}></MainMenu>
      <Footer></Footer>
    </>
  );
};

export default Menu;
