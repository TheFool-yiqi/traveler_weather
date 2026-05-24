import { Star } from "lucide-react";
import { useCityStore } from "../store/cityStore";

export default function FavoriteButton() {
  const currentCity = useCityStore((state) => state.currentCity);
  const addFavorite = useCityStore((state) => state.addFavorite);
  const removeFavorite = useCityStore((state) => state.removeFavorite);
  const isFavorite = useCityStore((state) => state.isFavorite);

  if (!currentCity || currentCity.isCurrentLocation) {
    return null;
  }

  const favorited = isFavorite(currentCity.id);

  return (
    <button
      type="button"
      onClick={() =>
        favorited
          ? removeFavorite(currentCity.id)
          : addFavorite(currentCity)
      }
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
        favorited
          ? "border-amber-300/40 bg-amber-400/15 text-amber-100"
          : "border-white/15 bg-white/5 text-white/80 hover:border-white/30"
      }`}
    >
      <Star className={`h-4 w-4 ${favorited ? "fill-amber-200" : ""}`} />
      {favorited ? "已收藏锚点" : "收藏锚点"}
    </button>
  );
}
