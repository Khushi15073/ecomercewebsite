import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Auth = () => {
  const { login, signup  } = useContext(ShopContext);
  const navigate = useNavigate();
  
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
 

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await login({
          email: form.email,
          password: form.password,
        });

        alert("Login Success");
        navigate("/");
      } else {
        await signup(form);
        alert("Signup Success");
        setIsLogin(true);
      }
    } catch (err) {
      
  alert(
    err.response?.data?.msg ||
    err.response?.data?.error ||
    "Something went wrong"
  );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-96 p-6 shadow-lg"
      >
        <h2 className="text-xl font-bold text-center">
          {isLogin ? "Login" : "Signup"}
        </h2>

        {!isLogin && (
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            className="border p-2"
          />
        )}

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="border p-2"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2"
        />

        <button className="bg-black text-white p-2">
          {isLogin ? "Login" : "Signup"}
        </button>

        <p
          className="text-sm text-center cursor-pointer text-blue-600"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Signup"
            : "Already have an account? Login"}
        </p>
      </form>
    </div>
  );
};

export default Auth;
