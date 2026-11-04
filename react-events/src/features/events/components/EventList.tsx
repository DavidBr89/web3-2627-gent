import React, { useEffect, useState } from "react";
import Axios from "axios";
import EventCard from "./EventCard";
import type { TMEvent, TMResponse } from "../types";

const EventList = () => {
  const [events, setEvents] = useState<TMEvent[]>([]);

  const fetchEvents = async () => {
    const response = await Axios.get<TMResponse>(
      `https://app.ticketmaster.com/discovery/v2/events?apikey=${import.meta.env.VITE_TMAPI_KEY}`,
    );
    setEvents(response.data._embedded.events);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div>
      {events.map((e) => (
        <EventCard key={e.id} event={e} />
      ))}
    </div>
  );
};

export default EventList;
