import type { WeatherSnapshot } from "../types/weather";
import { isRain, isThunderstorm } from "./weatherCode";

export type AdviceInput = WeatherSnapshot;

export function generateStudentAdvice(input: AdviceInput): string[] {
  const advice: string[] = [];
  const {
    weatherCode,
    apparentTemperature,
    windSpeed,
    precipitationProbability,
    uvIndex = 0,
    humidity = 0,
  } = input;

  if (precipitationProbability >= 60 || isRain(weatherCode)) {
    advice.push("今日水元素活跃，出门上课建议带伞。");
  }

  if (isThunderstorm(weatherCode)) {
    advice.push("雷元素异常活跃，请减少户外停留并远离开阔区域。");
  }

  if (apparentTemperature >= 32) {
    advice.push("午间体感温度较高，建议减少长时间户外停留并补充水分。");
  } else if (apparentTemperature <= 0) {
    advice.push("气温较低，出门请添衣保暖，注意防寒。");
  }

  if (windSpeed >= 25) {
    advice.push("风元素较强，骑车去教学楼请注意安全。");
  }

  if (uvIndex >= 6) {
    advice.push("紫外线较强，户外活动建议做好防晒。");
  }

  if (humidity >= 80 && apparentTemperature >= 28) {
    advice.push("湿度较高，体感闷热，建议选择通风良好的自习地点。");
  }

  if (advice.length < 3) {
    if (
      precipitationProbability < 40 &&
      windSpeed < 20 &&
      apparentTemperature >= 10 &&
      apparentTemperature <= 28
    ) {
      advice.push("天气较稳定，适合晚间跑步或散步。");
    }
    advice.push("当前条件适合在图书馆或宿舍安静自习。");
    advice.push("记得查看 7 日预报，提前规划周末出行委托。");
  }

  return [...new Set(advice)].slice(0, 5);
}
