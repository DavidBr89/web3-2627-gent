import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router";
import App from "../App";
import EventList from "../features/events/components/EventList";
import EventsDetailPage from "../features/pages/EventsDetailPage";

const queryClient = new QueryClient({});

const browserRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/events",
    element: <EventList />,
  },
  {
    path: "/events/:eventId",
    element: <EventsDetailPage />,
  },
]);

const Providers = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={browserRouter} />
    </QueryClientProvider>
  );
};

export default Providers;
