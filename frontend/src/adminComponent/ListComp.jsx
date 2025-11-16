import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const ListComp = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const getData = async () => {
    const res = await axios.get(
      "http://localhost:4000/api/item/items",

      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      }
    );
    if (res.data.success) {
      setData(res.data.data);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  const deleteHandler = async (id) => {
    const res = await axios.delete(
      `http://localhost:4000/api/item/${id}`,

      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      }
    );
    if (res.data.success) {
      toast.success(res.data.message);
      setData(data.filter((i) => i._id !== id));
    }
  };
  return (
    <div className="mt-40 w-[100vw] flex flex-col items-center space-y-17">
      {data.map((i) => (
        <div
          key={i._id}
          className=" w-[50%]   flex justify-around border-2 p-8"
        >
          <img
            src={i.image}
            className="w-[14vw] h-[14vh] object-contain mt-3"
          />
          <div className="font-bold ">
            <p>
              <span className="italic  text-amber-900 mr-3">Name:</span>{" "}
              {i.name}
            </p>
            <p>
              <span className="italic text-amber-900 mr-3">Description:</span>
              {i.description}
            </p>
            <p>
              <span className=" italic text-amber-900 mr-3">Hearts:</span>{" "}
              {i.hearts}
            </p>
            <p>
              <span className="italic text-amber-900 mr-3">Rating:</span>{" "}
              {i.rating}
            </p>
            <p>
              <span className="italic text-amber-900 mr-3">Price:</span>{" "}
              {i.price}
            </p>
          </div>
          <div className="flex justify-center items-center space-x-6 font-bold">
            <button
              onClick={() => {
                navigate(`/foody-admin/${i._id}`);
              }}
              className="px-5 py-2 border-1 text-amber-900 hover:bg-amber-800 hover:text-amber-50 cursor-pointer"
            >
              Edit
            </button>
            <button
              onClick={() => {
                deleteHandler(i._id);
              }}
              className="px-5 py-2 border-1 hover:bg-amber-800 hover:text-amber-50  text-amber-900 cursor-pointer"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListComp;
