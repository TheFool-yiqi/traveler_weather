import type { CitySearchResult } from "../types/city";

type GeocodingResponse = {
  results?: Array<{
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
    admin1?: string;
    timezone?: string;
  }>;
};

export async function searchCity(name: string): Promise<CitySearchResult[]> {
  const query = name.trim();
  if (!query) {
    return [];
  }

  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", query);
  url.searchParams.set("count", "8");
  url.searchParams.set("language", "zh");
  url.searchParams.set("format", "json");

  let response: Response;
  try {
    response = await fetch(url.toString());
  } catch {
    throw new Error("城市搜索失败，请检查网络");
  }

  if (!response.ok) {
    throw new Error("城市搜索失败，请检查网络");
  }

  const data = (await response.json()) as GeocodingResponse;
  if (!data.results?.length) {
    return [];
  }

  return data.results.map((item) => ({
    id: item.id,
    name: item.name,
    latitude: item.latitude,
    longitude: item.longitude,
    country: item.country,
    admin1: item.admin1,
    timezone: item.timezone,
  }));
}
