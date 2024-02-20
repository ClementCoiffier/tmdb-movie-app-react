import { Link } from "react-router-dom";
import { IMG, toPercent, formatDate } from "../../api";
import placeholder from "../../assets/thumbnail.png";

// type = "movie" (par défaut) ou "tv". Les séries utilisent name / first_air_date.
export default function Film({ data, type = "movie" }) {
  if (!data) return null;

  const title = data.title || data.name;
  const poster = data.poster_path ? IMG + data.poster_path : placeholder;
  const score = toPercent(data.vote_average);
  const date = formatDate(data.release_date || data.first_air_date);

  return (
    <div className="movie">
      <Link to={`/detail/${type}/${data.id}`}>
        <img
          src={poster}
          alt={title}
          onError={(e) => {
            e.currentTarget.src = placeholder;
          }}
        />
        <div className="score">
          <p>{score}%</p>
        </div>
        <h5>{title}</h5>
        <p>{date}</p>
      </Link>
    </div>
  );
}
