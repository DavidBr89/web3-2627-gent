import type { TMEvent } from "../types";
import { Link } from "react-router";

interface EventCardProps {
  event: TMEvent;
}

const EventCard = ({ event }: EventCardProps) => {
  const firstImage = event.images[0];

  return (
    <Link
      className="border rounded-lg overflow-clip"
      to={`/events/${event.id}`}>
      <img className="w-full h-48 object-cover" src={firstImage.url} />
      <div className="m-4">
        <h1 className="font-bold text-2xl">{event.name}</h1>
        <p>{event.description}</p>
      </div>
    </Link>
  );
};

export default EventCard;
