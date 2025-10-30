import React, { useState } from "react";
import {Link} from "react-router-dom"
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", email);
        console.log("Password:", password);
        // later connect with backend API
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-black text-white">
            <div className="bg-[#111] p-10 rounded-2xl shadow-lg w-[400px]">
                <h2 className="text-2xl text-[#c5a572] font-semibold text-center mb-6">
                    Login to Your Account
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
                    <div>
                        <label className="block mb-2 text-sm font-medium text-[#c5a572]">
                            Email Address
                        </label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 rounded-md bg-transparent border border-[#c5a572] focus:outline-none focus:ring-2 focus:ring-[#c5a572]"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-[#c5a572]">
                            Password
                        </label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 rounded-md bg-transparent border border-[#c5a572] focus:outline-none focus:ring-2 focus:ring-[#c5a572]"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 bg-[#c5a572] text-black font-semibold rounded-md hover:bg-[#b08a50] transition duration-300"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center text-sm mt-5 text-gray-400">
                    Don’t have an account?{" "}
                    <Link
                        to="/register"
                        className="text-[#c5a572] hover:underline transition duration-300"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Login;
