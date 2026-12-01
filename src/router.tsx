import { createBrowserRouter, type RouteObject } from "react-router";
import { RootLayout } from "./components/layout/RootLayout";
import { HomePage } from "./pages/HomePage";
import { MoraProjectPage } from "./pages/MoraProjectPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "projects/mora", element: <MoraProjectPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
