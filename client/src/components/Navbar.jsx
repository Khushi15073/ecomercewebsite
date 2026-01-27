import React, { useContext } from "react";
import { Link, NavLink ,useNavigate } from "react-router-dom";
import { assets } from "../assets/thumbnails";
import { ShopContext } from "../context/ShopContext";

function Navbar() {
    const{setShowSearch , getCartCount} = useContext(ShopContext)
     const navigate = useNavigate();

      const isLoggedIn = Boolean(localStorage.getItem("token"));

   const handleProfileClick = () => {
    if (!isLoggedIn) {
      navigate("/login");
    }
  };


  return (
    <div className="flex items-center justify-between py-5 font-medium">
     <Link to="/"> <p className="text-2xl">FashionForever</p></Link>
      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${
              isActive ? "text-black border-b-2 border-black" : "text-gray-700"
            }`
          }
        >
          <p>Home</p>
        </NavLink>
        <NavLink
          to="/collection"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${
              isActive ? "text-black border-b-2 border-black" : "text-gray-700"
            }`
          }
        >
          <p>Collection</p>
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${
              isActive ? "text-black border-b-2 border-black" : "text-gray-700"
            }`
          }
        >
          <p>About</p>
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${
              isActive ? "text-black border-b-2 border-black" : "text-gray-700"
            }`
          }
        >
          <p>Contact</p>
        </NavLink>
      </ul>

      <div className="flex items-center gap-6">
        <img onClick={() =>{
          setShowSearch(true)
        }}
          src={assets.search_icon}
          alt="search img"
          className="w-4 cursor-pointer"
        />
        <div className="group relative">
          <img className="w-4 cursor-pointer" src={assets.profile_icon}     onClick={handleProfileClick} />
            {/* Dropdown only if logged in */}
         {isLoggedIn && (
    <div className="hidden group-hover:block absolute right-0 pt-4">
      <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
        <Link to="/myprofile" className="hover:text-black">
          My Profile
        </Link>
        <Link to="/orders" className="hover:text-black">
          Orders
        </Link>
        <p
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
          className="cursor-pointer hover:text-black"
        >
          Logout
        </p>
      </div>
    </div>
  )}
        </div>
    

        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} className="w-4 min-w-5" alt="cart icon" />
          <p className="absolute rigth-[-5px] bottom-[-5px] w-4 text-center   bg-black text-white aspect-square rounded-full text-[8px]  ">
        {getCartCount()}
          </p>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
