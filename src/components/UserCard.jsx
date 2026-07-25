function UserCard({ user, setSelectedUser, darkMode }) {
  return (
    <div
  className={`border rounded-lg p-4 shadow-md ${
    darkMode
      ? "bg-gray-800 text-white border-gray-700"
      : "bg-white text-black"
  }`}
>
      <h2 className="text-xl font-bold">{user.name}</h2>

      <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
  {user.email}
</p>
      <p className="text-blue-500">{user.website}</p>

      <button
        onClick={() => setSelectedUser(user)}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        View Details
      </button>
    </div>
  );
}

export default UserCard;