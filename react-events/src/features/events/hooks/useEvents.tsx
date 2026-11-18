import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../api/events";

export const useEvents = () => {
  return useQuery({
    queryKey: ["events"],
    queryFn: ({ signal }) => {
      return fetchEvents(signal);
    },
    refetchInterval: 10_000,
  });
};
