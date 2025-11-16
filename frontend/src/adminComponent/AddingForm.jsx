import React, { useEffect, useRef, useState } from "react";
import { MdFileUpload } from "react-icons/md";
import axios from "axios";
import { toast } from "react-toastify";
const AddingForm = () => {
  const fileRef = useRef(null);
  const [data, setData] = useState({
    image: "",
    name: "",
    description: "",
    price: "",
    rating: "",
    hearts: "",
  });
  const onChangeHandler = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    console.log(file);
    if (file) {
      setData((prev) => ({ ...prev, [e.target.name]: file }));
      setPreview(URL.createObjectURL(file));
    }
  };
  const [preview, setPreview] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("rating", data.rating);
    formData.append("hearts", data.hearts);
    formData.append("image", data.image);

    // for (let [a, b] of formData.entries()) {
    //   console.log(a, b);
    // }

    const token = localStorage.getItem("admin_token");

    try {
      const res = await axios.post(
        "http://localhost:4000/api/item/create",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(res.data);
      if (res.data.success) {
        toast.success(res.data.message);
        setData({
          image: "",
          name: "",
          description: "",
          price: "",
          rating: "",
          hearts: "",
        });
        setPreview(null);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className=" flex flex-col justify-start items-center fixed top-32 space-y-6 font-bold my-6  h-[100vh] w-[100vw]"
    >
      <p className="cursive-nav text-amber-900 text-[2rem] mb-5 text-center font-extrabold">
        Add New Menu Item
      </p>
      <div>
        <input
          ref={fileRef}
          className="hidden"
          type="file"
          onChange={handleFileChange}
          name="image"
        />
        <div
          onClick={() => {
            fileRef.current.click();
          }}
          className=" h-[30vh] w-[60vw] sm:h-[23vh] sm:w-[33vw] lg:h-[23vh] lg:w-[23vw] text-center p-4 cursor-pointer border-2 border-dashed flex justify-center items-center flex-col"
        >
          <MdFileUpload className="mb-2 text-2xl"></MdFileUpload>
          {preview && (
            <img
              src={preview}
              className="h-full w-full object-contain z-10 relative top-0 left-0"
            />
          )}
          {!preview ? <p>Click to Upload Product Image</p> : null}
        </div>
      </div>
      <div>
        <input
          className="border-2 w-[73vw] md:w-[40vw] lg:w-[40vw] h-[5vh] px-2"
          type="text"
          placeholder="Product Name"
          name="name"
          value={data.name}
          onChange={onChangeHandler}
        />
      </div>
      <div>
        <input
          className="border-2 w-[73vw] md:w-[40vw] lg:w-[40vw] h-[5vh] px-2"
          type="text"
          placeholder="Product Description"
          name="description"
          value={data.description}
          onChange={onChangeHandler}
        />
      </div>
      <div>
        <input
          className="border-2 w-[73vw] md:w-[40vw] lg:w-[40vw] h-[5vh] px-2"
          type="text"
          placeholder="Product Price"
          name="price"
          value={data.price}
          onChange={onChangeHandler}
        />
      </div>
      <div className="flex flex-col  sm:flex-row justify-center items-center">
        <input
          className="border-2 w-[73vw] sm:w-[43vw] md:w-[25vw] lg:w-[20vw] h-[5vh] mb-5  sm:mr-3 px-2"
          type="number"
          placeholder="Product Rating ( ? / 5 )"
          name="rating"
          value={data.rating}
          onChange={onChangeHandler}
        />
        <input
          className="border-2 w-[73vw] sm:w-[43vw] md:w-[25vw] sm:mb-5 lg:w-[20vw] h-[5vh] px-2"
          type="number"
          placeholder="Product Hearts"
          name="hearts"
          value={data.hearts}
          onChange={onChangeHandler}
        />
      </div>
      <div>
        <input
          className="border-2 w-[70vw] md:w-[25vw] lg:w-[20vw] hover:bg-amber-900 hover:text-amber-50 border-amber-900 cursor-pointer h-[5vh] px-2"
          type="submit"
          value="Add To Menu"
        />
      </div>
    </form>
  );
};

export default AddingForm;
