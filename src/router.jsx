import { createBrowserRouter } from "react-router-dom";
import Layout, { dataLoader } from "./components/Layout";
import Home from "./pages/Home";

export const router = createBrowserRouter([
  {
    id: "root",
    path: "/",
    element: <Layout />,
    loader: dataLoader,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
]);
