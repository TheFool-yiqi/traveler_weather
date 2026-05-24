import type { ElementInfo, WeatherSnapshot } from "../types/weather";
import {
  isFog,
  isRain,
  isSnow,
  isThunderstorm,
  isClear,
} from "./weatherCode";

const ELEMENTS: Record<
  ElementInfo["type"],
  Omit<ElementInfo, "type">
> = {
  electro: {
    name: "雷元素",
    title: "雷元素活跃",
    description: "雷暴天气，减少户外活动，注意防雷安全。",
    className: "text-violet-200",
    badgeClassName:
      "border-violet-400/40 bg-violet-500/20 text-violet-100 shadow-violet-500/20",
  },
  cryo: {
    name: "冰元素",
    title: "冰元素弥漫",
    description: "低温或降雪，注意保暖与路面防滑。",
    className: "text-cyan-200",
    badgeClassName:
      "border-cyan-400/40 bg-cyan-500/20 text-cyan-100 shadow-cyan-500/20",
  },
  geo: {
    name: "岩元素",
    title: "岩元素遮蔽",
    description: "能见度较低，出行请注意观察路况。",
    className: "text-amber-200",
    badgeClassName:
      "border-amber-400/40 bg-amber-500/20 text-amber-100 shadow-amber-500/20",
  },
  hydro: {
    name: "水元素",
    title: "水元素涌动",
    description: "降雨概率较高，建议携带雨具。",
    className: "text-sky-200",
    badgeClassName:
      "border-sky-400/40 bg-sky-500/20 text-sky-100 shadow-sky-500/20",
  },
  anemo: {
    name: "风元素",
    title: "风元素呼啸",
    description: "风力较强，骑车或步行请注意安全。",
    className: "text-emerald-200",
    badgeClassName:
      "border-emerald-400/40 bg-emerald-500/20 text-emerald-100 shadow-emerald-500/20",
  },
  pyro: {
    name: "火元素",
    title: "火元素炽热",
    description: "体感炎热，注意防晒与补水。",
    className: "text-orange-200",
    badgeClassName:
      "border-orange-400/40 bg-orange-500/20 text-orange-100 shadow-orange-500/20",
  },
  dendro: {
    name: "草元素",
    title: "草元素平和",
    description: "天气较舒适，适合自习、散步与轻运动。",
    className: "text-lime-200",
    badgeClassName:
      "border-lime-400/40 bg-lime-500/20 text-lime-100 shadow-lime-500/20",
  },
};

export function mapWeatherToElement(snapshot: WeatherSnapshot): ElementInfo {
  const {
    weatherCode,
    temperature,
    apparentTemperature,
    windSpeed,
    precipitationProbability,
  } = snapshot;

  let type: ElementInfo["type"] = "dendro";

  if (isThunderstorm(weatherCode)) {
    type = "electro";
  } else if (isSnow(weatherCode) || temperature < 0) {
    type = "cryo";
  } else if (isFog(weatherCode)) {
    type = "geo";
  } else if (isRain(weatherCode) || precipitationProbability >= 60) {
    type = "hydro";
  } else if (windSpeed >= 25) {
    type = "anemo";
  } else if (isClear(weatherCode) && apparentTemperature >= 32) {
    type = "pyro";
  }

  return { type, ...ELEMENTS[type] };
}
