import { NavLink } from "react-router-dom";

const menus = [
  { name: "Dashboard", to: "/" },
  { name: "Movies", to: "/movies" },
  { name: "Favorit", to: "/favorit" },
  { name: "Genre", to: "/genre" },
];

export default function Navbar() {
  return (
    <nav className="w-full bg-linear-to-r from-indigo-700 via-purple-700 to-pink-600 shadow-lg">
      <div className="flex items-center justify-between px-8 h-16">
        {/* LOGO */}
        <h1 className="text-white font-bold text-xl tracking-wide">
          🎬 AZAMovie
        </h1>

        {/* MENU */}
        <div className="flex gap-6">
          {menus.map((menu) => (
            <NavLink
              key={menu.to}
              to={menu.to}
              className={({ isActive }) =>
                `
                relative text-sm font-medium transition-all duration-300
                ${isActive ? "text-white" : "text-white/80"}
                hover:text-white
                after:absolute after:left-0 after:-bottom-1
                after:h-0.5 after:bg-white
                after:w-0 hover:after:w-full
                after:transition-all after:duration-300
                `
              }
            >
              {menu.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
