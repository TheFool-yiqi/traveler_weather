export type WeatherIconKey =
  | "clear"
  | "partly-cloudy"
  | "cloudy"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "thunder";

export function getWeatherDescription(code: number): string {
  if (code === 0) return "晴朗";
  if (code <= 3) return "多云";
  if (code <= 48) return "雾或霾";
  if (code <= 57) return "毛毛雨";
  if (code <= 67) return "降雨";
  if (code <= 77) return "降雪";
  if (code <= 82) return "阵雨";
  if (code <= 86) return "阵雪";
  if (code <= 99) return "雷暴";
  return "未知天气";
}

export function getWeatherIconKey(code: number): WeatherIconKey {
  if (code === 0) return "clear";
  if (code <= 3) return code === 1 || code === 2 ? "partly-cloudy" : "cloudy";
  if (code <= 48) return "fog";
  if (code <= 57) return "drizzle";
  if (code <= 67) return "rain";
  if (code <= 77) return "snow";
  if (code <= 86) return code <= 82 ? "rain" : "snow";
  return "thunder";
}

export function isThunderstorm(code: number): boolean {
  return code >= 95 && code <= 99;
}

export function isSnow(code: number): boolean {
  return (code >= 71 && code <= 77) || (code >= 85 && code <= 86);
}

export function isFog(code: number): boolean {
  return code >= 45 && code <= 48;
}

export function isRain(code: number): boolean {
  return (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
}

export function isClear(code: number): boolean {
  return code === 0;
}
