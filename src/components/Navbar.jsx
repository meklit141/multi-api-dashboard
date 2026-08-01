import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
function Navbar({ darkMode, setDarkMode }) {

  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
  { name: "Dashboard", path: "/", icon: "🏠" },
  { name: "Users", path: "/users", icon: "👥" },
  { name: "Characters", path: "/characters", icon: "👾" },
  { name: "Weather", path: "/weather", icon: "🌤️" },
];

  return (
    <motion.header
  initial={{ y: -80, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6 }}
  className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        darkMode
          ? "bg-slate-900/80 border-slate-700"
          : "bg-white/80 border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <motion.div
  whileHover={{ scale: 1.05 }}
  transition={{ duration: 0.2 }}
>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            MultiAPI
          </h1>

          <p
            className={`text-xs ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Dashboard
          </p>
        </motion.div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `px-5 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : darkMode
                    ? "text-gray-300 hover:bg-slate-800 hover:text-white"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <span className="flex items-center gap-2">
  <span>{item.icon}</span>
  {item.name}
</span>
            </NavLink>
          ))}
        </nav>
{/* Mobile Menu Button */}
<button
  onClick={() => setMenuOpen(!menuOpen)}
  className={`md:hidden w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition ${
    darkMode
      ? "bg-slate-800 text-white"
      : "bg-blue-100 text-blue-600"
  }`}
>
  {menuOpen ? "✕" : "☰"}
</button>
        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-md hover:scale-105 ${
              darkMode
                ? "bg-slate-800 text-yellow-400 hover:bg-slate-700"
                : "bg-blue-100 text-blue-600 hover:bg-blue-200"
            }`}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center shadow-lg">
            M
          </div>

      </div>

    </div>
{/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          className={`md:hidden px-6 pb-6 space-y-2 ${
            darkMode ? "bg-slate-900" : "bg-white"
          }`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : darkMode
                    ? "text-gray-300 hover:bg-slate-800"
                    : "text-gray-700 hover:bg-blue-50"
                }`
              }
            >
              <span className="flex items-center gap-2">
                {item.icon}
                {item.name}
              </span>
             </NavLink>
          ))}
        </div>
      )}

    </motion.header>
  );
}

export default Navbar;