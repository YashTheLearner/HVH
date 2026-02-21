import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.svg";

export default function Navbar() {

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Research", path: "/research" },
    { name: "Team", path: "/team" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="w-full bg-black text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} className="h-12" alt="logo" />
          <span className="text-lg font-semibold tracking-wide">
            HVH HELMETS
          </span>
        </div>

        {/* Nav Links */}
        <ul className="flex items-center gap-8 text-sm">
          {navItems.map((item) => (
            <li key={item.name} className="relative">
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "text-red-500 font-medium relative"
                    : "text-gray-300 hover:text-white transition relative"
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-red-500"></span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

      </nav>

      <div className="border-t border-gray-800" />
    </header>
  );
}
