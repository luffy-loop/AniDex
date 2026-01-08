import CharacterCard from "./CharacterCard";

function CharacterList({ characters, onSelect }) {
  return (
    <div className="card-container">
      {characters.map((c) => (
        <CharacterCard key={c.id} character={c} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default CharacterList;
