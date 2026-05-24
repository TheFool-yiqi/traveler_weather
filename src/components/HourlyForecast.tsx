import type { WeatherResponse } from "../types/weather";
import { getWeatherDescription } from "../utils/weatherCode";

type HourlyForecastProps = {
  weather: WeatherResponse;
};

function formatHour(time: string): string {
  return new Date(time).toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HourlyForecast({ weather }: HourlyForecastProps) {
  const now = Date.now();
  const items = weather.hourly.time
    .map((time, index) => ({
      time,
      temperature: weather.hourly.temperature_2m[index],
      precipitation: weather.hourly.precipitation_probability[index],
      code: weather.hourly.weather_code[index],
    }))
    .filter((item) => new Date(item.time).getTime() >= now - 60 * 60 * 1000)
    .slice(0, 24);

  return (
    <section className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
      <h2 className="text-lg font-semibold text-white">24 小时预报</h2>
      <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
        {items.map((item) => (
          <div
            key={item.time}
            className={`min-w-[88px] rounded-xl border px-3 py-3 text-center ${
              item.precipitation >= 60
                ? "border-sky-300/30 bg-sky-400/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            <p className="text-xs text-white/60">{formatHour(item.time)}</p>
            <p className="mt-2 text-lg font-semibold text-white">
              {Math.round(item.temperature)}°
            </p>
            <p className="mt-1 text-[11px] text-white/70">
              {getWeatherDescription(item.code)}
            </p>
            <p className="mt-1 text-xs text-sky-200">{item.precipitation}%</p>
          </div>
        ))}
      </div>
    </section>
  );
}
