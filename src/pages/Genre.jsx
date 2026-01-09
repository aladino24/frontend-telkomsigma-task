import { useEffect, useState } from "react";
import api from "../api/api";

const styles = {
  container: {
    padding: 40,
    minHeight: "100vh",
    background: "linear-gradient(180deg,#f8fafc,#eef2ff)",
  },

  title: {
    fontSize: 28,
    fontWeight: 700,
    color: "#4f46e5",
    marginBottom: 30,
  },

  layout: {
    display: "grid",
    gridTemplateColumns: "280px 1fr",
    gap: 30,
  },

  /* GENRE LIST */
  genreList: {
    background: "#fff",
    borderRadius: 20,
    padding: 20,
    boxShadow: "0 12px 30px rgba(0,0,0,.08)",
  },

  genreItem: (active) => ({
    padding: "12px 16px",
    borderRadius: 12,
    cursor: "pointer",
    marginBottom: 10,
    background: active
      ? "linear-gradient(135deg,#6366f1,#4f46e5)"
      : "#f1f5f9",
    color: active ? "#fff" : "#334155",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontWeight: 600,
  }),

  count: {
    background: "rgba(255,255,255,.25)",
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
  },

  /* TABLE */
  tableWrapper: {
    background: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 12px 30px rgba(0,0,0,.08)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#f1f5f9",
    padding: "14px 18px",
    textAlign: "left",
    fontSize: 14,
    fontWeight: 600,
    color: "#475569",
  },

  td: {
    padding: "14px 18px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: 14,
    color: "#334155",
  },

  popularity: {
    background: "linear-gradient(135deg,#f97316,#ef4444)",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: 999,
    fontWeight: 600,
    fontSize: 12,
  },

  empty: {
    padding: 60,
    textAlign: "center",
    color: "#64748b",
  },
};

export default function Genres() {
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);

  useEffect(() => {
    Promise.all([api.get("/genres"), api.get("/movies/all")]).then(
      ([genreRes, movieRes]) => {
        setGenres(genreRes.data);
        setMovies(movieRes.data.data ?? movieRes.data);
      }
    );
  }, []);

  const moviesByGenre = (genreId) =>
    movies.filter((m) => m.genre_ids?.includes(genreId));

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "-";

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎭 Genre & Movies</h1>

      <div style={styles.layout}>
        {/* GENRE LIST */}
        <div style={styles.genreList}>
          {genres.map((g) => (
            <div
              key={g.id}
              style={styles.genreItem(selectedGenre?.id === g.id)}
              onClick={() => setSelectedGenre(g)}
            >
              {g.name}
              <span style={styles.count}>
                {moviesByGenre(g.id).length}
              </span>
            </div>
          ))}
        </div>

        {/* MOVIE TABLE */}
        <div style={styles.tableWrapper}>
          {!selectedGenre ? (
            <div style={styles.empty}>
              Pilih genre untuk melihat daftar movie 🎬
            </div>
          ) : moviesByGenre(selectedGenre.id).length === 0 ? (
            <div style={styles.empty}>
              Tidak ada movie di genre {selectedGenre.name}
            </div>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Judul</th>
                  <th style={styles.th}>Release Date</th>
                  <th style={styles.th}>Popularity</th>
                </tr>
              </thead>
              <tbody>
                {moviesByGenre(selectedGenre.id).map((m) => (
                  <tr key={m.id}>
                    <td style={styles.td}>
                      <strong>{m.title}</strong>
                    </td>
                    <td style={styles.td}>{formatDate(m.release_date)}</td>
                    <td style={styles.td}>
                      <span style={styles.popularity}>
                        {m.popularity?.toFixed(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
