export type WeatherResponse = {
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    precipitation_probability: number[];
    weather_code: number[];
    wind_speed_10m: number[];
    relative_humidity_2m: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    uv_index_max: number[];
    sunrise: string[];
    sunset: string[];
  };
};

export type ElementType =
  | "pyro"
  | "hydro"
  | "anemo"
  | "electro"
  | "cryo"
  | "geo"
  | "dendro";

export type ElementInfo = {
  type: ElementType;
  name: string;
  title: string;
  description: string;
  className: string;
  badgeClassName: string;
};

export type WeatherSnapshot = {
  weatherCode: number;
  temperature: number;
  apparentTemperature: number;
  windSpeed: number;
  precipitationProbability: number;
  uvIndex?: number;
  humidity?: number;
};
