import { useEffect, useState } from "react";
import api from "../api/api";
import MovieCard from "../components/MovieCard";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [date, setDate] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(null);


  const styles = {
  container: {
    padding: 40,
    background: "linear-gradient(180deg,#F5F6FA,#E0E3FF)",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 700,
  },

  syncBtn: {
    padding: "12px 20px",
    borderRadius: 14,
    border: "none",
    background: "linear-gradient(135deg,#4f46e5,#6366f1)",
    color: "#fff",
    fontWeight: 600,
    fontSize: 14,
    boxShadow: "0 8px 20px rgba(79,70,229,.35)",
    transition: "all .25s ease",
  },

  filter: {
    padding: 12,
    borderRadius: 12,
    border: "1px solid #ccc",
    margin: "10px 0 30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))",
    gap: 24,
  },

  emptyWrapper: {
  marginTop: 80,
  display: "flex",
  justifyContent: "center",
},

  emptyCard: {
    maxWidth: 420,
    padding: "40px 32px",
    borderRadius: 24,
    background: "rgba(255,255,255,.9)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 20px 40px rgba(0,0,0,.12)",
    textAlign: "center",
  },

  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 10,
    color: "#111827",
  },

  emptyDesc: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 24,
    lineHeight: 1.6,
  },

  dateFilterWrapper: {
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "8px 18px",
  borderRadius: 18,
  background: "rgba(255,255,255,.85)",
  backdropFilter: "blur(12px)",
  boxShadow: "0 10px 25px rgba(0,0,0,.12)",
  maxWidth: 320,
},

  dateIcon: {
    fontSize: 22,
  },

  dateInput: {
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: 14,
    fontWeight: 600,
    color: "#111827",
    cursor: "pointer",
    width: "100%",
  },

  dateLabel: {
    fontSize: 15,
    color: "#6b7280",
    fontWeight: 600,
    marginBottom: 6,
  },

  filterRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: 16,
    marginBottom: 30,
  },

  filterBtn: {
    padding: "12px 22px",
    borderRadius: 16,
    border: "none",
    background: "linear-gradient(135deg,#10b981,#22c55e)",
    color: "#fff",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(16,185,129,.35)",
    transition: "all .25s ease",
  },

  filterBtnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },

};

const formatDateTime = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};



  const fetchMovies = () => {
    api
      .get("/movies", {
        params: {
          page,
          ...(date ? { date } : {}),
        },
      })
      .then((res) => {
        setMovies(res.data.data);
        setLastPage(res.data.last_page);
      });
  };

  const getUpdateLastSync = () => {
    api.get("/movies/last-sync").then((res) => {
      setLastSync(res.data.last_sync);
    });
  };


  useEffect(() => {
    fetchMovies();
    getUpdateLastSync();
  }, [page, date]);


  const handleSync = async () => {
    try {
      setSyncing(true);
      await api.post("/movies/sync");
      fetchMovies();
      getUpdateLastSync(); 
    } catch (err) {
      alert("Gagal melakukan sinkronisasi");
    } finally {
      setSyncing(false);
    }
  };


  

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>🎬 Movie Management</h1>

        <div style={{ textAlign: "right" }}>
          <button
            onClick={handleSync}
            disabled={syncing}
            style={{
              ...styles.syncBtn,
              opacity: syncing ? 0.6 : 1,
              cursor: syncing ? "not-allowed" : "pointer",
            }}
          >
            {syncing ? "🔄 Syncing..." : "🔁 Sync Movies"}
          </button>

          {/* LAST SYNC INFO */}
          <div
            style={{
              marginTop: 6,
              fontSize: 12,
              color: "#555",
            }}
          >
            ⏱️ Terakhir sinkron:{" "}
            <strong>
              {lastSync ? formatDateTime(lastSync) : "Belum pernah"}
            </strong>
          </div>
        </div>
      </div>


      {/* FILTER */}
    <div style={styles.filterRow}>
      <div>
        <div style={styles.dateLabel}>Filter by Release Date</div>

        <div style={styles.dateFilterWrapper}>
          <span style={styles.dateIcon}>📅</span>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={styles.dateInput}
          />
        </div>
      </div>

      {/* Tombol Filter */}
      <button
        onClick={fetchMovies}
        disabled={!date}
        style={{
          ...styles.filterBtn,
          ...(date ? {} : styles.filterBtnDisabled),
        }}
      >
        🔍 Filter
      </button>

    </div>



      {/* Jika data kosong */}
      {movies.length === 0 && !syncing && (
      <div style={styles.emptyWrapper}>
        <div style={styles.emptyCard}>
          <div style={styles.emptyIcon}>🎥</div>
          <div style={styles.emptyTitle}>Movie belum tersedia</div>
          <div style={styles.emptyDesc}>
            Data movie belum tersinkronisasi.<br />
            Klik tombol <strong>Sync Movies</strong> untuk mengambil data terbaru.
          </div>

          <button
            onClick={handleSync}
            style={styles.syncBtn}
          >
            🔁 Sync Movies Sekarang
          </button>
        </div>
      </div>
    )}


      {/* GRID */}
      <div style={styles.grid}>
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>


      {/* PAGINATION */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          style={{
            ...styles.syncBtn,
            marginRight: 10,
            opacity: page === 1 ? 0.5 : 1,
            cursor: page === 1 ? "not-allowed" : "pointer",
            background: "linear-gradient(135deg,#10b981,#3b82f6)",
          }}
        >
          ← Previous
        </button>

        <span
          style={{
            alignSelf: "center",
            fontWeight: 600,
            color: "#444",
          }}
        >
          Page {page} of {lastPage}
        </span>

        <button
          disabled={page === lastPage}
          onClick={() => setPage((p) => Math.min(p + 1, lastPage))}
          style={{
            ...styles.syncBtn,
            marginLeft: 10,
            opacity: page === lastPage ? 0.5 : 1,
            cursor: page === lastPage ? "not-allowed" : "pointer",
            background: "linear-gradient(135deg,#f97316,#ef4444)",
          }}
        >
          Next →
        </button>
      </div>

    </div>
  );
}
