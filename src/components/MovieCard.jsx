import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";


const styles = {
  card: {
    position: "relative",
    textDecoration: "none",
    color: "#000",
    background: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,.12)",
    transition: "all .25s ease",
  },

  favBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
    fontSize: 22,
    background: "rgba(255,255,255,.9)",
    border: "none",
    borderRadius: "50%",
    width: 40,
    height: 40,
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,.2)",
    transition: "transform .2s ease, color .2s ease",
  },

  imageWrapper: {
    overflow: "hidden",
  },

  img: {
    width: "100%",
    height: 340,
    objectFit: "cover",
    transition: "transform .35s ease",
  },

  body: {
    padding: 14,
  },

  title: {
    fontSize: 16,
    fontWeight: 600,
    marginBottom: 6,
    lineHeight: "1.3",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
  },

  date: {
    fontSize: 13,
    color: "#666",
  },
};



export default function MovieCard({ movie, favorites }) {
  const [isFav, setIsFav] = useState(false);
  const movieId = movie.tmdb_id ?? movie.id;
  const [loading, setLoading] = useState(false);

  

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorite_movies")) || [];
    setIsFav(favs.includes(movieId));
  }, [movie.id]);

  const toggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (loading) return;
    setLoading(true);

    try {
      if (isFav) {
        await api.delete(`/favorites/${movieId}`);
        if(localStorage.getItem("favorite_movies")){
          let favs = JSON.parse(localStorage.getItem("favorite_movies")) || [];
          favs = favs.filter((id) => id !== movie.tmdb_id);
          localStorage.setItem("favorite_movies", JSON.stringify(favs));
          setIsFav(
            favs.includes(movie.tmdb_id)
          )
        }else{
          setIsFav(false);
        }
      } else {
        await api.post("/favorites", {
          movie_id: movieId,
          title: movie.title,
          release_date: movie.release_date,
          popularity: movie.popularity,
          poster_path: movie.poster_path,
        });

        console.log(movieId);
      
          let favs = JSON.parse(localStorage.getItem("favorite_movies")) || [];
          favs.push(movie.tmdb_id);
          localStorage.setItem("favorite_movies", JSON.stringify(favs));
          setIsFav(
            favs.includes(movie.tmdb_id)
          )

      }
    } catch (err) {
      console.log(err);
      alert("Gagal mengubah favorit");
    } finally {
      setLoading(false);
    }
  };


  const formattedDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "-";

  // jika loading true munculkan loading component

  if (loading) {
    return (
      <div style={styles.card}>
        <div
          style={{
            ...styles.imageWrapper,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 340,
          }}
        >
          <span style={{ color: "#999" }}>Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Link to={`/movies/${movie.tmdb_id}`} style={styles.card}>
      {/* FAVORITE ICON */}
      <button
        onClick={toggleFavorite}
        style={{
          ...styles.favBtn,
          color: isFav ? "#e11d48" : "#bbb",
        }}
        title="Favorite"
      >
        ♥
      </button>

      <div style={styles.imageWrapper}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          style={styles.img}
        />
      </div>

      <div style={styles.body}>
        <h3 style={styles.title}>{movie.title}</h3>
        <p style={styles.date}>{formattedDate}</p>
      </div>
    </Link>
  );
}
