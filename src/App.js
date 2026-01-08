import { useState } from "react";
import data from "./data/characters";
import AnimeList from "./components/AnimeList";
import CharacterList from "./components/CharacterList";
import CharacterProfile from "./components/CharacterProfile";
import "./index.css";

function App() {
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [search, setSearch] = useState("");

  const filteredAnime = data.filter((anime) =>
    anime.animeName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="app"
      style={{ backgroundColor: selectedAnime?.theme || "#0f172a" }}
    >
      <h1>Anime Explorer</h1>

      {!selectedAnime && (
        <>
          <input
            className="search"
            placeholder="Search anime..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <AnimeList animeData={filteredAnime} onSelect={setSelectedAnime} />
        </>
      )}

      {selectedAnime && !selectedCharacter && (
        <>
          <button className="back-btn" onClick={() => setSelectedAnime(null)}>
            ← Back to Anime
          </button>

          <h2>{selectedAnime.animeName}</h2>

          <CharacterList
            characters={selectedAnime.characters}
            onSelect={setSelectedCharacter}
          />
        </>
      )}

      {selectedCharacter && (
        <CharacterProfile
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
}

export default App;
