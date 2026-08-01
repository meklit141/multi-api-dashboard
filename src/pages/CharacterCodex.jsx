import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
function Characters({ darkMode }) {
  
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
const charactersPerPage = 18;
  useEffect(() => {
  const controller = new AbortController();

  fetch("https://rickandmortyapi.com/api/character", {
  signal: controller.signal,
})
  .then((response) => {
    if (!response.ok) {
      throw new Error("Failed to fetch characters.");
    }
    return response.json();
  })
  .then(async (data) => {
    const totalApiPages = data.info.pages;

    const requests = [];

    for (let page = 2; page <= totalApiPages; page++) {
      requests.push(
        fetch(`https://rickandmortyapi.com/api/character?page=${page}`, {
          signal: controller.signal,
        }).then((response) => response.json())
      );
    }

    const remainingPages = await Promise.all(requests);

    const allCharacters = [
      ...data.results,
      ...remainingPages.flatMap((page) => page.results),
    ];

    setCharacters(allCharacters);
  })
  .catch((error) => {
    if (error.name !== "AbortError") {
      setError(error.message);
    }
  })
  .finally(() => {
    setLoading(false);
  });

  return () => {

    controller.abort();
  };
}, []);

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())

  );

const totalPages = Math.ceil(
  filteredCharacters.length / charactersPerPage
);

const startIndex = (currentPage - 1) * charactersPerPage;

const currentCharacters = filteredCharacters.slice(
  startIndex,
  startIndex + charactersPerPage
);

if (loading) {
  return (
    <div
  className={`min-h-screen transition-colors duration-500 ${
    darkMode
      ? "bg-slate-950 text-white"
      : "bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900"
  }`}
>
      <p className="text-xl">Loading characters...</p>
    </div>
  );
}

if (error) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-red-500">{error}</p>
    </div>
  );
}
  return (
    <div
  className={`min-h-screen p-6 transition-colors duration-500 ${
    darkMode
      ? "bg-slate-950 text-white"
      : "bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900"
  }`}
>
       <div className="flex flex-col items-center text-center">
  <h1 className="text-4xl font-bold">
    Explore the Multiverse
  </h1>

  <p
    className={`mt-3 max-w-2xl ${
      darkMode ? "text-gray-300" : "text-gray-600"
    }`}
  >
    Discover your favorite Rick & Morty characters, their origins,
    species, and adventures across infinite realities.
  </p>

  <div className="mt-6 w-full max-w-xl">
    <input
      type="text"
      placeholder="Search characters..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className={`w-full rounded-xl px-5 py-3 text-center shadow-md outline-none transition ${
        darkMode
          ? "bg-slate-800 text-white placeholder-gray-400"
          : "bg-white text-gray-900 placeholder-gray-400"
      }`}
    />
  </div>
</div>
 


      {filteredCharacters.length === 0 && (
        <p
          className={`text-center text-lg mb-6 ${
            darkMode ? "text-gray-300" : "text-gray-500"
          }`}
        >
          No characters found. Try another search.
        </p>
      )}

     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
  {currentCharacters.map((character) => (
    <motion.div
      key={character.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -3 }}
      transition={{ duration: 0.25 }}
      className={`flex overflow-hidden rounded-2xl shadow-lg ${
        darkMode
          ? "bg-slate-800 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      {/* IMAGE — 50% */}
      <div className="w-1/2 shrink-0">
        <img
          src={character.image}
          alt={character.name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* INFORMATION — 50% */}
      <div className="flex w-1/2 flex-col justify-center p-4">
        <h2 className="text-xl font-bold">
          {character.name}
        </h2>

        <p
          className={`mt-1 text-sm ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {character.species}
        </p>

        <span
          className={`mt-3 w-fit rounded-full px-2.5 py-1 text-xs font-medium ${
            character.status === "Alive"
              ? "bg-green-100 text-green-700"
              : character.status === "Dead"
              ? "bg-red-100 text-red-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {character.status}
        </span>

        <div
          className={`mt-3 space-y-1 text-xs ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <span className="font-semibold">Gender:</span>{" "}
            {character.gender}
          </p>

          <p>
            <span className="font-semibold">Origin:</span>{" "}
            {character.origin?.name}
          </p>

          <p>
            <span className="font-semibold">Location:</span>{" "}
            {character.location?.name}
          </p>
        </div>

        <button
          onClick={() => setSelectedCharacter(character)}
          className="mt-4 w-fit rounded-lg bg-blue-600 px-3 py-2 text-sm text-white transition hover:bg-blue-700"
        >
          View Details
        </button>
      </div>
    </motion.div>
    ))}

</div>

{/* CHARACTER DETAILS MODAL */}
{selectedCharacter && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
    <div
      className={`relative w-full max-w-2xl rounded-3xl p-8 shadow-2xl ${
        darkMode
          ? "bg-slate-800 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <button
        onClick={() => setSelectedCharacter(null)}
        className="absolute right-4 top-4 text-2xl font-bold hover:text-red-500"
      >
        ✕
      </button>

      <div className="flex flex-col gap-8 md:flex-row">
        <img
          src={selectedCharacter.image}
          alt={selectedCharacter.name}
          className="h-48 w-48 rounded-2xl object-cover"
        />

        <div className="flex-1">
          <h2 className="mb-4 text-3xl font-bold">
            {selectedCharacter.name}
          </h2>

          <div className="space-y-2">
            <p>
              <strong>Status:</strong> {selectedCharacter.status}
            </p>

            <p>
              <strong>Species:</strong> {selectedCharacter.species}
            </p>

            <p>
              <strong>Gender:</strong> {selectedCharacter.gender}
            </p>

            <p>
              <strong>Origin:</strong>{" "}
              {selectedCharacter.origin?.name}
            </p>

            <p>
              <strong>Location:</strong>{" "}
              {selectedCharacter.location?.name}
            </p>

            <p>
              <strong>Episodes:</strong>{" "}
              {selectedCharacter.episode?.length}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => setSelectedCharacter(null)}
        className="mt-8 w-full rounded-xl bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
      >
        Close
      </button>
    </div>
  </div>
)}

{/* PAGINATION */}
{totalPages > 1 && (
  <div className="mt-10 flex items-center justify-center gap-3">
    <button
      onClick={() =>
        setCurrentPage((page) => Math.max(page - 1, 1))
      }
      disabled={currentPage === 1}
      className={`rounded-xl px-4 py-2 ${
        currentPage === 1
          ? "cursor-not-allowed opacity-40"
          : "bg-blue-600 text-white hover:bg-blue-700"
      }`}
    >
      ← Previous
    </button>

    <span
      className={`rounded-xl px-4 py-2 ${
        darkMode
          ? "bg-slate-800 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      Page {currentPage} of {totalPages}
    </span>

    <button
      onClick={() =>
        setCurrentPage((page) =>
          Math.min(page + 1, totalPages)
        )
      }
      disabled={currentPage === totalPages}
      className={`rounded-xl px-4 py-2 ${
        currentPage === totalPages
          ? "cursor-not-allowed opacity-40"
          : "bg-blue-600 text-white hover:bg-blue-700"
      }`}
    >
      Next →
    </button>
  </div>
)}

<Footer darkMode={darkMode} />
    </div>
  );
}

export default Characters;