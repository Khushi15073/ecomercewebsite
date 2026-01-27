import React, { useEffect, useState } from "react";
import axios from "axios";
import { createContext } from "react";
import { assets } from "../assets/thumbnails";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext(null);
const API_URL = "http://localhost:8000/api/users";

const ShopContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const thumbnail = assets.thumbnails;
  const [products, setproducts] = useState([]);
  const [getproducts, setGetProducts] = useState([]);
  const currency = "$";
  const [search, setSearch] = useState("");
  const [shoWSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [orders, setOrders] = useState([]);

  const navigate = useNavigate();
  
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (err) {
      console.error("User parse error", err);
      localStorage.removeItem("user");
    }
  }, []);
  const login = async (data) => {
    const res = await axios.post(`${API_URL}/login`, data);
    localStorage.setItem("token", res.data.token);
    console.log("resssss",res)
    setUser(res.data.user);
    return res;
  };

  const signup = async (data) => {
    return axios.post(`${API_URL}/signup`, data);
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  useEffect(() => {
    fetch("http://localhost:8000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setGetProducts(data.Products);
        console.log("fetched data", data.Products);
      })

      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (getproducts.length > 0) {
      const combined = getproducts.slice(0, 10).map((item, index) => ({
        ...item,
        Image: thumbnail[index],
      }));
      setproducts(combined);
    }
  }, [getproducts]);

  const addToCart = async (itemId) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      // cartData[itemId] = {};
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
  };

  useEffect(() => {
    console.log(cartItems);
  }, [cartItems]);

  const getCartCount = () => {
    let totalCount = 0;
    for (const items in cartItems) {
      try {
        if (cartItems[items] > 0) {
          totalCount += cartItems[items];
          console.log("sdsdddd", cartItems[items]);
        }
      } catch (error) {
        console.log(error);
      }
    }
    return totalCount;
  };
  const updateQuantity = async (itemId, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;

    setCartItems(cartData);
  };

  const getCartAmount = () => {
    let totalAmount = 0;

    for (const itemId in cartItems) {
      const itemInfo = products.find((product) => product._id === itemId);

      if (itemInfo && cartItems[itemId] > 0) {
        totalAmount += itemInfo.price * cartItems[itemId];
      }
    }

    return totalAmount;
  };
  const placeOrder = async (cartData, orderForm) => {
    try {
      const res = await fetch("http://localhost:8000/api/orders/place", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userDetails: orderForm,
          cartItems: cartData,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setOrders([...orders, data.order.items]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const clearCart = () => {
    setCartItems({});
  };

  const value = {
    assets,
    currency,
    products,
    search,
    setSearch,
    shoWSearch,
    setShowSearch,
    user,
    // loginUser,
    logoutUser,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    placeOrder,
    orders,
    clearCart,
    login,
    signup,
  };
  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};
export default ShopContextProvider;
