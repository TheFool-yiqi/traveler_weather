import { useCallback, useEffect, useRef, useState } from "react";
import { getWeather } from "../api/weather";
import type { SavedCity } from "../types/city";
import type { WeatherResponse } from "../types/weather";

export function useWeather(city: SavedCity | null) {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  const fetchWeather = useCallback(async () => {
    if (!city) {
      setWeather(null);
      setError(null);
      return;
    }

    const id = ++requestId.current;
    setLoading(true);
    setError(null);

    try {
      const data = await getWeather(city.latitude, city.longitude);
      if (id === requestId.current) {
        setWeather(data);
      }
    } catch (err) {
      if (id === requestId.current) {
        setWeather(null);
        setError(
          err instanceof Error ? err.message : "天气数据获取失败，请稍后重试",
        );
      }
    } finally {
      if (id === requestId.current) {
        setLoading(false);
      }
    }
  }, [city]);

  useEffect(() => {
    void fetchWeather();
  }, [fetchWeather]);

  return { weather, loading, error, refetch: fetchWeather };
}
