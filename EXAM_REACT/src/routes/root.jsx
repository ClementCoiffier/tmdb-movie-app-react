import { createBrowserRouter } from "react-router-dom";

import App from "../App";
import ErrorPage from "../pages/404";
import Home from "../pages/home";
import Listing from "../pages/Listing";
import DetailFilm from "../pages/detailFilm";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/films", element: <Listing type="movie" /> },
      { path: "/series", element: <Listing type="tv" /> },
      { path: "/detail/:type/:idFilm", element: <DetailFilm /> },
    ],
  },
]);

export default router;
