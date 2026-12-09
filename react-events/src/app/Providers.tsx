import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "../App";
import EventList from "../features/events/components/EventList";
import EventsDetailPage from "../features/pages/EventsDetailPage";
import FavoritesProvider from "../features/favorites/context/FavoritesProvider";
import FavoritesPage from "../features/favorites/pages/FavoritesPage";
import RootLayout from "./layouts/RootLayout";
import CreateEventsPage from "../features/pages/CreateEventsPage";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ProtectedRoute from "../shared/components/ProtectedRoute";

const queryClient = new QueryClient({});

const browserRouter = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/events",
        children: [
          {
            index: true,
            element: (
              <ProtectedRoute>
                <EventList />
              </ProtectedRoute>
            ),
          },
          {
            path: "create",
            element: (
              <ProtectedRoute>
                <CreateEventsPage />
              </ProtectedRoute>
            ),
          },
          {
            path: ":eventId",
            element: <EventsDetailPage />,
          },
        ],
      },
      {
        path: "/favorites",
        element: <FavoritesPage />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
]);

const Providers = () => {
  return (
    <FavoritesProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={browserRouter} />
      </QueryClientProvider>
    </FavoritesProvider>
  );
};

export default Providers;
