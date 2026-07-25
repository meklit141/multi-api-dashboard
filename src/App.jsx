import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import UserDirectory from "./pages/UserDirectory";
import CharacterCodex from "./pages/CharacterCodex";
import Weather from "./pages/Weather";

function App() {
  const [darkMode, setDarkMode] = useState(false);
console.log("App dark mode:", darkMode);
  return (
    <div className={darkMode ? "dark bg-gray-900 min-h-screen text-white" : "bg-white min-h-screen text-black"}>

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        <Route path="/" element={<Dashboard darkMode={darkMode} />} />

        <Route 
          path="/users" 
          element={<UserDirectory darkMode={darkMode} />} 
        />

        <Route 
          path="/characters" 
          element={<CharacterCodex darkMode={darkMode} />} 
        />

       <Route
  path="/weather"
  element={<Weather darkMode={darkMode} />}
/>

      </Routes>

    </div>
  );
}

export default App;