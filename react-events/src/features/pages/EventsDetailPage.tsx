import React from "react";
import { useParams } from "react-router";

const EventsDetailPage = () => {
  const { eventId } = useParams();

  return (
    <div>
      <h1>Event met id: {eventId}</h1>
    </div>
  );
};

export default EventsDetailPage;
