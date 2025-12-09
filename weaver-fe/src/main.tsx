import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Root from "./Root";
import { routes } from "@config/routes";
import ProductPage from "@pages/ProductPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { path: "/", element: <ProductPage />, index: true },
      { path: routes.product.path, element: <ProductPage /> },
      { path: routes.product.path, element: <ProductPage /> },
      // { path: routes.work.path, element: <WorkPage /> },
      // { path: routes.projects.path, element: <ProjectPage /> },
    ],
  },
  { path: "*", element: <>invalid page</> },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>
);
