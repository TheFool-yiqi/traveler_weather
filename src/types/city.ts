export type SavedCity = {
  id: string;
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
  isCurrentLocation?: boolean;
};

export type CitySearchResult = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  timezone?: string;
};

export function cityKey(latitude: number, longitude: number): string {
  return `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
}

export function normalizeSearchResult(result: CitySearchResult): SavedCity {
  const label = result.admin1
    ? `${result.name}, ${result.admin1}`
    : result.name;

  return {
    id: cityKey(result.latitude, result.longitude),
    name: label,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
  };
}
