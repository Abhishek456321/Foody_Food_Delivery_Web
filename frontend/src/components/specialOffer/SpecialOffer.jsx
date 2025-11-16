import Card from "../card/Card";
import { cardData, additionalData } from "../../assets/dummydata";
import { useState } from "react";

const SpecialOffer = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="bg-amber-100/20 pb-10 p-2 w-[90%] mx-auto mt-6 rounded-3xl flex flex-col items-center gap-y-7 shadow-2xl">
      <h2 className="text-amber-900  text-center  text-3xl md:text-4xl font-bold mt-10  italic">
        Today's Special offer's
      </h2>
      <p className="font-bold text-center text-[14px] md:text-[17px] ">
        savor the extraordinary with our culinary masterpieces crafted to
        perfection.
      </p>
      <div className="w-[95%] mt-8 p-7 gap-7 rounded   flex flex-col item-center sm:flex-row sm:justify-center flex-wrap">
        {cardData.map((item, i) => (
          <Card key={item.title} prop={item} />
        ))}
        {show && additionalData.map((item, i) => <Card prop={item}></Card>)}
      </div>
      <button
        className="border-2  cursor-pointer font-bold text-amber-900 italic rounded  px-2 py-1 sm:px-3 md:px-4 md:py-2 animate-bounce mt-1 hover:bg-amber-700 hover:text-white border-amber-900"
        onClick={() => {
          setShow(!show);
        }}
      >
        show {show ? <span>less</span> : <span>more</span>}
      </button>
    </div>
  );
};

export default SpecialOffer;
