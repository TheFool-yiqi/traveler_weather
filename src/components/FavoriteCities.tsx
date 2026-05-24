import { MapPin, Trash2 } from "lucide-react";
import { useCityStore } from "../store/cityStore";

export default function FavoriteCities() {
  const favorites = useCityStore((state) => state.favorites);
  const currentCity = useCityStore((state) => state.currentCity);
  const setCurrentCity = useCityStore((state) => state.setCurrentCity);
  const removeFavorite = useCityStore((state) => state.removeFavorite);

  return (
    <section className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
      <h2 className="text-lg font-semibold text-white">收藏锚点</h2>
      {favorites.length === 0 ? (
        <p className="mt-3 text-sm text-white/60">
          还没有收藏城市，搜索后可点击「收藏锚点」快速切换。
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {favorites.map((city) => {
            const active = currentCity?.id === city.id;
            return (
              <li
                key={city.id}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 ${
                  active
                    ? "border-sky-300/30 bg-sky-400/10"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setCurrentCity(city)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-sky-200" />
                  <span className="truncate text-sm text-white">{city.name}</span>
                </button>
                <button
                  type="button"
                  aria-label={`删除 ${city.name}`}
                  onClick={() => removeFavorite(city.id)}
                  className="rounded-lg p-2 text-white/60 transition hover:bg-white/10 hover:text-rose-200"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
