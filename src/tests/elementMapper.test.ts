import { describe, expect, it } from "vitest";
import { mapWeatherToElement } from "../utils/elementMapper";

describe("elementMapper", () => {
  it("prioritizes thunder over rain", () => {
    const element = mapWeatherToElement({
      weatherCode: 95,
      temperature: 20,
      apparentTemperature: 22,
      windSpeed: 10,
      precipitationProbability: 80,
    });
    expect(element.type).toBe("electro");
  });

  it("maps hot clear weather to pyro", () => {
    const element = mapWeatherToElement({
      weatherCode: 0,
      temperature: 34,
      apparentTemperature: 33,
      windSpeed: 8,
      precipitationProbability: 10,
    });
    expect(element.type).toBe("pyro");
  });

  it("maps strong wind to anemo", () => {
    const element = mapWeatherToElement({
      weatherCode: 2,
      temperature: 18,
      apparentTemperature: 18,
      windSpeed: 30,
      precipitationProbability: 10,
    });
    expect(element.type).toBe("anemo");
  });
});
