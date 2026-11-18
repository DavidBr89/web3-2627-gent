import { useEvents } from "../hooks/useEvents";
import EventCard from "./EventCard";

const EventList = () => {
  const { data, isLoading, isError, dataUpdatedAt } = useEvents();

  if (isLoading) {
    return <p>Laden...</p>;
  }

  if (isError) {
    return <p>Er is iets fout gegaan!</p>;
  }

  return (
    <div>
      <p>{new Date(dataUpdatedAt).toLocaleTimeString()}</p>
      {data?._embedded.events.map((e) => (
        <EventCard key={e.id} event={e} />
      ))}
    </div>
  );
};

export default EventList;
