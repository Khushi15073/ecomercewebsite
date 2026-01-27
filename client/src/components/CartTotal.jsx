import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import TItle from "./Title";

const CartTotal = () => {
  const { currency, getCartAmount } = useContext(ShopContext);
  return (
    <div className="w-full">
      <div className="text-2xl">
        <TItle text1={"CART"} text2={"TOTALS"} />
      </div>
      <div className="flex flex-col gap-2 mt-2 text-sm">
        <div className="flex justify-between">
          <p>SubTotal</p>
          <p>
            {currency} {getCartAmount()}.00
          </p>
        </div>

        <hr />
        <div className="flex justify-between">
          <p>Shiping FEE</p>
          <p>{currency} 50</p>
        </div>
        <hr />
           <div className="flex justify-between">
          <p>Total</p>
          <p>{currency} {getCartAmount() === 0  ? 0 : getCartAmount() + 50}</p>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
