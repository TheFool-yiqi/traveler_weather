import { describe, expect, it } from "vitest";
import {
  getWeatherDescription,
  getWeatherIconKey,
  isRain,
  isThunderstorm,
} from "../utils/weatherCode";

describe("weatherCode", () => {
  it("maps clear weather", () => {
    expect(getWeatherDescription(0)).toBe("晴朗");
    expect(getWeatherIconKey(0)).toBe("clear");
  });

  it("maps rain and thunder", () => {
    expect(isRain(61)).toBe(true);
    expect(isThunderstorm(95)).toBe(true);
    expect(getWeatherDescription(95)).toBe("雷暴");
  });
});
