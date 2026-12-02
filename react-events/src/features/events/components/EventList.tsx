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
    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 m-4">
      {/* <p>{new Date(dataUpdatedAt).toLocaleTimeString()}</p> */}
      {data?._embedded.events.map((e) => (
        <EventCard key={e.id} event={e} />
      ))}
    </div>
  );
};

export default EventList;
