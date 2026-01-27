import React from 'react'
import { useNavigate } from "react-router-dom";

const PageNotFound = () => {
      const navigate = useNavigate();
  return (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-7xl font-bold text-black">404</h1>

      <p className="text-xl mt-4 text-gray-600">
        Oops! Page not found
      </p>

      <p className="text-gray-500 mt-2 text-center">
        The page you are looking for doesn’t exist or was moved.
      </p>

      <button
        onClick={() => navigate("/")}
        className="mt-6 px-6 py-2 bg-black text-white rounded hover:bg-gray-800"
      >
        Go to Home
      </button>
    </div>
  )
}

export default PageNotFound
