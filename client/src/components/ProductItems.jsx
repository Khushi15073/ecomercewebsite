import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItems = ({ product }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link className="text-gray-700 cursor-pointer" to={`/product/${product._id}`}>
      <div className="overflow-hidden">
        <img
          className="hover:scale-110 transition ease-in-out"
          src={product.Image}
        />
        <p>{product.title}</p>

        <p>
          {currency}
          {product.price}
        </p>
        <p>{product.rating}</p>
      </div>
    </Link>
  );
};

export default ProductItems;
