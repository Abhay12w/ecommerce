import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Registered:", formData);
    // Later: connect with backend API
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black text-white">
      <div className="bg-[#111] p-10 rounded-2xl shadow-lg w-[420px]">
        <h2 className="text-2xl text-[#c5a572] font-semibold text-center mb-6">
          Create an Account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium text-[#c5a572]">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded-md bg-transparent border border-[#c5a572] focus:outline-none focus:ring-2 focus:ring-[#c5a572]"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-[#c5a572]">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-md bg-transparent border border-[#c5a572] focus:outline-none focus:ring-2 focus:ring-[#c5a572]"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-[#c5a572]">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-2 rounded-md bg-transparent border border-[#c5a572] focus:outline-none focus:ring-2 focus:ring-[#c5a572]"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-[#c5a572]">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full px-4 py-2 rounded-md bg-transparent border border-[#c5a572] focus:outline-none focus:ring-2 focus:ring-[#c5a572]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-[#c5a572] text-black font-semibold rounded-md hover:bg-[#b08a50] transition duration-300"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm mt-5 text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#c5a572] hover:underline transition duration-300"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
