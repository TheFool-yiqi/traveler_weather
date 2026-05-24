import { describe, expect, it } from "vitest";
import { generateStudentAdvice } from "../utils/adviceGenerator";

describe("adviceGenerator", () => {
  it("returns at least three advice items", () => {
    const advice = generateStudentAdvice({
      weatherCode: 2,
      temperature: 20,
      apparentTemperature: 20,
      windSpeed: 8,
      precipitationProbability: 10,
      uvIndex: 2,
      humidity: 50,
    });
    expect(advice.length).toBeGreaterThanOrEqual(3);
  });

  it("includes umbrella advice for rainy weather", () => {
    const advice = generateStudentAdvice({
      weatherCode: 61,
      temperature: 18,
      apparentTemperature: 18,
      windSpeed: 10,
      precipitationProbability: 80,
      uvIndex: 2,
      humidity: 70,
    });
    expect(advice.some((item) => item.includes("带伞"))).toBe(true);
  });
});
