import { useState } from "react";

function CharacterProfile({ character, onClose }) {
  const [tab, setTab] = useState("overview");

  return (
    <div className="profile">
      <button className="close-btn" onClick={onClose}>✖</button>

      <img src={character.image} className="profile-img" alt={character.name} />
      <h2>{character.name}</h2>

      <div className="tabs">
        <button onClick={() => setTab("overview")}>Overview</button>
        <button onClick={() => setTab("abilities")}>Abilities</button>
        <button onClick={() => setTab("story")}>Story</button>
      </div>

      {tab === "overview" && <p>{character.overview}</p>}

      {tab === "abilities" && (
        <ul>
          {character.abilities.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      )}

      {tab === "story" && <p>{character.story}</p>}

      <a href={character.wiki} target="_blank" rel="noreferrer">
        Read more on Wikipedia →
      </a>
    </div>
  );
}

export default CharacterProfile;
