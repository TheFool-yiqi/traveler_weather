import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { searchCity } from "../api/geocoding";
import { normalizeSearchResult } from "../types/city";
import type { CitySearchResult } from "../types/city";
import { useCityStore } from "../store/cityStore";

export default function CitySearch() {
  const setCurrentCity = useCityStore((state) => state.setCurrentCity);
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<CitySearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = keyword.trim();
    if (!trimmed) {
      setResults([]);
      setError(null);
      return;
    }

    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await searchCity(trimmed);
        setResults(data);
      } catch (err) {
        setResults([]);
        setError(
          err instanceof Error ? err.message : "城市搜索失败，请检查网络",
        );
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [keyword]);

  return (
    <div className="relative">
      <label className="block">
        <span className="sr-only">搜索城市</span>
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl">
          <Search className="h-4 w-4 shrink-0 text-sky-200/80" />
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="搜索学校城市或家乡锚点"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
          />
        </div>
      </label>

      {loading && (
        <p className="mt-2 text-sm text-white/60">正在搜索锚点...</p>
      )}
      {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}
      {!loading && !error && keyword.trim() && results.length === 0 && (
        <p className="mt-2 text-sm text-white/60">没有找到相关城市</p>
      )}

      {results.length > 0 && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur-xl">
          {results.map((result) => (
            <li key={result.id}>
              <button
                type="button"
                onClick={() => {
                  setCurrentCity(normalizeSearchResult(result));
                  setKeyword("");
                  setResults([]);
                }}
                className="flex w-full flex-col items-start px-4 py-3 text-left transition hover:bg-white/10"
              >
                <span className="font-medium text-white">{result.name}</span>
                <span className="text-xs text-white/60">
                  {[result.admin1, result.country].filter(Boolean).join(" · ")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
