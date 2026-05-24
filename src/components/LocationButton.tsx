import { LocateFixed, Loader2 } from "lucide-react";
import { useCurrentLocation } from "../hooks/useCurrentLocation";
import { useCityStore } from "../store/cityStore";

export default function LocationButton() {
  const setCurrentCity = useCityStore((state) => state.setCurrentCity);
  const { getCurrentLocation, loading, error } = useCurrentLocation();

  const handleClick = async () => {
    const city = await getCurrentLocation();
    if (city) {
      setCurrentCity(city);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => void handleClick()}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-2xl border border-cyan-300/20 bg-cyan-400/10 px-4 py-3 text-sm font-medium text-cyan-50 transition hover:border-cyan-200/40 hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <LocateFixed className="h-4 w-4" />
        )}
        定位当前锚点
      </button>
      {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}
    </div>
  );
}
