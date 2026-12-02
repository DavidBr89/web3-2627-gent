import React from "react";
import { NavLink, Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div>
      <nav className="h-24 p-2">
        <div className="flex gap-4">
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "underline underline-offset-4 text-teal-500"
                : "no-underline text-gray-400"
            }
            to="/">
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "underline underline-offset-4 text-teal-500"
                : "no-underline text-gray-400"
            }
            to="/events">
            Events
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "underline underline-offset-4 text-teal-500"
                : "no-underline text-gray-400"
            }
            to="/favorites">
            Favorieten
          </NavLink>
        </div>
      </nav>

      {/* Content */}
      <Outlet />

      <footer>&copy; 2026 - Web 3</footer>
    </div>
  );
};

export default RootLayout;
