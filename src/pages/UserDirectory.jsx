import { useState, useEffect } from "react";
import UserCard from "../components/UserCard";
import UserProfile from "../components/UserProfile";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
function UserDirectory({ darkMode }) {
  const [users,setUsers]=useState([]);
  const [selectedUser,setSelectedUser]=useState(null);
  const [search,setSearch]=useState("");
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    const controller=new AbortController();
    fetch("https://jsonplaceholder.typicode.com/users",{signal:controller.signal})
      .then(r=>r.json())
      .then(data=>{setUsers(data);setLoading(false);})
      .catch(e=>{if(e.name!=="AbortError")console.log(e);setLoading(false);});
    return ()=>controller.abort();
  },[]);

  const filteredUsers=users.filter(u=>u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className={darkMode?"min-h-screen p-8 bg-gray-900 text-white":"min-h-screen p-8 bg-gradient-to-br from-slate-100 to-blue-100"}>
      <div className="mb-10">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
  <div>
    <h1 className="text-4xl font-black">
      👥 User Directory
    </h1>

    <p
      className={`mt-2 ${
        darkMode ? "text-gray-400" : "text-gray-600"
      }`}
    >
      Browse users, companies, and contact information.
    </p>
  </div>

  <div
    className={`mt-6 md:mt-0 px-5 py-3 rounded-full shadow-lg ${
      darkMode
        ? "bg-slate-800"
        : "bg-white"
    }`}
  >
    <p className="text-3xl font-black text-blue-600">
      {users.length}
    </p>

    <p
      className={`text-sm ${
        darkMode ? "text-gray-400" : "text-gray-500"
      }`}
    >
      Total Users
    </p>
  </div>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
  <div
    className={`rounded-2xl p-5 shadow-lg ${
      darkMode ? "bg-slate-800" : "bg-white"
    }`}
  >
    <p className="text-3xl">👥</p>
    <h3 className="text-2xl font-bold mt-2">{users.length}</h3>
    <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
      Total Users
    </p>
  </div>

  <div
    className={`rounded-2xl p-5 shadow-lg ${
      darkMode ? "bg-slate-800" : "bg-white"
    }`}
  >
    <p className="text-3xl">🏢</p>
    <h3 className="text-2xl font-bold mt-2">
      {new Set(users.map(user => user.company.name)).size}
    </h3>
    <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
      Companies
    </p>
  </div>

  <div
    className={`rounded-2xl p-5 shadow-lg ${
      darkMode ? "bg-slate-800" : "bg-white"
    }`}
  >
    <p className="text-3xl">📧</p>
    <h3 className="text-2xl font-bold mt-2">Live</h3>
    <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
      API Status
    </p>
  </div>
</div>
  <p
    className={`mt-3 text-lg ${
      darkMode ? "text-gray-400" : "text-gray-600"
    }`}
  >
    Browse user profiles, search instantly, and explore
    contact details in a clean interactive directory.
  </p>
</div>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={darkMode?"rounded-3xl p-6 bg-gray-800":"rounded-3xl p-6 bg-white"}>
          <div className="relative mb-6">
  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
    🔍
  </span>

  <input
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search users..."
    className={`w-full pl-12 pr-4 py-3 rounded-2xl border transition-all duration-300 focus:ring-2 focus:ring-blue-500 outline-none ${
      darkMode
        ? "bg-slate-700 border-slate-600 text-white placeholder-gray-400"
        : "bg-slate-100 border-gray-200 text-black"
    }`}
  />
</div> 
          <div className="space-y-4">
            {loading ? <p>Loading...</p> : filteredUsers.map(user=>(
              <UserCard key={user.id} user={user} selectedUser={selectedUser} setSelectedUser={setSelectedUser} darkMode={darkMode}/>
            ))}
          </div>
        </div>
        <div
  className={
    darkMode
      ? "rounded-3xl p-8 bg-gray-800 shadow-xl"
      : "rounded-3xl p-8 bg-white shadow-xl"
  }
>
  <UserProfile
    selectedUser={selectedUser}
    darkMode={darkMode}
  />
</div>
      </div>
      <Footer darkMode={darkMode} />
    </div>
  );
}
export default UserDirectory;
