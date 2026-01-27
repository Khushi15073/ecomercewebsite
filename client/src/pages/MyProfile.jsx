import React, { useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, logoutUser } = useContext(ShopContext);
  const navigate = useNavigate();


  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white w-96 p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">My Profile</h2>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="font-semibold">Username:</span>
            <span>{user.username}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Email:</span>
            <span>{user.email}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">User ID:</span>
            <span className="text-sm text-gray-500">{user._id}</span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex-1 border border-black py-2"
          >
            Home
          </button>

          <button
            onClick={() => {
              logoutUser();
              navigate("/login");
            }}
            className="flex-1 bg-black text-white py-2"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
