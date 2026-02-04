import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      isFavoritesMenuOpen: false,

      addFavorite: (id) => {
        const favorites = get().favorites;

        const updated = favorites.includes(id)
          ? favorites.filter((f) => f !== id)
          : [...favorites, id];

        set({ favorites: updated });
      },

      isFavorite: (id) => get().favorites.includes(id),
      openFavorite: () => set({ isFavoritesMenuOpen: true }),
      closeFavorite: () => set({ isFavoritesMenuOpen: false }),
      toggleFavorite: () =>
        set((state) => ({ isFavoritesMenuOpen: !state.isFavoritesMenuOpen })),
      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: "favorites-storage",
    },
  ),
);
