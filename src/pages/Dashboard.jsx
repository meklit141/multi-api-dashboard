import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
function Dashboard({ darkMode }) {
  const features = [
    {
      title: "User Directory",
      description: "Browse users, companies, and contact details.",
      icon: "👥",
      link: "/users",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Character Codex",
      description: "Explore the Rick & Morty universe.",
      icon: "👾",
      link: "/characters",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Weather Station",
      description: "Check live weather around the world.",
      icon: "☀️",
      link: "/weather",
      gradient: "from-orange-500 to-pink-500",
    },
  ];

  const stats = [
  { value: "10+", label: "Users", icon: "👥" },
  { value: "800+", label: "Characters", icon: "👾" },
  { value: "Live", label: "Weather API", icon: "☀️" },
];

  return (
    <div
  className={`min-h-screen ${
    darkMode
      ? "bg-slate-900"
      : "bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100"
  }`}
>
  <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

      {/* Hero */}
      <motion.section
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className={`rounded-3xl p-8 shadow-lg transition ${
    darkMode
      ? "bg-slate-800 text-white"
      : "bg-white text-slate-800"
  }`}
><h1 className="text-4xl lg:text-5xl font-black leading-tight">
  Where <span className="text-blue-600">
    Data Comes Alive
  </span> ✨
</h1>

<p className="mt-5 text-lg leading-relaxed">
  A unified API playground where real-time information
  meets a clean and interactive dashboard experience.
  Explore users, characters, and weather data in one
  powerful platform.
</p>

  <Link
  to="/users"
  className="inline-block mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white
  hover:bg-blue-700 transition shadow-md"
>
  Explore APIs →
</Link>
</motion.section>

      {/* Statistics */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
       {stats.map((stat, index) => (
  <motion.div
    key={stat.label}
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}
    className={`rounded-3xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-105 hover:shadow-2xl ${
      darkMode ? "bg-slate-800" : "bg-white"
    }`}
  >
    <h2 className="text-4xl font-black text-blue-600">
      {stat.value}
    </h2>

    <p
  className={`mt-4 max-w-3xl text-lg leading-8 ${
    darkMode ? "text-gray-300" : "text-gray-600"
  }`}
>
      {stat.label}
    </p>

  </motion.div>
))}
      
      </section>

      {/* Feature Cards */}
      <section>
        <h2
          className={`rounded-3xl p-8 shadow-xl backdrop-blur-lg border transition-all duration-300 hover:-translate-y-2 ${
  darkMode
    ? "bg-slate-800/60 border-white/10"
    : "bg-white/60 border-white/50"
}`}
>
          Explore Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
  <motion.div
    key={feature.title}
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{
      duration: 0.5,
      delay: index * 0.2,
    }}
  >
    <Link
      to={feature.link}
              className={`rounded-3xl overflow-hidden shadow-xl hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 ${
                darkMode ? "bg-slate-800" : "bg-white"
              }`}
            >
              <div
                className={`h-36 bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-5xl`}
              >
                {feature.icon}
              </div>

              <div className="p-8">
                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p
  className={`mt-2 text-sm ${
    darkMode ? "text-gray-300" : "text-gray-600"
  }`}
>
  {feature.description}
</p>

                <div className="mt-6 font-semibold text-blue-600">
                  Open →
              
                </div>
              </div>
            </Link>
          </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <motion.section
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className={`rounded-3xl p-10 text-center shadow-xl ${
    darkMode ? "bg-slate-800" : "bg-white"
  }`}
>
        <h2 className="text-3xl font-bold">
          Ready to explore?
        </h2>

        <p
          className={`mt-4 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          Dive into the APIs and experience a clean modern interface
          built with React and Tailwind CSS.
        </p>

        <Link
          to="/characters"
          className="inline-block mt-8 px-8 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300"
        >
          Start Exploring
        </Link>
      </motion.section>
</div>
<Footer darkMode={darkMode} />
    </div>
  );
}

export default Dashboard;