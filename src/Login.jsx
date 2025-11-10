import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.get("http://localhost:3000/users");
      const users = res.data;


      const validUser = users.find(
        (u) =>
          u.Uname.toLowerCase() === username.toLowerCase() &&
          u.password === password
      );

      if (validUser) {

        localStorage.setItem("savedUser", JSON.stringify(validUser));

        setMessage("✅ Login successful! Redirecting...");
        setTimeout(() => navigate("/"), 2000);
      } else {
        setMessage("❌ Invalid username or password!");
      }
    } catch (err) {
      console.error("Error verifying user:", err);
      setMessage("⚠️ Unable to connect to server!");
    }
  };

  return (
    <div className="flex justify-evenly items-center mt-20">
      <div className="p-3 h-[350px] rounded-4xl w-[300px] shadow-2xl">
        <h1 className="font-bold flex text-2xl justify-center text-black mb-5 mt-5">
          Login
        </h1>

        <form onSubmit={handleLogin}>
          <input
            className="p-2 rounded-xl outline-none border-gray-500 border-1 mt-2 w-full"
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            className="p-2 rounded-xl outline-none border-gray-500 border-1 mt-2 w-full"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex justify-center items-center">
            <button
              className="w-[260px] h-[50px] p-2 bg-green-500 rounded-2xl mt-3 mb-5 align-middle hover:bg-green-600 cursor-pointer"
              type="submit"
            >
              Login
            </button>
          </div>
        </form>

        {
          message && (
            <p className="text-center text-red-600 font-semibold">
              {message}
            </p>
          )
        }

        <div className="link text-center mt-3">
          <p>
            Don’t have an account?{" "}
            <Link to="/signup">
              <span className="text-blue-700">Register Here</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
