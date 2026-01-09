import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Movies from "../pages/Movies";
import MovieDetail from "../pages/MovieDetail";
import Dashboard from "../pages/Dashboard";
import Favorites from "../pages/Favorites";
import Genres from "../pages/Genre";

export default createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "movies", element: <Movies /> },
      { path: "movies/:id", element: <MovieDetail /> },
      {path: "favorit", element: <Favorites />},
      {path: "genre", element: <Genres />},
    ],
  },
]);
