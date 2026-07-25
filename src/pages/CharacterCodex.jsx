import { useState, useEffect } from "react";

function Characters({ darkMode }) {
  
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  useEffect(() => {
  const controller = new AbortController();

  fetch("https://rickandmortyapi.com/api/character", {
    signal: controller.signal,
  })
    .then((response) => response.json())
    .then((data) => {
      setCharacters(data.results || []);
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

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`p-6 min-h-screen ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-white text-black"
      }`}
    >
      <h1 className="text-3xl font-bold mb-6">
        Rick & Morty Character Codex
      </h1>

      <input
        type="text"
        placeholder="Search characters..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={`w-full md:w-80 p-2 mb-6 border rounded-lg ${
          darkMode
            ? "bg-gray-800 text-white border-gray-700"
            : "bg-white text-black border-gray-300"
        }`}
      />

      {filteredCharacters.length === 0 && (
        <p
          className={`text-center text-lg mb-6 ${
            darkMode ? "text-gray-300" : "text-gray-500"
          }`}
        >
          No characters found. Try another search.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {filteredCharacters.map((character) => (
          <div
            key={character.id}
            className={`rounded-lg shadow-md p-4 ${
              darkMode
                ? "bg-gray-800 text-white"
                : "bg-white text-black"
            }`}
          >
            <img
              src={character.image}
              alt={character.name}
              className="w-full rounded-lg"
            />

            <h2 className="text-xl font-bold mt-3">
              {character.name}
            </h2>

            <div className="mt-2">
              <span className="font-semibold">
                Status:{" "}
              </span>

              <span
                className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold ${
                  character.status === "Alive"
                    ? "bg-green-500"
                    : character.status === "Dead"
                    ? "bg-red-500"
                    : "bg-gray-500"
                }`}
              >
                {character.status}
              </span>
            </div>

            <div className="mt-2">
              <span className="font-semibold">
                Species:{" "}
              </span>

              <span className="inline-block px-3 py-1 rounded-full bg-blue-500 text-white text-sm font-semibold">
                {character.species}
              </span>
            </div>

            <button
              onClick={() => setSelectedCharacter(character)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              View Details
            </button>
          </div>
        ))}

      </div>


      {selectedCharacter && (
        <div
          className={`mt-8 p-6 rounded-lg shadow-lg ${
            darkMode
              ? "bg-gray-800 text-white"
              : "bg-white text-black"
          }`}
        >
          <h2 className="text-2xl font-bold mb-4">
            {selectedCharacter.name}
          </h2>

          <p>
            <strong>Gender:</strong>{" "}
            {selectedCharacter.gender}
          </p>

          <p>
            <strong>Origin:</strong>{" "}
            {selectedCharacter.origin.name}
          </p>

          <p>
            <strong>Location:</strong>{" "}
            {selectedCharacter.location.name}
          </p>

          <p>
            <strong>Episodes:</strong>{" "}
            {selectedCharacter.episode.length}
          </p>

          <button
            onClick={() => setSelectedCharacter(null)}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Close
          </button>
        </div>
      )}

    </div>
  );
}

export default Characters;