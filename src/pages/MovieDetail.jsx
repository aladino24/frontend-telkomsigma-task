import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    api.get(`/movies/${id}`)
      .then((res) => {
        if (isMounted) {
          setMovie(res.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="text-gray-500 text-lg">Loading movie...</span>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="text-center mt-20">
        <p className="text-gray-500">Movie not found</p>
        <Link to="/movies" className="text-blue-600 underline">
          Back to movies
        </Link>
      </div>
    );
  }

  const formattedDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "-";

  return (
    <div className="min-h-screen bg-gray-100">
      {/* BACKDROP */}
      <div
        className="h-105 bg-cover bg-center relative"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
            : "none",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 -mt-40 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-3 gap-8 p-8">
          {/* POSTER */}
          <div>
            {movie.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="rounded-xl shadow-md"
              />
            )}
          </div>

          {/* INFO */}
          <div className="md:col-span-2">
            <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>

            <p className="text-gray-500 mb-4">
              {formattedDate} • ⭐ {movie.vote_average} / 10
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              {movie.overview}
            </p>

            {/* META */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold">Language</span>
                <p className="text-gray-600 uppercase">
                  {movie.original_language}
                </p>
              </div>

              <div>
                <span className="font-semibold">Popularity</span>
                <p className="text-gray-600">{movie.popularity}</p>
              </div>

              <div>
                <span className="font-semibold">Vote Count</span>
                <p className="text-gray-600">{movie.vote_count}</p>
              </div>

              <div>
                <span className="font-semibold">Category</span>
                <p className="text-gray-600 capitalize">{movie.category}</p>
              </div>
            </div>

            {/* GENRES */}
            {movie.genres?.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold mb-2">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* ACTION */}
            <div className="mt-8">
              <Link
                to="/movies"
                className="inline-block px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
              >
                ← Back to Movies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
