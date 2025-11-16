import { useState } from "react";
import AboutHome from "../../components/aboutHome/AboutHome";
import Banner from "../../components/banner/Banner";
import Footer from "../../components/footer/Footer";
import HomeMenu from "../../components/homeMenu/HomeMenu";
import NavBar from "../../components/navbar/NavBar";
import SpecialOffer from "../../components/specialOffer/SpecialOffer";

const Home = () => {
  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <SpecialOffer></SpecialOffer>
      <AboutHome></AboutHome>
      <HomeMenu></HomeMenu>
      <Footer></Footer>
    </>
  );
};

export default Home;
