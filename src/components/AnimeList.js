import AnimeCard from "./AnimeCard";

function AnimeList({ animeData, onSelect }) {
  return (
    <div className="card-container">
      {animeData.map((anime) => (
        <AnimeCard key={anime.id} anime={anime} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default AnimeList;
