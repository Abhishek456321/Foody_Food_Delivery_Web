import React from "react";
import { useCart } from "../../cartContext/CartContext";
import NavBar from "../../components/navbar/NavBar";
import Footer from "../../components/footer/Footer";
import AboutPage from "../../components/aboutPage/AboutPage";

const About = () => {
  return (
    <>
      <NavBar></NavBar>
      <AboutPage></AboutPage>
      <Footer></Footer>
    </>
  );
};

export default About;
