import { useEffect, useState } from "react";
import { dummyMenuData } from "../../assets/OmhDD";
import { useCart } from "../../cartContext/CartContext";

import NCard from "../card/NCard";
import axios from "axios";

const MainMenu = ({ search, show }) => {
  const { cartItem } = useCart();
  const [menu, setMenu] = useState([]);
  const getAllMenu = async () => {
    const res = await axios.get(
      "http://localhost:4000/api/item/items",

      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("customer_token")}`,
        },
      }
    );

    setMenu(res.data.data);
  };
  useEffect(() => {
    getAllMenu();
  }, []);
  return (
    <div className="flex flex-col justify-center space-y-10 mb-10  items-center mt-20">
      <p className="cursive text-center">Our Exquisite Menu</p>
      <p className="italic text-2xl font-bold text-center">
        A Symphony of Flavours
      </p>
      <div className="w-[100vw] mt-8 py-7  gap-7  rounded mx-auto  flex flex-col items-center sm:flex-row justify-center  flex-wrap">
        {show
          ? menu
              .filter(
                (i) =>
                  i.name.toLowerCase().includes(search.toLowerCase()) ||
                  i.description.toLowerCase().includes(search.toLowerCase())
              )
              .map((i) => <NCard key={i.name} prop={i} />)
          : menu.map((i) => <NCard key={i.name} prop={i} />)}
      </div>
    </div>
  );
};

export default MainMenu;
