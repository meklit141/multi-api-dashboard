import { motion } from "framer-motion";

function Footer({ darkMode }) {
  return (
    <footer
      className={`mt-16 border-t ${
        darkMode
  ? "bg-slate-900/60 backdrop-blur-xl border-white/10"
  : "bg-white/40 backdrop-blur-xl border-white/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* About */}

          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              🚀 Multi-API Dashboard
            </h2>

            <p
              className={`mt-4 leading-7 ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              A responsive React dashboard demonstrating
              API integration, animations,
              routing, state management,
              and modern UI design.
            </p>
          </motion.div>

          {/* Technologies */}

          <div>

            <h3 className="text-xl font-bold mb-5">
              ⚛ Technologies
            </h3>

            <div className="flex flex-wrap gap-3">

              {[
                "⚛ React",
                "💨 Tailwind",
                "✨ Framer Motion",
                "🧭 React Router",
              ].map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ scale: 1.08 }}
                  className={`px-4 py-2 rounded-full font-medium cursor-default ${
                    darkMode
? "bg-slate-800/60 backdrop-blur-lg border border-white/10 text-white"
: "bg-white/60 backdrop-blur-lg border border-white/50 text-gray-800"
                  }`}
                >
                  {item}
                </motion.span>
              ))}

            </div>

          </div>

          {/* APIs */}

          <div>

            <h3 className="text-xl font-bold mb-5">
              🌍 APIs Used
            </h3>

            <div className="space-y-3">

              {[
                "👥 JSONPlaceholder",
                "👽 Rick & Morty API",
                "☀️ Open-Meteo",
              ].map((api) => (
                <motion.div
                  key={api}
                 whileHover={{
  x: 8,
  scale: 1.03,
}}
                  className={`rounded-xl p-4 ${
                    darkMode
? "bg-slate-800/60 backdrop-blur-lg border border-white/10"
: "bg-white/60 backdrop-blur-lg border border-white/50 shadow-sm"
                  }`}
                >
                  {api}
                </motion.div>
              ))}

            </div>

          </div>

        </div>

        <div
  className={`mt-10 pt-6 border-t text-center ${
    darkMode
      ? "border-slate-700 text-gray-400"
      : "border-gray-300 text-gray-500"
  }`}
>
  <p className="font-medium">
    © 2026 MultiAPI Dashboard
  </p>

  <p className="mt-2">
    Designed & Developed by <span className="font-semibold">Meklit Tesfaye</span>
  </p>

  <p className="mt-2 text-sm">
    React • Tailwind CSS • Framer Motion
  </p>
</div>
      </div>
    </footer>
  );
}

export default Footer;