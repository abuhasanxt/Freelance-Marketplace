import React from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
const Login = () => {
  return (
    <div className="min-h-screen mt-10 bg-gray-200 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">Welcome back</h2>

        <form className="fieldset text-xl">
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            placeholder="email@example.com"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Your password"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-2 hover:bg-gray-800"
          >
            Login
          </button>
        </form>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-gray-500">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <button className="w-full bg-gray-100 text-black flex items-center justify-center gap-2 py-2 rounded-full hover:bg-gray-200">
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>

        <p className="text-center mt-4 text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-red-600 font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
