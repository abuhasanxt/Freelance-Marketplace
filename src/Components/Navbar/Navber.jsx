import React, { useState, useEffect, use } from "react";
import logo from "./../../assets/download.jpg";
import { NavLink } from "react-router-dom";
import "./navBar.css";
import { Link } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import Swal from "sweetalert2";

const Navber = () => {
  const [darkMode, setDarkMode] = useState(false);
  const { user, singOutUser } = use(AuthContext);
  console.log("nav", user);

  const handleSignOut = () => {
    singOutUser()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Sing Out Successful",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // ✅ On first load, check localStorage for saved theme
  useEffect(() => {
    const isDark = localStorage.getItem("theme") === "dark";
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  // ✅ Toggle dark mode and update localStorage
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  const links = (
    <>
      <li>
        <NavLink to="/" className="hover:underline">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/addTask" className="hover:underline">
          Add Task
        </NavLink>
      </li>
      <li>
        <NavLink to="/brows" className="hover:underline">
          Browse Tasks
        </NavLink>
      </li>
      <li>
        <NavLink to="/myPostedTasks" className="hover:underline">
          My Posted Tasks
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 dark:bg-gray-900 dark:text-white shadow-sm px-4 ">
      {/* Left - Logo and name */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <img className="w-10 h-10 rounded" src={logo} alt="Logo" />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 dark:bg-gray-800 rounded-box w-52 z-10"
          >
            {links}
          </ul>
        </div>
        <img
          className="hidden lg:block w-10 h-10 rounded mr-2"
          src={logo}
          alt="Logo"
        />
        <span className="font-bold text-lg">Freelance Marketplace</span>
      </div>

      {/* Center - Menu Links */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      {/* Right - Dark Mode & Login */}
      <div className="navbar-end flex items-center gap-3">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="border-2 border-dashed px-3 py-1 rounded-full flex items-center gap-1"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {/* Login Button */}
        <div className="navbar-end">
          {user ? (
            <>
              <img
                src={user.photoURL}
                title={user.displayName}
                alt="user"
                className="w-12 h-12 rounded-full cursor-pointer"
              />

              <Link to="/login">
                <button onClick={handleSignOut} className="btn">
                  Sign Out
                </button>
              </Link>
            </>
          ) : (
            <Link to="/login">
              <button className="btn">Login</button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navber;
