import { useCallback, useState } from "react";
import type { SavedCity } from "../types/city";
import { cityKey } from "../types/city";

type LocationErrorCode =
  | "unsupported"
  | "denied"
  | "timeout"
  | "unknown";

function mapGeolocationError(code: number): LocationErrorCode {
  if (code === 1) return "denied";
  if (code === 2) return "unknown";
  if (code === 3) return "timeout";
  return "unknown";
}

function getErrorMessage(code: LocationErrorCode): string {
  switch (code) {
    case "unsupported":
      return "当前浏览器不支持定位功能";
    case "denied":
      return "定位失败，请检查浏览器权限";
    case "timeout":
      return "定位超时，请稍后重试";
    default:
      return "定位失败，请稍后重试";
  }
}

export function useCurrentLocation() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentLocation = useCallback(async (): Promise<SavedCity | null> => {
    if (!navigator.geolocation) {
      const message = getErrorMessage("unsupported");
      setError(message);
      return null;
    }

    setLoading(true);
    setError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const city: SavedCity = {
            id: cityKey(latitude, longitude),
            name: "当前位置",
            latitude,
            longitude,
            isCurrentLocation: true,
          };
          setLoading(false);
          resolve(city);
        },
        (geoError) => {
          const message = getErrorMessage(mapGeolocationError(geoError.code));
          setError(message);
          setLoading(false);
          resolve(null);
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
      );
    });
  }, []);

  return { getCurrentLocation, loading, error };
}
