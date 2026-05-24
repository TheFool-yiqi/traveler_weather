import { motion } from "framer-motion";
import type { ElementInfo } from "../types/weather";
import type { WeatherResponse } from "../types/weather";
import { getWeatherDescription } from "../utils/weatherCode";
import ElementBadge from "./ElementBadge";

type CurrentWeatherCardProps = {
  cityName: string;
  weather: WeatherResponse;
  element: ElementInfo;
};

export default function CurrentWeatherCard({
  cityName,
  weather,
  element,
}: CurrentWeatherCardProps) {
  const { current } = weather;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid gap-4 lg:grid-cols-[1.4fr_1fr]"
    >
      <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
        <p className="text-sm text-white/70">当前锚点</p>
        <h2 className="mt-1 text-2xl font-semibold text-white">{cityName}</h2>
        <div className="mt-6 flex items-end gap-3">
          <p className="text-6xl font-bold tracking-tight text-white">
            {Math.round(current.temperature_2m)}°
          </p>
          <div className="pb-2 text-sm text-white/70">
            <p>{getWeatherDescription(current.weather_code)}</p>
            <p>体感 {Math.round(current.apparent_temperature)}°</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl bg-white/5 p-3">
            <p className="text-white/60">湿度</p>
            <p className="mt-1 font-medium text-white">
              {current.relative_humidity_2m}%
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-3">
            <p className="text-white/60">风速</p>
            <p className="mt-1 font-medium text-white">
              {Math.round(current.wind_speed_10m)} km/h
            </p>
          </div>
          <div className="rounded-xl bg-white/5 p-3">
            <p className="text-white/60">元素</p>
            <p className={`mt-1 font-medium ${element.className}`}>
              {element.name}
            </p>
          </div>
        </div>
      </div>
      <ElementBadge element={element} />
    </motion.section>
  );
}
