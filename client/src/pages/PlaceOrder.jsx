import React, { useContext, useState } from "react";
import TItle from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/thumbnails";
import { ShopContext } from "../context/ShopContext";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const { cartItems, placeOrder, navigate, clearCart } =
    useContext(ShopContext);
  const [orderForm, setOrderForm] = useState({
    FirstName: "",
    LastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    PhoneNumber: "",
  });

  const handleChange = async (e) => {
    setOrderForm({ ...orderForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  };
  const cartData = [];
  for (const id in cartItems) {
    if (cartItems[id] > 0) {
      cartData.push({
        _id: id,
        quantity: cartItems[id],
      });
    }
  }

  return (
    <div className=" flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t">
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <TItle text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-full sm:max-w-[480px]"
        >
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="FirstName"
              value={orderForm.FirstName}
              name="FirstName"
              onChange={handleChange}
              className="  border border-gray-300  rounded py-1.5 px-3.5 w-full "
            />
            <input
              type="text"
              placeholder="LastName"
              name="LastName"
              value={orderForm.LastName}
              onChange={handleChange}
              className="border border-gray-300  rounded py-1.5 px-3.5 w-ful "
            />
          </div>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="email"
              name="email"
              value={orderForm.email}
              onChange={handleChange}
              className="border border-gray-300  rounded py-1.5 px-3.5 w-full "
              required
            />
            <input
              type="text"
              placeholder="address"
              name="address"
              value={orderForm.address}
              onChange={handleChange}
              className="border border-gray-300  rounded py-1.5 px-3.5 w-full "
              required
            />
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="city"
              name="city"
              value={orderForm.city}
              onChange={handleChange}
              required
              className="border border-gray-300  rounded py-1.5 px-3.5 w-full "
            />
            <input
              type="text"
              placeholder="State"
              name="state"
              value={orderForm.state}
               onChange={handleChange}
              required
              className="border border-gray-300  rounded py-1.5 px-3.5 w-full "
            />
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="zipCode"
              name="zipCode"
              value={orderForm.zipCode}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded py-1.5 px-3.5 w-full "
            />
            <input
              type="text"
              placeholder="country"
              name="country"
              value={orderForm.country}
              onChange={handleChange}
              required
              className="border border-gray-300  rounded py-1.5 px-3.5 w-full "
            />
          </div>
          <input
            type="tel"
            placeholder="Phone Number"
            name="PhoneNumber"
            value={orderForm.PhoneNumber}
            onChange={handleChange}
            maxLength={10}
            required
            className="border border-gray-300  rounded py-1.5 px-3.5 w-full "
          />
        </form>
      </div>
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12">
          <TItle text1={"PAYMENT"} text2={"METHOD"} />
          <div className="flex gap-3 flex-col lg:flex-row">
            <div
              onClick={() => setMethod("strip")}
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3.5 border rounded-full ${method === "strip" ? "bg-green-400" : ""}`}
              >
                <img className="h-5 mx-4" src={assets.stripe_logo} />
              </p>
            </div>
            <div
              onClick={() => setMethod("razor")}
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3.5 border rounded-full ${method === "razor" ? "bg-green-400" : ""}`}
              >
                <img className="h-5 mx-4" src={assets.razorpay_logo} />
              </p>
            </div>
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3.5 border rounded-full ${method === "cod" ? "bg-green-400" : ""}`}
              >
                <p className="text-gray-500 text-sm font-medium mx-4">
                  CASH ON DELIVERY
                </p>
              </p>
            </div>
          </div>
          <div className="w-full text-end mt-8">
            {" "}
            <button
              onClick={() => {
                placeOrder(cartData, orderForm);
                clearCart();
                navigate("/orders");
              }}
              className="bg-black text-white px-16 py-3 text-sm"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
