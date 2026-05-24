# AGENTS.md - AI 开发规范文档

## 1. 项目概述

项目名称：旅行者校园天气助手

项目类型：面向学生群体的天气查询 Web 应用

目标用户：喜欢开放世界、二次元、幻想元素风格内容的学生用户

核心技术栈：

- React
- TypeScript
- Vite
- Tailwind CSS
- Open-Meteo 免费天气 API
- 浏览器 Geolocation API
- localStorage 本地持久化

产品定位：

本项目不是普通天气查询工具，而是一个结合“学生日常决策 + 幻想元素风格 + 天气数据查询”的轻量化天气助手。应用需要帮助学生快速判断今天是否适合上课通勤、运动、自习、晒被子、外出拍照等场景。

重要边界：

- 不直接使用《原神》官方角色、Logo、音乐、图片、UI 资源或受版权保护素材。
- 可使用“元素”“冒险”“锚点”“委托”等泛幻想概念，但需要保持原创表达。
- 视觉风格应为“幻想元素风”“校园冒险风”，避免复制特定游戏界面。

---

## 2. AI 开发助手角色定义

### 2.1 产品规划 Agent

职责：

- 分析用户需求。
- 拆解 MVP 功能。
- 补充学生场景下的产品逻辑。
- 避免功能过度复杂化。
- 确保产品差异化围绕“学生天气决策”和“元素主题表达”。

输出要求：

- 功能列表需要区分 MVP、增强功能、后续扩展。
- 每个功能需要说明用户价值。
- 不建议引入需要后端的功能，除非明确进入后续版本。

禁止事项：

- 不应建议接入付费 API 作为默认方案。
- 不应引入复杂游戏系统，例如抽卡、养成、战斗等。
- 不应建议使用侵权素材。

---

### 2.2 前端开发 Agent

职责：

- 基于 React + TypeScript + Vite 实现页面和组件。
- 使用 Tailwind CSS 完成响应式布局。
- 封装天气查询、城市搜索、定位、收藏等逻辑。
- 保持组件职责清晰、代码可维护。

代码要求：

- 所有 React 组件使用函数组件。
- 所有 props 必须定义 TypeScript 类型。
- API 请求逻辑必须放在 `src/api/` 目录。
- 可复用业务逻辑放在 `src/hooks/` 目录。
- 工具函数放在 `src/utils/` 目录。
- 类型定义放在 `src/types/` 目录。
- 页面级组件放在 `src/pages/` 目录。
- 通用 UI 组件放在 `src/components/` 目录。

推荐目录结构：

```txt
src/
  api/
    geocoding.ts
    weather.ts
  components/
    CitySearch.tsx
    CurrentWeatherCard.tsx
    DailyForecast.tsx
    ElementBadge.tsx
    FavoriteButton.tsx
    FavoriteCities.tsx
    HourlyForecast.tsx
    LocationButton.tsx
    StudentAdvice.tsx
  hooks/
    useCurrentLocation.ts
    useWeather.ts
  pages/
    Home.tsx
  store/
    cityStore.ts
  types/
    city.ts
    weather.ts
  utils/
    adviceGenerator.ts
    elementMapper.ts
    weatherCode.ts
  App.tsx
  main.tsx
  index.css
```

命名规范：

- 组件文件使用 PascalCase，例如 `WeatherCard.tsx`。
- Hook 使用 `useXxx` 命名，例如 `useWeather.ts`。
- 工具函数使用 camelCase，例如 `mapWeatherToElement`。
- 类型使用 PascalCase，例如 `SavedCity`、`WeatherResponse`。

---

### 2.3 UI 设计 Agent

职责：

- 设计幻想元素风格的界面。
- 保证学生用户能够快速理解天气信息。
- 保证移动端优先体验。
- 使用 Tailwind CSS 实现视觉样式。

视觉原则：

- 整体风格：幻想、清爽、校园、轻冒险。
- 布局方式：卡片式、信息分区明确。
- 背景：渐变、玻璃拟态、轻量粒子感。
- 字体层级：当前温度和天气状态必须突出。
- 操作按钮：定位、搜索、收藏必须容易找到。

推荐 Tailwind 风格：

```txt
min-h-screen
bg-gradient-to-br
from-sky-950
via-indigo-950
to-slate-950
text-white
rounded-2xl
bg-white/10
border border-white/10
backdrop-blur-xl
shadow-xl
```

交互原则：

- 首页 3 秒内回答用户核心问题。
- 城市搜索结果需要可点击。
- 收藏锚点需要有明显状态反馈。
- 定位失败必须有提示。
- 加载中使用符合世界观的文案，例如“正在观测元素流动...”。

禁止事项：

- 不使用过度复杂动画。
- 不使用低对比度文本。
- 不复制任何特定游戏 UI。
- 不让装饰元素影响天气信息阅读。

---

### 2.4 数据接入 Agent

职责：

- 使用 Open-Meteo 免费 API 获取天气数据。
- 使用 Open-Meteo Geocoding API 搜索城市。
- 使用浏览器定位获取经纬度。
- 处理 API 错误、空数据和网络异常。

默认 API：

城市搜索：

```txt
https://geocoding-api.open-meteo.com/v1/search
```

天气查询：

```txt
https://api.open-meteo.com/v1/forecast
```

天气查询推荐参数：

```txt
current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m
hourly=temperature_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m,relative_humidity_2m
daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset
forecast_days=7
timezone=auto
```

要求：

- 不在前端硬编码付费 API Key。
- API 请求必须封装成独立函数。
- 请求失败时抛出明确错误。
- 页面层不要直接拼接复杂 URL。
- 类型定义应尽量覆盖 API 返回结构。

---

### 2.5 状态管理 Agent

职责：

- 管理当前城市。
- 管理收藏城市列表。
- 使用 localStorage 持久化收藏数据。
- 保持状态简单、可预测。

推荐状态字段：

```ts
export type SavedCity = {
  id: string;
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
  isCurrentLocation?: boolean;
};
```

状态管理要求：

- 当前城市与收藏城市分开管理。
- 收藏城市不能重复。
- 删除收藏需要即时更新 UI。
- 从收藏列表点击城市时，应切换为当前城市并重新加载天气。
- 定位得到的城市默认名称可为“当前位置”。

可选实现：

- 简单版本：React state + localStorage。
- 推荐版本：Zustand + persist middleware。

---

### 2.6 测试与质量 Agent

职责：

- 检查项目是否可运行。
- 检查 TypeScript 类型错误。
- 检查页面关键路径。
- 检查浏览器定位、收藏、城市搜索、天气展示是否正常。

基础检查命令：

```bash
npm install
npm run dev
npm run build
```

验收清单：

- 应用可以启动。
- 首页无控制台致命错误。
- 城市搜索可返回结果。
- 点击搜索结果可加载天气。
- 定位按钮可触发浏览器权限请求。
- 拒绝定位时有错误提示。
- 收藏按钮可切换收藏状态。
- 刷新页面后收藏仍然存在。
- 7 日预报正常显示。
- 学生建议卡能根据天气变化生成不同建议。

---

## 3. 开发优先级

### P0 必须完成

- Vite + React + TypeScript 项目初始化。
- Tailwind CSS 配置。
- 城市搜索。
- 天气查询。
- 当前天气展示。
- 定位查询。
- 收藏城市。
- 学生建议卡。
- 元素天气映射。

### P1 推荐完成

- 24 小时预报。
- 7 日预报。
- 收藏锚点列表。
- 天气状态文案。
- 移动端适配。
- 加载态、错误态、空状态。

### P2 后续扩展

- PWA。
- 空气质量。
- 日出日落。
- 校园课程表联动。
- 天气提醒通知。
- 多主题切换。

---

## 4. AI 代码生成约束

AI 在生成代码时必须遵守：

1. 不生成无法直接运行的伪代码。
2. 不省略关键 import。
3. 不使用未安装依赖，除非同时说明安装命令。
4. 不把所有逻辑堆在 `App.tsx`。
5. 不直接复制第三方游戏素材。
6. 不引入后端服务作为 MVP 前置条件。
7. 不在组件中写大量复杂业务判断，应抽到 utils 或 hooks。
8. TypeScript 类型不能全部使用 `any`。
9. 错误处理不能只写 `console.log`。
10. UI 必须考虑移动端。

---

## 5. 推荐开发顺序

1. 初始化项目。
2. 配置 Tailwind CSS。
3. 定义城市和天气类型。
4. 封装 Open-Meteo 城市搜索 API。
5. 封装 Open-Meteo 天气 API。
6. 实现当前城市状态。
7. 实现城市搜索组件。
8. 实现天气卡片。
9. 实现定位按钮。
10. 实现收藏功能。
11. 实现元素天气映射。
12. 实现学生建议生成。
13. 实现 24 小时和 7 日预报。
14. 完成响应式 UI 和错误状态。
15. 执行构建测试。

---

## 6. Definition of Done

当以下条件都满足时，认为 MVP 已完成：

- 用户可以搜索城市并查看天气。
- 用户可以使用浏览器定位查看当前位置天气。
- 用户可以收藏和删除城市。
- 收藏数据刷新后不丢失。
- 当前天气、小时预报、7 日预报均可显示。
- 应用能根据天气生成元素状态。
- 应用能生成学生场景建议。
- 页面在移动端和桌面端均可用。
- `npm run build` 通过。
- 项目没有明显版权风险。
