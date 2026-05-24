import { Loader2, RefreshCw } from "lucide-react";
import { useMemo } from "react";
import { useCityStore } from "../store/cityStore";
import { useWeather } from "../hooks/useWeather";
import { generateStudentAdvice } from "../utils/adviceGenerator";
import { mapWeatherToElement } from "../utils/elementMapper";
import CitySearch from "../components/CitySearch";
import LocationButton from "../components/LocationButton";
import FavoriteButton from "../components/FavoriteButton";
import CurrentWeatherCard from "../components/CurrentWeatherCard";
import StudentAdvice from "../components/StudentAdvice";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";
import FavoriteCities from "../components/FavoriteCities";

export default function Home() {
  const currentCity = useCityStore((state) => state.currentCity);
  const { weather, loading, error, refetch } = useWeather(currentCity);

  const element = useMemo(() => {
    if (!weather) return null;
    const hourIndex = weather.hourly.time.findIndex(
      (time) => time >= weather.current.time,
    );
    const precipIndex = hourIndex >= 0 ? hourIndex : 0;
    return mapWeatherToElement({
      weatherCode: weather.current.weather_code,
      temperature: weather.current.temperature_2m,
      apparentTemperature: weather.current.apparent_temperature,
      windSpeed: weather.current.wind_speed_10m,
      precipitationProbability:
        weather.hourly.precipitation_probability[precipIndex] ?? 0,
      uvIndex: weather.daily.uv_index_max[0],
      humidity: weather.current.relative_humidity_2m,
    });
  }, [weather]);

  const advice = useMemo(() => {
    if (!weather) return [];
    const hourIndex = weather.hourly.time.findIndex(
      (time) => time >= weather.current.time,
    );
    const precipIndex = hourIndex >= 0 ? hourIndex : 0;
    return generateStudentAdvice({
      weatherCode: weather.current.weather_code,
      temperature: weather.current.temperature_2m,
      apparentTemperature: weather.current.apparent_temperature,
      windSpeed: weather.current.wind_speed_10m,
      precipitationProbability:
        weather.hourly.precipitation_probability[precipIndex] ?? 0,
      uvIndex: weather.daily.uv_index_max[0],
      humidity: weather.current.relative_humidity_2m,
    });
  }, [weather]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
        <p className="text-sm text-white/70">
          用元素力判断今天怎么出门的校园天气助手
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto] md:items-start">
          <CitySearch />
          <LocationButton />
        </div>
      </section>

      {!currentCity && (
        <section className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-8 text-center backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">欢迎来到旅行者校园天气助手</h2>
          <p className="mt-3 text-sm text-white/70">
            请先搜索城市，或定位当前锚点，查看今日元素状态与出行建议。
          </p>
        </section>
      )}

      {currentCity && loading && (
        <section className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 p-8 text-white/80">
          <Loader2 className="h-5 w-5 animate-spin" />
          正在观测元素流动...
        </section>
      )}

      {currentCity && error && (
        <section className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-6 text-rose-100">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-rose-200/30 px-3 py-2 text-sm transition hover:bg-rose-400/10"
          >
            <RefreshCw className="h-4 w-4" />
            重试
          </button>
        </section>
      )}

      {currentCity && weather && element && !loading && !error && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-white/70">
              正在连接锚点：{currentCity.name}
            </p>
            <FavoriteButton />
          </div>
          <CurrentWeatherCard
            cityName={currentCity.name}
            weather={weather}
            element={element}
          />
          <StudentAdvice advice={advice} />
          <HourlyForecast weather={weather} />
          <DailyForecast weather={weather} />
        </>
      )}

      <FavoriteCities />
    </div>
  );
}
