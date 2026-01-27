import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import TItle from "../components/Title";
import { assets } from "../assets/thumbnails";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } =
    useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  useEffect(() => {
    const tempData = [];
    for (const items in cartItems) {
      if (cartItems[items] > 0) {
        tempData.push({
          _id: items,
          quantity: cartItems[items],
        });
      }
    }
    console.log(tempData);
    setCartData(tempData);
  }, [cartItems]);

  const handleCheckout = () => {
    const token = localStorage.getItem("token");

    if (cartData.length === 0) {
      alert("Your cart is empty");
      return;
    }
    if (!token) {
      alert("Please login to proceed to checkout");
      navigate("/login");
    } else {
      navigate("/place-order");
    }
  };

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <TItle text1={"YOUR"} text2={"CART"} />
      </div>
      <div>
        {cartData.map((item, index) => {
          const productData = products.find(
            (product) => product._id === item._id,
          );

          return (
            <div
              key={index}
              className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
            >
              <div className="flex items-start gap-6">
                <img className="w-16 sm:w-20" src={productData.Image} alt="" />

                <div>
                  <p className="text-xs sm:text-lg font-medium">
                    {productData.title}
                  </p>
                  <div className="flex items-center gap-5 mt-2">
                    <p>
                      {currency}
                      {productData.price}
                    </p>
                  </div>
                </div>
              </div>
              <input
                onChange={(e) =>
                  e.target.value === 0
                    ? null
                    : updateQuantity(item._id, Number(e.target.value))
                }
                type="number"
                min={1}
                defaultValue={item.quantity}
                className="border max-w-10 sm:max-w-20 py-1 px-2"
              />
              <img
                onClick={() => updateQuantity(item._id, 0)}
                className="w-4 mr-4 sm:w-5 curser-pointer "
                src={assets.bin_icon}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]"></div>
        <CartTotal />
        <div className="w-full text-end">
          <button
  onClick={handleCheckout}
  disabled={cartData.length === 0}
  className={`bg-black text-white text-sm my-8 px-8 py-3 ${
    cartData.length === 0 ? "opacity-50 cursor-not-allowed" : ""
  }`}
>
  PROCEED TO CHECKOUT
</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
