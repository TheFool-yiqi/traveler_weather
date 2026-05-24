import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SavedCity } from "../types/city";
import { cityKey } from "../types/city";

type CityState = {
  currentCity: SavedCity | null;
  favorites: SavedCity[];
  setCurrentCity: (city: SavedCity) => void;
  addFavorite: (city: SavedCity) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

export const useCityStore = create<CityState>()(
  persist(
    (set, get) => ({
      currentCity: null,
      favorites: [],
      setCurrentCity: (city) => set({ currentCity: city }),
      addFavorite: (city) => {
        const normalized: SavedCity = {
          ...city,
          id: cityKey(city.latitude, city.longitude),
          isCurrentLocation: false,
        };
        if (get().favorites.some((item) => item.id === normalized.id)) {
          return;
        }
        set({ favorites: [...get().favorites, normalized] });
      },
      removeFavorite: (id) =>
        set({ favorites: get().favorites.filter((item) => item.id !== id) }),
      isFavorite: (id) => get().favorites.some((item) => item.id === id),
    }),
    {
      name: "traveler-weather-city-store",
      partialize: (state) => ({
        currentCity: state.currentCity,
        favorites: state.favorites,
      }),
    },
  ),
);
