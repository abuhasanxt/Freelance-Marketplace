import React, { use } from "react";

import { Link } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { auth } from "../../firebase.init";
import Swal from "sweetalert2";

const SignUp = () => {
  const { createUser } = use(AuthContext);
  const navigate = useNavigate();
  const handleSignUp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photo = e.target.photo.value;
    const password = e.target.password.value;
    console.log(name, email, photo, password);
    // createUser

    createUser(email, password)
      .then((result) => {
        console.log(result);
        Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your account create has been successfully",
  showConfirmButton: false,
  timer: 1500
});
        navigate("/");
        const profile = {
          displayName: name,
          photoURL: photo,
        };

        updateProfile(auth.currentUser, profile);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen mt-10 bg-gray-200 flex items-center justify-center dark:bg-gray-900 dark:text-white px-4">
      <div className=" p-8 rounded-2xl shadow-xl w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create an Account
        </h2>

        <form onSubmit={handleSignUp} className="fieldset text-xl">
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            placeholder="email@example.com"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />
          <label className="label">Photo URL</label>
          <input
            type="text"
            name="photo"
            placeholder="https://example.com/photo.jpg"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$"
            title="Password must be at least 6 characters and include uppercase, lowercase, and a number."
            placeholder="Your password"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-2 hover:bg-gray-800"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-red-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
