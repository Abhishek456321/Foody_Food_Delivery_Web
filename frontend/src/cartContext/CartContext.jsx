import axios from "axios";
import React, {
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import { createContext } from "react";

const cartContext = createContext();

// function cartReducer(state, action) {
//   switch (action.type) {
//     case "add_item": {
//       const { id, price = 0, item = {} } = action.payload;
//       if (!state[0]) {
//         return [...state, { id, quantity: 1, price, item }];
//       } else {
//         const exist = state.find((i) => i.id === id);
//         if (exist) {
//           return state.map((i) =>
//             i.id === id ? { ...i, quantity: i.quantity + 1 } : i
//           );
//         } else {
//           return [...state, { id, quantity: 1, price, item }];
//         }
//       }
//     }
//     case "sub_item": {
//       const { id } = action.payload;
//       const exist = state.find((i) => i.id === id);
//       if (exist && exist.quantity > 1) {
//         return state.map((i) =>
//           i.id === id ? { ...i, quantity: i.quantity - 1 } : i
//         );
//       } else {
//         return state.filter((i) => i.id !== id);
//       }
//     }
//     case "full_remove": {
//       const { id } = action.payload;
//       const exist = state.find((i) => i.id === id);
//       if (exist) {
//         return state.filter((i) => i.id !== id);
//       }
//     }

//     default:
//       return state;
//   }
// }

export const CartProvider = ({ children }) => {
  // const [cartItem, dispatch] = useReducer(cartReducer, []);
  const [apiCart, setApiCart] = useState([]);
  const [render, setRender] = useState(false);
  const [token, setToken] = useState(
    localStorage.getItem("customer_token") ? true : false
  );

  // persist with useEffect from database
  // useEffect(() => {
  //   if (cartItem[0]) console.log(cartItem);
  //   console.log(cartItem);
  // }, [cartItem]);

  const getApiCart = async () => {
    const res = await axios.get("http://localhost:4000/api/cart", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("customer_token")}`,
      },
    });
    const result = res.data.map((i) => ({
      id: i.item._id,
      name: i.item.name,
      price: i.item.price,
      image: i.item.image,
      quantity: i.quantity,
    }));
    // console.log(res.data);
    // console.log(result);
    setApiCart(result);
  };

  useEffect(() => {
    getApiCart();
  }, [render]);

  // dispatcher

  // const addCartItem = useCallback((id, price, item) => {
  //   dispatch({ type: "add_item", payload: { id, price, item } });
  // }, []);
  // const removeCartItem = useCallback((id) => {
  //   dispatch({ type: "sub_item", payload: { id } });
  // }, []);
  // const emptyCart = useCallback((id) => {
  //   dispatch({ type: "full_remove", payload: { id } });
  // }, []);
  let totalCartItems = apiCart.reduce((total, i) => total + i.quantity, 0);

  const totalCartAmount = apiCart.reduce(
    (total, i) => total + i.price * i.quantity,
    0
  );
  return (
    <cartContext.Provider
      value={{
        // cartItem,
        // addCartItem,
        // removeCartItem,
        // emptyCart,
        totalCartItems,
        totalCartAmount,
        token,
        setToken,
        apiCart,
        render,
        setRender,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};
export const useCart = () => useContext(cartContext);
