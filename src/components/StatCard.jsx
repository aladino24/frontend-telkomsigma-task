const styles = {
  card: {
    padding: 24,
    borderRadius: 18,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    gap: 20,
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
    border: "1px solid #f0f0f0",
  },

  iconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 30,
    background: "linear-gradient(135deg,#6366f1,#3b82f6)",
    color: "#fff",
  },

  title: {
    margin: 0,
    fontSize: 13,
    color: "#6b7280",
    fontWeight: 500,
    letterSpacing: 0.3,
  },

  value: {
    margin: 0,
    fontSize: 16,
    fontWeight: 700,
    color: "#111827", 
  },
};


export default function StatCard({ title, value, icon }) {
  return (
    <div style={styles.card}>
      <div style={styles.iconWrapper}>{icon}</div>

      <div>
        <p style={styles.title}>{title}</p>
        <h1 style={styles.value}>{value}</h1>
      </div>
    </div>
  );
}


