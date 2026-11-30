import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "https://protfolio-ci33.onrender.com/api/auth/login",
        formData
      );

      // localStorage.setItem("token", data.token);

      // login();
      login(data.token);

      toast.success("Admin login successfuly")

      navigate("/admin", { replace: true });

    } catch (error) {
      console.log(error);
      toast.error("Invalid Credentials");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-top">
          <h1>Admin Login</h1>
          <p>Welcome back 👋</p>
        </div>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;