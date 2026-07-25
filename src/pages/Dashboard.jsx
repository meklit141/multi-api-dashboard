function Dashboard({ darkMode }) {
  return (
    <div
      className={`min-h-screen flex flex-col justify-center items-center ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <h1 className="text-5xl font-bold text-blue-600">
        Interactive Multi-API Dashboard
      </h1>

      <p
        className={`mt-4 text-lg ${
          darkMode ? "text-gray-300" : "text-gray-700"
        }`}
      >
        Welcome to my dashboard.
      </p>
    </div>
  );
}

export default Dashboard;