import { useEffect, useState, useMemo } from "react";
import api from "../api/api";
import StatCard from "../components/StatCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const COLORS = ["#6366f1", "#10b981", "#f97316", "#ef4444", "#8b5cf6", "#14b8a6"];

const styles = {
  container: {
    padding: 40,
    background: "linear-gradient(180deg,#f8fafc,#eef2ff)",
    minHeight: "100vh"
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    color: "#4f46e5"
  },
  filterRow: {
    display: "flex",
    gap: 16,
    marginTop: 20,
    flexWrap: "wrap",
    alignItems: "end"
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6
  },
  input: {
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ddd"
  },
  resetBtn: {
    padding: "10px 18px",
    borderRadius: 10,
    background: "#6366f1",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: 20,
    marginTop: 30
  },
  chartGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(420px,1fr))",
    gap: 30,
    marginTop: 50
  },
  chartCard: {
    background: "#fff",
    borderRadius: 20,
    padding: 24,
    boxShadow: "0 10px 30px rgba(0,0,0,.08)"
  },
  legend: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 20
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 14,
    color: "#374151"
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: "50%"
  }
};

export default function Dashboard() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
   const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");


  useEffect(() => {
    Promise.all([
      api.get("/movies/popular"),
      api.get("/genres")
    ]).then(([movieRes, genreRes]) => {
      setMovies(movieRes.data.data ?? movieRes.data);
      setGenres(genreRes.data);
    });
  }, []);

  /* =====================
    FILTER BY DATE
  ====================== */
  const filteredMovies = useMemo(() => {
    return movies.filter(m => {
      if (!m.release_date) return false;

      const release = new Date(m.release_date);
      const from = fromDate ? new Date(fromDate) : null;
      const to = toDate ? new Date(toDate) : null;

      if (from && release < from) return false;
      if (to && release > to) return false;

      return true;
    });
  }, [movies, fromDate, toDate]);

  /* =====================
    STATISTIK
  ====================== */
  const stats = useMemo(() => {
    if (!filteredMovies.length) {
      return {
        total: 0,
        latest: "-",
        topPopularity: "-",
        topVote: "-"
      };
    }

    const latest = [...filteredMovies].sort(
      (a, b) => new Date(b.release_date) - new Date(a.release_date)
    )[0];

    const topPopularity = [...filteredMovies].sort(
      (a, b) => b.popularity - a.popularity
    )[0];

    const topVote = [...filteredMovies].sort(
      (a, b) => b.vote_count - a.vote_count
    )[0];

    return {
      total: filteredMovies.length,
      latest: latest?.title ?? "-",
      topPopularity: topPopularity?.title ?? "-",
      topVote: topVote?.title ?? "-"
    };
  }, [filteredMovies]);

  /* =====================
    TOP POPULARITY CHART
  ====================== */
  const topPopularityChart = [...filteredMovies]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 5);

  /* =====================
    GENRE DISTRIBUTION
  ====================== */
  const genreData = useMemo(() => {
    const genreMap = {};
    genres.forEach(g => (genreMap[g.id] = g.name));

    const count = {};
    filteredMovies.forEach(m => {
      m.genre_ids?.forEach(id => {
        const name = genreMap[id];
        if (!name) return;
        count[name] = (count[name] || 0) + 1;
      });
    });

    return Object.entries(count).map(([name, value]) => ({
      name,
      value
    }));
  }, [filteredMovies, genres]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 Dashboard</h1>

      {/* FILTER PERIODE */}
      <div style={styles.filterRow}>
        <div style={styles.inputGroup}>
          <label>Dari Tanggal</label>
          <input
            type="date"
            value={fromDate}
            onChange={e => setFromDate(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <label>Sampai Tanggal</label>
          <input
            type="date"
            value={toDate}
            onChange={e => setToDate(e.target.value)}
            style={styles.input}
          />
        </div>

        <button
          onClick={() => {
            setFromDate("");
            setToDate("");
          }}
          style={styles.resetBtn}
        >
          Reset Filter
        </button>
      </div>

      {/* STAT CARDS */}
      <div style={styles.grid}>
        <StatCard title="Total Movies" value={stats.total} icon="🎬" />
        <StatCard title="Movie Terbaru" value={stats.latest} icon="🆕" />
        <StatCard title="Popularity Tertinggi" value={stats.topPopularity} icon="🔥" />
        <StatCard title="Vote Terbanyak" value={stats.topVote} icon="⭐" />
      </div>

      {/* CHARTS */}
      <div style={styles.chartGrid}>
        {/* BAR CHART */}
        <div style={styles.chartCard}>
          <h3>🔥 Top 5 Popularity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topPopularityChart}>
              <XAxis dataKey="title" hide />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="popularity"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div style={styles.chartCard}>
          <h3>🏷️ Distribusi Genre</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={genreData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
              >
                {genreData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* LEGEND */}
          <div style={styles.legend}>
            {genreData.map((g, i) => (
              <div key={g.name} style={styles.legendItem}>
                <span
                  style={{
                    ...styles.legendColor,
                    background: COLORS[i % COLORS.length]
                  }}
                />
                {g.name} ({g.value})
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

