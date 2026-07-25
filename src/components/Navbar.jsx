import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <ul className="flex items-center gap-6 w-full">

        <li>
          <Link to="/">Dashboard</Link>
        </li>

        <li>
          <Link to="/users">Users</Link>
        </li>

        <li>
          <Link to="/characters">Characters</Link>
        </li>

        <li>
          <Link to="/weather">Weather</Link>
        </li>

        {/* Toggle stays at the right */}
        <li className="ml-auto">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-white text-blue-600 px-3 py-1 rounded"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;