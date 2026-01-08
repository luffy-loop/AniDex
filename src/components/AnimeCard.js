function AnimeCard({ anime, onSelect }) {
  return (
    <div className="card" onClick={() => onSelect(anime)}>
      <img src={anime.animeImage} className="card-img" alt={anime.animeName} />
      <h3>{anime.animeName}</h3>
    </div>
  );
}

export default AnimeCard;
