import { motion } from "framer-motion";
function UserProfile({ selectedUser, darkMode }) {
  if (!selectedUser) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="w-32 h-32 rounded-full bg-blue-100 flex items-center justify-center text-6xl">
          👤
        </div>

        <h2 className="mt-6 text-3xl font-bold">
          Select a Contact
        </h2>

        <p
          className={`mt-3 max-w-sm ${
            darkMode ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Choose a user from the contact list to display their complete
          profile.
        </p>
      </div>
    );
  }

    return (
  <motion.div
    initial={{ opacity: 0, x: 30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
  >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center gap-8 pb-8 border-b border-gray-200 dark:border-gray-700">

        <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-600 via-cyan-500 to-indigo-600 flex items-center justify-center text-white text-6xl font-bold shadow-xl">
          {selectedUser.name.charAt(0)}
        </div>

        <div className="flex-1">
          <h2 className="text-4xl font-bold">
            {selectedUser.name}
          </h2>

          <p className="text-blue-500 mt-2 text-lg">
            {selectedUser.company.name}
          </p>
        </div>

      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div className={`rounded-3xl p-6 ${
          darkMode ? "bg-slate-700" : "bg-slate-50"
        }`}>
          <h3 className="font-bold text-xl mb-4">
            📧 Contact
          </h3>

          <p><strong>Email:</strong> {selectedUser.email}</p>

          <p className="mt-3">
            <strong>Phone:</strong> {selectedUser.phone}
          </p>

          <p className="mt-3">
            <strong>Website:</strong> {selectedUser.website}
          </p>
        </div>

        <div className={`rounded-3xl p-6 ${
          darkMode ? "bg-slate-700" : "bg-slate-50"
        }`}>
          <h3 className="font-bold text-xl mb-4">
            🏢 Company
          </h3>

          <p>{selectedUser.company.name}</p>

          <p className="mt-3">
            {selectedUser.company.catchPhrase}
          </p>

          <p className="mt-3">
            {selectedUser.company.bs}
          </p>
        </div>

        <div className={`rounded-3xl p-6 ${
          darkMode ? "bg-slate-700" : "bg-slate-50"
        }`}>
          <h3 className="font-bold text-xl mb-4">
            📍 Address
          </h3>

          <p>{selectedUser.address.street}</p>

          <p>{selectedUser.address.suite}</p>

          <p>{selectedUser.address.city}</p>

          <p>{selectedUser.address.zipcode}</p>
        </div>

        <div className={`rounded-3xl p-6 ${
          darkMode ? "bg-slate-700" : "bg-slate-50"
        }`}>
          <h3 className="font-bold text-xl mb-4">
            🌍 Geo
          </h3>

          <p>
            <strong>Latitude:</strong> {selectedUser.address.geo.lat}
          </p>

          <p className="mt-3">
            <strong>Longitude:</strong> {selectedUser.address.geo.lng}
          </p>
        </div>

      </div>
    </motion.div>
  );
}

export default UserProfile;