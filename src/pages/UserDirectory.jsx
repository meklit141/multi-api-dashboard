import { useState, useEffect } from "react";
import UserCard from "../components/UserCard";
function UserDirectory({ darkMode }) {
  const [users, setUsers] = useState([]);
const [selectedUser, setSelectedUser] = useState(null);
 useEffect(() => {
  const controller = new AbortController();

  fetch("https://jsonplaceholder.typicode.com/users", {
    signal: controller.signal,
  })
    .then((response) => response.json())
    .then((data) => {
      setUsers(data);
    })
    .catch((error) => {
      if (error.name !== "AbortError") {
        console.log(error);
      }
    });

  return () => {
    controller.abort();
  };
}, []);

  return (
  <div className="p-8">
    <h1 className="text-4xl font-bold mb-6">User Directory</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => (
  <UserCard
  key={user.id}
  user={user}
  setSelectedUser={setSelectedUser}
  darkMode={darkMode}
/>
))}
      
    </div>
    {selectedUser && (
  <div
  className={`mt-8 p-6 border rounded-lg ${
    darkMode
      ? "bg-gray-800 text-white border-gray-700"
      : "bg-gray-100 text-black"
  }`}
>    <h2
  className={`text-2xl font-bold mb-4 ${
    darkMode ? "text-white" : "text-black"
  }`}
>
      {selectedUser.name}'s Details
    </h2>

    <p>
      <strong>Company:</strong> {selectedUser.company.name}
    </p>

    <p>
      <strong>Catchphrase:</strong> {selectedUser.company.catchPhrase}
    </p>

    <p>
      <strong>Latitude:</strong> {selectedUser.address.geo.lat}
    </p>

    <p>
      <strong>Longitude:</strong> {selectedUser.address.geo.lng}
    </p>
  </div>
)}
  </div>
);
}

export default UserDirectory;