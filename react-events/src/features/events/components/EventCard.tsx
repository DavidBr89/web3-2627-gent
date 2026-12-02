import { useFavorites } from "../../favorites/hooks/useFavorites";
import type { TMEvent } from "../types";
import { Link, useNavigate } from "react-router";

interface EventCardProps {
  event: TMEvent;
}

const EventCard = ({ event }: EventCardProps) => {
  const firstImage = event.images[0];

  const { toggleFavorite } = useFavorites();

  const navigate = useNavigate();

  return (
    <div
      className="border rounded-lg overflow-clip"
      onClick={() => {
        navigate(`/events/${event.id}`);
      }}>
      {/* <Link
      className="border rounded-lg overflow-clip"
      to={`/events/${event.id}`}> */}
      <img className="w-full h-48 object-cover" src={firstImage.url} />
      <div className="m-4">
        <h1 className="font-bold text-2xl">{event.name}</h1>
        <p>{event.description}</p>
        <button
          className="px-4 py-2 bg-teal-400 text-white rounded-lg"
          onClick={(e) => {
            toggleFavorite(event);
            e.stopPropagation();
          }}>
          Voeg toe aan favorieten
        </button>
      </div>
      {/* </Link> */}
    </div>
  );
};

export default EventCard;
