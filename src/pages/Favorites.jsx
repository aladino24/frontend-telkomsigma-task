import { useEffect, useMemo, useState } from "react";
import api from "../api/api";

const styles = {
  container: {
    padding: 40,
    minHeight: "100vh",
    background: "linear-gradient(180deg,#f8fafc,#eef2ff)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: 700,
    color: "#4f46e5",
  },

  tableWrapper: {
    background: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 15px 40px rgba(0,0,0,.08)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    padding: "16px 18px",
    background: "#f1f5f9",
    fontSize: 14,
    fontWeight: 600,
    color: "#475569",
    cursor: "pointer",
    userSelect: "none",
    whiteSpace: "nowrap",
  },

  td: {
    padding: "16px 18px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: 14,
    color: "#334155",
    verticalAlign: "middle",
  },

  movieCell: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },

  poster: {
    width: 48,
    height: 72,
    borderRadius: 8,
    objectFit: "cover",
    background: "#e5e7eb",
  },

  popularity: {
    padding: "6px 12px",
    borderRadius: 999,
    background: "linear-gradient(135deg,#f97316,#ef4444)",
    color: "#fff",
    fontWeight: 600,
    fontSize: 12,
    display: "inline-block",
  },

  dislikeBtn: {
    border: "none",
    padding: "8px 14px",
    borderRadius: 12,
    cursor: "pointer",
    background: "linear-gradient(135deg,#ef4444,#dc2626)",
    color: "#fff",
    fontWeight: 600,
    boxShadow: "0 6px 16px rgba(239,68,68,.35)",
  },

  emptyWrapper: {
    marginTop: 80,
    display: "flex",
    justifyContent: "center",
  },

  emptyCard: {
    background: "#fff",
    padding: "40px 50px",
    borderRadius: 24,
    textAlign: "center",
    boxShadow: "0 15px 40px rgba(0,0,0,.1)",
  },

  /* ================= MODAL ================= */
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },

  modal: {
    background: "#fff",
    borderRadius: 20,
    padding: 30,
    width: 420,
    textAlign: "center",
    boxShadow: "0 20px 60px rgba(0,0,0,.25)",
  },

  modalIcon: {
    fontSize: 48,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: 700,
    marginTop: 12,
    color: "#1f2937",
  },

  modalDesc: {
    marginTop: 10,
    color: "#64748b",
    lineHeight: 1.6,
  },

  modalActions: {
    display: "flex",
    justifyContent: "center",
    gap: 14,
    marginTop: 26,
  },

  cancelBtn: {
    padding: "10px 18px",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    background: "#fff",
    cursor: "pointer",
    fontWeight: 600,
  },

  confirmBtn: {
    padding: "10px 18px",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg,#ef4444,#dc2626)",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [sortKey, setSortKey] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const fetchFavorites = () => {
    api.get("/favorites").then((res) => {
      setFavorites(res.data);
    });
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const openConfirm = (movie) => {
    setSelectedMovie(movie);
    setConfirmOpen(true);
  };

  const closeConfirm = () => {
    setConfirmOpen(false);
    setSelectedMovie(null);
  };


  const handleDislike = async () => {
    if (!selectedMovie) return;
    await api.delete(`/favorites/${selectedMovie.movie_id}`);
    closeConfirm();
    let favs = JSON.parse(localStorage.getItem("favorite_movies")) || [];
    favs = favs.filter((id) => id !== selectedMovie.movie_id);
    console.log(selectedMovie.movie_id);
    localStorage.setItem("favorite_movies", JSON.stringify(favs));
    fetchFavorites();
  };

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedFavorites = useMemo(() => {
    if (!sortKey) return favorites;

    return [...favorites].sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      if (sortKey === "release_date") {
        valA = valA ? new Date(valA).getTime() : 0;
        valB = valB ? new Date(valB).getTime() : 0;
      }

      if (typeof valA === "string") valA = valA.toLowerCase();
      if (typeof valB === "string") valB = valB.toLowerCase();

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [favorites, sortKey, sortOrder]);

  const arrow = (key) =>
    sortKey === key ? (sortOrder === "asc" ? " ▲" : " ▼") : "";

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>❤️ Favorite Movies</h1>
      </div>

      {favorites.length === 0 ? (
        <div style={styles.emptyWrapper}>
          <div style={styles.emptyCard}>
            <h3>🎥 Belum ada movie favorit</h3>
            <p>Movie yang kamu tandai favorit akan muncul di sini.</p>
          </div>
        </div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th} onClick={() => handleSort("title")}>
                  Movie{arrow("title")}
                </th>
                <th style={styles.th} onClick={() => handleSort("release_date")}>
                  Release Date{arrow("release_date")}
                </th>
                <th style={styles.th} onClick={() => handleSort("popularity")}>
                  Popularity{arrow("popularity")}
                </th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {sortedFavorites.map((m) => (
                <tr key={m.movie_id}>
                  <td style={styles.td}>
                    <div style={styles.movieCell}>
                      <img
                        src={
                          m.poster
                            ? `https://image.tmdb.org/t/p/w200${m.poster}`
                            : ""
                        }
                        alt={m.title}
                        style={styles.poster}
                      />
                      <strong>{m.title}</strong>
                    </div>
                  </td>

                  <td style={styles.td}>{formatDate(m.release_date)}</td>

                  <td style={styles.td}>
                    <span style={styles.popularity}>
                      {m.popularity?.toFixed(1) ?? "-"}
                    </span>
                  </td>

                  <td style={styles.td}>
                  <button
                    style={styles.dislikeBtn}
                    onClick={() => openConfirm(m)}
                  >
                    💔 Dislike
                  </button>
                </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {confirmOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalIcon}>⚠️</div>
            <div style={styles.modalTitle}>Hapus dari Favorit?</div>
            <div style={styles.modalDesc}>
              Apakah kamu yakin ingin menghapus
              <strong> {selectedMovie?.title}</strong> dari daftar favorit?
            </div>

            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={closeConfirm}>
                Batal
              </button>
              <button style={styles.confirmBtn} onClick={handleDislike}>
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      
      )}
    </div>
  );
}
