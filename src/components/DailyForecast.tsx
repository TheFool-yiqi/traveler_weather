import type { WeatherResponse } from "../types/weather";
import { getWeatherDescription } from "../utils/weatherCode";

type DailyForecastProps = {
  weather: WeatherResponse;
};

function formatDay(time: string): string {
  return new Date(time).toLocaleDateString("zh-CN", {
    weekday: "short",
    month: "numeric",
    day: "numeric",
  });
}

export default function DailyForecast({ weather }: DailyForecastProps) {
  const items = weather.daily.time.map((time, index) => ({
    time,
    code: weather.daily.weather_code[index],
    max: weather.daily.temperature_2m_max[index],
    min: weather.daily.temperature_2m_min[index],
    precipitation: weather.daily.precipitation_probability_max[index],
    uv: weather.daily.uv_index_max[index],
  }));

  return (
    <section className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
      <h2 className="text-lg font-semibold text-white">7 日预报</h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item.time}
            className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
          >
            <span className="text-white/80">{formatDay(item.time)}</span>
            <span className="truncate text-white/70">
              {getWeatherDescription(item.code)}
            </span>
            <span className="text-right text-white">
              {Math.round(item.min)}° / {Math.round(item.max)}°
            </span>
            <span className="col-span-3 text-xs text-white/50">
              降雨 {item.precipitation}% · UV {Math.round(item.uv)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
