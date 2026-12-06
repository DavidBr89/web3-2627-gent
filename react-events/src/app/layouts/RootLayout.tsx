import React from "react";
import { NavLink, Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="h-24 p-2 bg-amber-700">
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
            to="/events/create">
            Nieuw event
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
      <div className="grow">
        <Outlet />
      </div>

      <footer className="h-24 bg-amber-700">&copy; 2026 - Web 3</footer>
    </div>
  );
};

export default RootLayout;
