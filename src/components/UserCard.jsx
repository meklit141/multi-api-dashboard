import { motion } from "framer-motion";
function UserCard({
  user,
  selectedUser,
  setSelectedUser,
  darkMode,
}) {
  const active = selectedUser?.id === user.id;

  return (
    <motion.div
      onClick={() => setSelectedUser(user)}
      initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.03, y: -4 }}
  whileTap={{ scale: 0.98 }}
  transition={{ duration: 0.3 }}
      className={`
        cursor-pointer
        rounded-3xl
        p-5
        transition-all
        duration-300
        border
        hover:scale-[1.02]
        hover:shadow-xl
        ${
          active
            ? "bg-blue-600 text-white border-blue-600 shadow-xl"
            : darkMode
            ? "bg-slate-800 border-slate-700 hover:bg-slate-700 text-white"
            : "bg-white border-gray-200 hover:bg-blue-50 text-gray-800"
        }
      `}
    >
      <div className="flex items-center gap-4">

        <div
          className={`
            w-14
            h-14
            rounded-2xl
            flex
            items-center
            justify-center
            font-bold
            text-xl
            ${
              active
                ? "bg-white text-blue-600"
                : "bg-blue-600 text-white"
            }
          `}
        >
          {user.name.charAt(0)}
        </div>

        <div className="flex-1">

          <h2 className="font-bold text-lg">
            {user.name}
          </h2>

          <p
            className={`text-sm ${
              active
                ? "text-blue-100"
                : darkMode
                ? "text-gray-400"
                : "text-gray-500"
            }`}
          >
            {user.email}
          </p>

          <p
            className={`text-sm ${
              active
                ? "text-blue-100"
                : "text-blue-500"
            }`}
          >
            {user.company.name}
          </p>

        </div>

      </div>
    </motion.div>
  );
}

export default UserCard;