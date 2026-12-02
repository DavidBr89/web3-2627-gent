// Stap 1 - Context aanmaken

import { createContext } from "react";
import type { TMEvent } from "../../events/types";

interface FavoritesContextType {
  favorites: TMEvent[];
  toggleFavorite: (event: TMEvent) => void;
}

export const FavoritesContext = createContext<FavoritesContextType | null>(
  null,
);
