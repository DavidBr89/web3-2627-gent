import { useState, type PropsWithChildren } from "react";
import { FavoritesContext } from "./FavoritesContext";
import type { TMEvent } from "../../events/types";

const FavoritesProvider = (props: PropsWithChildren) => {
  const [favorites, setFavorites] = useState<TMEvent[]>([]);

  const toggleFavorite = (event: TMEvent) => {
    // TODO: Logica als event al in favorieten zit eruithalen ...
    setFavorites([...favorites, event]);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {props.children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesProvider;
