import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/thumbnails";

const Poduct = () => {
  const { product_id } = useParams();
  console.log("product Id", product_id);
  const { products, currency, 
  addToCart, } = useContext(ShopContext);
  const [productData, setProductDatas] = useState(false);

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === product_id) {
        setProductDatas(item);

        // console.log(item);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [product_id]);

  return productData ? (
    <div className=" boarder-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* product data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* product image */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="  justify-between sm:justify-normal sm:w-[80%] w-full">
            <img className="w-full h-auto" src={productData.Image} />
          </div>
        </div>
        {/* product info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2 ">{productData.title}</h1>
          <div className=" flex items-center gap-1 mt-2 ">
            <img src={assets.star_icon} className="w-3 " />
            <img src={assets.star_icon} className="w-3 " />
            <img src={assets.star_icon} className="w-3 " />
            <img src={assets.star_icon} className="w-3 " />
            <img src={assets.star_dull_icon} className="w-3 " />
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productData.price}
          </p>
          <p className="mt-5  text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          <button onClick={() => addToCart(product_id)} className="bg-black text-white px-8 py-3 mt-5 sm:active:bg-gray-700">
            {" "}
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>


    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Poduct;
