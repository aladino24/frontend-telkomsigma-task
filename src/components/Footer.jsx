export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300">
      <div className="flex flex-col md:flex-row justify-between items-center px-8 py-4 text-sm">
        <p>© 2026 Aladino Zulmar • Public API TMDB</p>

        <div className="flex gap-4 mt-2 md:mt-0">
          <span className="hover:text-white cursor-pointer transition">
            Dashboard
          </span>
          <span className="hover:text-white cursor-pointer transition">
            Movies
          </span>
          <span className="hover:text-white cursor-pointer transition">
            Favorit
          </span>
          <span className="hover:text-white cursor-pointer transition">
            Genre
          </span>
        </div>
      </div>
    </footer>
  );
}
