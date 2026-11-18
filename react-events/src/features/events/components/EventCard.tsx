import React from "react";
import type { TMEvent } from "../types";
import { Link } from "react-router";

interface EventCardProps {
  event: TMEvent;
}

const EventCard = ({ event }: EventCardProps) => {
  return (
    <Link to={`/events/${event.id}`}>
      <h1>{event.name}</h1>
      <p>{event.description}</p>
    </Link>
  );
};

export default EventCard;
