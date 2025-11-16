import React, { useEffect, useState } from "react";
import AdminNavBar from "../../../adminComponent/AdminNavBar";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const EditItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editData, setEditData] = useState({});
  const submitHandler = async (e) => {
    e.preventDefault();
    const res = await axios.patch(
      `http://localhost:4000/api/item/${id}`,
      editData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      }
    );
    if (res.data.success) {
      toast.success(res.data.message);
      navigate("/foody-admin/items");
    }
  };
  const getData = async () => {
    const res = await axios.get(
      `http://localhost:4000/api/item/${id}`,

      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
      }
    );
    const { name, price, description, rating, hearts } = res.data.data;
    setEditData({ name, price, description, rating, hearts });
  };
  useEffect(() => {
    getData();
  }, []);
  const onChangeHandler = (e) => {
    setEditData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  return (
    <>
      <AdminNavBar></AdminNavBar>
      <form
        onSubmit={submitHandler}
        className=" flex flex-col justify-start items-center fixed top-32 space-y-6 font-bold my-6  h-[100vh] w-[100vw]"
      >
        <p className="cursive-nav text-amber-900 text-[2rem] mb-5 text-center font-extrabold">
          Edit Item
        </p>

        <div>
          <label
            className="text-amber-950 italic font-bold mr-2"
            htmlFor="name"
          >
            Name:
          </label>
          <input
            id="name"
            className="border-2 w-[73vw] md:w-[40vw] lg:w-[40vw] h-[5vh] px-2"
            type="text"
            placeholder="Product Name"
            name="name"
            value={editData.name}
            onChange={onChangeHandler}
          />
        </div>
        <div>
          <label
            className="text-amber-950 italic font-bold mr-2"
            htmlFor="description"
          >
            Description:
          </label>
          <input
            id="description"
            className="border-2 w-[73vw] md:w-[40vw] lg:w-[40vw] h-[5vh] px-2"
            type="text"
            placeholder="Product Description"
            name="description"
            value={editData.description}
            onChange={onChangeHandler}
          />
        </div>
        <div>
          <label
            className="text-amber-950 italic font-bold mr-2"
            htmlFor="price"
          >
            Price:
          </label>
          <input
            id="price"
            className="border-2 w-[73vw] md:w-[40vw] lg:w-[40vw] h-[5vh] px-2"
            type="text"
            placeholder="Product Price"
            name="price"
            value={editData.price}
            onChange={onChangeHandler}
          />
        </div>
        <div className="flex flex-col  sm:flex-row justify-center items-center">
          <label
            className="text-amber-950 italic font-bold mr-2"
            htmlFor="rating"
          >
            Rating:
          </label>
          <input
            id="rating"
            className="border-2 w-[71vw] sm:w-[41vw] md:w-[24vw] lg:w-[19vw] h-[5vh] mb-5  sm:mr-3 px-2"
            type="number"
            placeholder="Product Rating ( ? / 5 )"
            name="rating"
            value={editData.rating}
            onChange={onChangeHandler}
          />
          <label
            className="text-amber-950 italic font-bold mr-2"
            htmlFor="hearts"
          >
            Hearts:
          </label>
          <input
            id="hearts"
            className="border-2 w-[73vw] sm:w-[43vw] md:w-[25vw] sm:mb-5 lg:w-[20vw] h-[5vh] px-2"
            type="number"
            placeholder="Product Hearts"
            name="hearts"
            value={editData.hearts}
            onChange={onChangeHandler}
          />
        </div>
        <div>
          <input
            className="border-2 w-[70vw] md:w-[25vw] lg:w-[20vw] hover:bg-amber-900 hover:text-amber-50 border-amber-900 cursor-pointer h-[5vh] px-2"
            type="submit"
            value="Save"
          />
        </div>
      </form>
    </>
  );
};

export default EditItemPage;
