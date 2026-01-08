function CharacterCard({ character, onSelect }) {
  return (
    <div className="card" onClick={() => onSelect(character)}>
      <img src={character.image} className="card-img" alt={character.name} />
      <div className="card-text">
        <h3>{character.name}</h3>
        <p>{character.overview}</p>
      </div>
    </div>
  );
}

export default CharacterCard;
