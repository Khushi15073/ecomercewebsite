import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import TItle from "../components/Title";
import CartTotal from "../components/CartTotal";

const Orders = () => {
  const { orders, products, currency } = useContext(ShopContext);

  // Get last order placed
  const latestOrder = orders[orders.length - 1];

  return (
    <div className="border-t pt-14">
      <div className="text-2xl mb-3">
        <TItle text1={"YOUR"} text2={"ORDER"} />
      </div>

      {/* <div className="p-4 bg-green-100 border rounded">
        <h2 className="text-lg font-bold">Order Placed Successfully!</h2>
        <p className="text-sm text-gray-600">
          Thank you for shopping with us.
        </p>
      </div> */}

      <div className="mt-6">
        {latestOrder?.map((item, index) => {
          const product = products.find((p) => p._id === item._id);
          return (
          <div>
          <div className="p-4 bg-green-100 border rounded">
        <h2 className="text-lg font-bold">Order Placed Successfully!</h2>
        <p className="text-sm text-gray-600">
          Thank you for shopping with us.
        </p>
      </div> 
              <div key={index} className="flex justify-between py-2 border-b">
              <div>
                <p className="font-medium">{product.title}</p>
                <p className="text-sm text-gray-600">
                  Qty: {item.quantity}
                </p>
              </div>
              <p className="font-bold">
                {currency}{product.price * item.quantity}
              </p>
            </div>
          </div>
          );
        })}
      </div>

      <div className="flex justify-end mt-6">
        <CartTotal />
      </div>
    </div>
  );
};

export default Orders;
