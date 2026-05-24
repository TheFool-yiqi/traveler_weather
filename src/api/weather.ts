import type { WeatherResponse } from "../types/weather";

export async function getWeather(
  latitude: number,
  longitude: number,
): Promise<WeatherResponse> {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("天气数据获取失败，请稍后重试");
  }

  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
  );
  url.searchParams.set(
    "hourly",
    "temperature_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m,relative_humidity_2m",
  );
  url.searchParams.set(
    "daily",
    "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset",
  );
  url.searchParams.set("forecast_days", "7");
  url.searchParams.set("timezone", "auto");

  let response: Response;
  try {
    response = await fetch(url.toString());
  } catch {
    throw new Error("天气数据获取失败，请稍后重试");
  }

  if (!response.ok) {
    throw new Error("天气数据获取失败，请稍后重试");
  }

  return (await response.json()) as WeatherResponse;
}
