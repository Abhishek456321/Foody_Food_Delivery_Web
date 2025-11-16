import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Contact from "./pages/contact/Contact";
import About from "./pages/about/About";
import Menu from "./pages/menu/Menu";
import Cart from "./pages/cart/Cart";
import EsewaGate from "./components/payment/EsewaGate";
import MyOrder from "./pages/order/MyOrder";
import AdminHome from "./pages/adminPages/adminHome/AdminHome";
import ListItems from "./pages/adminPages/adminList/ListItems";
import Orders from "./pages/adminPages/adminOrders/Orders";
import AdminLogin from "./pages/adminPages/adminLogin/AdminLogin";
import AdminProtectedRoute from "./adminComponent/AdminProtectedRoute";
import CustomerProtectedRoute from "./components/protectedRoute/CustomerProtectedRoute";
import DeliveryPay from "./pages/deliveryInfo/DeliveryPay";
import EditItemPage from "./pages/adminPages/editPage/EditItemPage";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route
          path="/contact"
          element={
            <CustomerProtectedRoute>
              <Contact></Contact>
            </CustomerProtectedRoute>
          }
        ></Route>
        <Route path="/about" element={<About></About>}></Route>
        <Route
          path="/menu"
          element={
            <CustomerProtectedRoute>
              <Menu></Menu>
            </CustomerProtectedRoute>
          }
        ></Route>
        {/* <Route path="/login" element={<Login></Login>}></Route> */}
        <Route
          path="/cart"
          element={
            <CustomerProtectedRoute>
              <Cart></Cart>
            </CustomerProtectedRoute>
          }
        ></Route>
        <Route path="/pay" element={<EsewaGate></EsewaGate>}></Route>
        <Route
          path="/my-order"
          element={
            <CustomerProtectedRoute>
              <MyOrder></MyOrder>
            </CustomerProtectedRoute>
          }
        ></Route>
        <Route
          path="/delivery-info"
          element={
            <CustomerProtectedRoute>
              <DeliveryPay></DeliveryPay>
            </CustomerProtectedRoute>
          }
        ></Route>
        <Route path="/pay/failure" element={<h1>Payment Failed</h1>}></Route>

        {/*Admin*/}
        <Route path="/foody-admin" element={<AdminLogin />}></Route>
        <Route
          path="/foody-admin/home"
          element={
            <AdminProtectedRoute>
              <AdminHome />
            </AdminProtectedRoute>
          }
        ></Route>
        <Route
          path="/foody-admin/items"
          element={
            <AdminProtectedRoute>
              <ListItems />
            </AdminProtectedRoute>
          }
        ></Route>
        <Route
          path="/foody-admin/orders"
          element={
            <AdminProtectedRoute>
              <Orders />
            </AdminProtectedRoute>
          }
        ></Route>
        <Route
          path="/foody-admin/:id"
          element={
            <AdminProtectedRoute>
              <EditItemPage />
            </AdminProtectedRoute>
          }
        ></Route>
      </Routes>
    </>
  );
};

export default App;
