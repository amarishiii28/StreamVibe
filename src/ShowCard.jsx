 
function ShowCard({ show }) {
  return (
    <div className="show-card">

      <img
        src={show.poster}
        alt={show.title}
        className="show-poster"
      />

      <div className="show-info">

        <h3>{show.title}</h3>

        <p className="show-genre">
          {show.genre}
        </p>

        <div className="show-details">
          <span>{show.year}</span>
          <span>⭐ {show.rating}</span>
        </div>

        <button className="watch-btn">
          Watch Now
        </button>

      </div>

    </div>
  );
}

export default ShowCard;
