import axios from "axios";

export default axios.create({
  // Ganti dengan URL Backend
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
  },
});
