import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItems from "../components/ProductItems"
import TItle from "./Title";

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(()=>{
const bestProduct = products.filter((item)=>(item.bestseller));
setBestSeller(bestProduct.slice(0,5))
  },[products])
  return (
    <div className="my-4">
          <div className="text-center py-8 text-3xl">
            <TItle text1={"Best"} text2={"Seller"} />
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 ">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the.
            </p>
          </div>
          {/* rendering products */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
            {bestSeller.map((item) => (
              <ProductItems key={item._id} product={item}  />
            ))}
          </div>
        </div>
  )
};

export default BestSeller;
