# 技术架构文档 - 旅行者校园天气助手

## 1. 架构目标

本项目采用纯前端架构，使用免费公开天气 API 实现天气查询能力，使用浏览器定位 API 获取当前位置，使用 localStorage 保存收藏城市。

架构目标：

- 低成本：无需后端服务即可完成 MVP。
- 易部署：可部署到 Vercel、Netlify、GitHub Pages 等静态托管平台。
- 易维护：组件、API、状态、工具函数职责清晰。
- 类型安全：使用 TypeScript 定义核心数据结构。
- 移动端友好：页面布局以移动端优先。

---

## 2. 技术选型

| 类型 | 技术 | 用途 |
|---|---|---|
| 构建工具 | Vite | 前端项目构建与开发服务器 |
| UI 框架 | React | 页面和组件开发 |
| 语言 | TypeScript | 类型约束和可维护性 |
| 样式 | Tailwind CSS | 快速实现响应式 UI |
| 天气 API | Open-Meteo | 免费天气数据来源 |
| 城市搜索 API | Open-Meteo Geocoding | 城市名称转经纬度 |
| 定位 | Browser Geolocation API | 获取当前位置经纬度 |
| 本地存储 | localStorage | 保存收藏城市 |
| 状态管理 | React State 或 Zustand | 管理当前城市和收藏城市 |

推荐增强依赖：

| 依赖 | 用途 | 是否必须 |
|---|---|---|
| zustand | 状态管理和持久化 | 推荐 |
| lucide-react | 图标 | 推荐 |
| framer-motion | 轻量动效 | 可选 |
| recharts | 图表展示 | 可选 |

MVP 可只使用 React、TypeScript、Tailwind CSS 和浏览器原生 API 完成。

---

## 3. 整体架构

```txt
用户浏览器
  ↓
React UI 层
  ↓
业务 Hooks 层
  ↓
API Client 层
  ↓
Open-Meteo API / Browser Geolocation API

本地状态层
  ↓
localStorage
```

系统由以下部分组成：

1. UI 展示层：负责页面、组件、布局和交互。
2. 状态管理层：负责当前城市、收藏城市、加载状态等。
3. 业务逻辑层：负责定位、天气请求、建议生成、元素映射。
4. API 访问层：负责封装 Open-Meteo 请求。
5. 本地持久化层：负责收藏城市存储。

---

## 4. 目录结构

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

### 目录职责

| 目录 | 职责 |
|---|---|
| `api/` | 封装外部 API 请求 |
| `components/` | 可复用 UI 组件 |
| `hooks/` | 可复用业务逻辑 |
| `pages/` | 页面级组件 |
| `store/` | 全局状态管理 |
| `types/` | TypeScript 类型定义 |
| `utils/` | 纯函数工具逻辑 |

---

## 5. 模块设计

## 5.1 城市搜索模块

文件：`src/api/geocoding.ts`

职责：

- 接收城市关键词。
- 调用 Open-Meteo Geocoding API。
- 返回候选城市列表。

输入：

```ts
name: string
```

输出：

```ts
CitySearchResult[]
```

核心流程：

```txt
用户输入城市名
  ↓
CitySearch 组件触发搜索
  ↓
searchCity 调用 geocoding API
  ↓
返回候选城市列表
  ↓
用户点击城市
  ↓
设置为 currentCity
  ↓
触发天气查询
```

---

## 5.2 天气查询模块

文件：`src/api/weather.ts`

职责：

- 接收经纬度。
- 调用 Open-Meteo Forecast API。
- 返回当前、小时、每日天气数据。

输入：

```ts
latitude: number
longitude: number
```

输出：

```ts
WeatherResponse
```

推荐请求参数：

```txt
current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m
hourly=temperature_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m,relative_humidity_2m
daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset
forecast_days=7
timezone=auto
```

---

## 5.3 定位模块

文件：`src/hooks/useCurrentLocation.ts`

职责：

- 调用 `navigator.geolocation.getCurrentPosition`。
- 获取用户当前位置经纬度。
- 处理浏览器不支持、拒绝权限、定位超时等异常。

核心流程：

```txt
用户点击定位按钮
  ↓
检查 navigator.geolocation
  ↓
请求定位权限
  ↓
获取经纬度
  ↓
创建 SavedCity 对象
  ↓
设置 currentCity
  ↓
触发天气查询
```

注意事项：

- 定位功能需要 HTTPS 或 localhost。
- 不需要将定位数据上传到自建服务器。
- MVP 阶段不强制反向解析城市名。

---

## 5.4 收藏城市模块

文件：`src/store/cityStore.ts`

职责：

- 管理当前城市。
- 管理收藏城市。
- 持久化收藏数据。

核心类型：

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

核心状态：

```ts
currentCity: SavedCity | null;
favorites: SavedCity[];
```

核心方法：

```ts
setCurrentCity(city: SavedCity): void;
addFavorite(city: SavedCity): void;
removeFavorite(id: string): void;
isFavorite(id: string): boolean;
```

持久化策略：

- 使用 localStorage。
- key 建议为 `traveler-weather-city-store`。
- MVP 不做云同步。

---

## 5.5 元素映射模块

文件：`src/utils/elementMapper.ts`

职责：

- 根据天气 code、风速、温度等数据映射元素状态。
- 为 UI 提供元素名称、说明和样式 token。

元素类型：

```ts
export type ElementType =
  | "pyro"
  | "hydro"
  | "anemo"
  | "electro"
  | "cryo"
  | "geo"
  | "dendro";
```

映射规则示例：

```txt
雷暴 → electro
降雨 → hydro
降雪 → cryo
雾霾 → geo
大风 → anemo
晴天高温 → pyro
普通多云舒适 → dendro
```

输出结构建议：

```ts
export type ElementInfo = {
  type: ElementType;
  name: string;
  title: string;
  description: string;
  className: string;
};
```

---

## 5.6 学生建议模块

文件：`src/utils/adviceGenerator.ts`

职责：

- 根据天气数据生成学生场景建议。
- 输出适合直接展示在 UI 中的中文文案。

输入字段：

```ts
precipitationProbability: number;
apparentTemperature: number;
windSpeed: number;
uvIndex?: number;
humidity?: number;
```

输出：

```ts
string[]
```

建议生成规则：

| 条件 | 建议 |
|---|---|
| 降雨概率 >= 60 | 建议带伞 |
| 体感温度 >= 32 | 建议防暑补水 |
| 风速 >= 25 | 骑车注意安全 |
| UV >= 6 | 建议防晒 |
| 天气稳定 | 适合自习、散步、轻运动 |

---

## 6. 数据流设计

### 6.1 搜索城市数据流

```txt
CitySearch 输入关键词
  ↓
searchCity(keyword)
  ↓
Open-Meteo Geocoding API
  ↓
返回城市结果
  ↓
normalizeCity(result)
  ↓
setCurrentCity(city)
  ↓
useWeather(latitude, longitude)
  ↓
页面刷新天气内容
```

### 6.2 定位数据流

```txt
LocationButton 点击
  ↓
useCurrentLocation.getCurrentLocation()
  ↓
navigator.geolocation.getCurrentPosition
  ↓
生成 SavedCity: 当前位置
  ↓
setCurrentCity(city)
  ↓
useWeather(latitude, longitude)
  ↓
展示天气
```

### 6.3 收藏数据流

```txt
用户点击收藏按钮
  ↓
判断当前城市是否已收藏
  ↓
未收藏：addFavorite(city)
已收藏：removeFavorite(city.id)
  ↓
更新 favorites
  ↓
写入 localStorage
  ↓
更新收藏列表 UI
```

---

## 7. 类型设计

## 7.1 城市类型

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

## 7.2 城市搜索结果类型

```ts
export type CitySearchResult = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  timezone?: string;
};
```

## 7.3 天气响应类型

```ts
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
```

---

## 8. API 设计

## 8.1 城市搜索 API 封装

函数签名：

```ts
export async function searchCity(name: string): Promise<CitySearchResult[]>;
```

错误处理：

- 网络异常：抛出 `城市搜索失败`。
- 无结果：返回空数组。
- 非 2xx 响应：抛出错误。

---

## 8.2 天气查询 API 封装

函数签名：

```ts
export async function getWeather(
  latitude: number,
  longitude: number
): Promise<WeatherResponse>;
```

错误处理：

- 经纬度为空：不发起请求。
- 网络异常：抛出 `天气数据获取失败`。
- 非 2xx 响应：抛出错误。

---

## 9. UI 架构

首页组件树建议：

```txt
App
  └── Home
        ├── Header
        ├── CitySearch
        ├── LocationButton
        ├── CurrentWeatherCard
        │     └── ElementBadge
        ├── StudentAdvice
        ├── HourlyForecast
        ├── DailyForecast
        └── FavoriteCities
```

组件职责：

| 组件 | 职责 |
|---|---|
| `CitySearch` | 城市输入、搜索、结果选择 |
| `LocationButton` | 浏览器定位 |
| `CurrentWeatherCard` | 当前天气主信息 |
| `ElementBadge` | 元素状态展示 |
| `StudentAdvice` | 学生建议列表 |
| `HourlyForecast` | 小时预报 |
| `DailyForecast` | 7 日预报 |
| `FavoriteButton` | 收藏/取消收藏 |
| `FavoriteCities` | 收藏城市列表 |

---

## 10. 状态管理设计

### 10.1 全局状态

全局状态只保存跨组件共享且需要持久化的数据：

- 当前城市。
- 收藏城市。

不建议把天气响应放入 localStorage。天气数据具有时效性，应通过 API 获取。

### 10.2 局部状态

局部状态由组件或 Hook 管理：

- 搜索关键词。
- 搜索结果。
- 搜索加载状态。
- 天气加载状态。
- 错误信息。
- 定位加载状态。

---

## 11. 错误处理设计

| 场景 | 处理方式 |
|---|---|
| 城市搜索失败 | 展示“城市搜索失败，请检查网络” |
| 城市无结果 | 展示“没有找到相关城市” |
| 天气查询失败 | 展示“天气数据获取失败，请稍后重试” |
| 浏览器不支持定位 | 展示“当前浏览器不支持定位功能” |
| 用户拒绝定位 | 展示“定位失败，请检查浏览器权限” |
| 收藏为空 | 展示收藏空状态引导 |

错误处理原则：

- 页面不应因为单个模块失败而整体崩溃。
- 错误提示使用中文。
- 错误提示应告诉用户下一步可以怎么做。

---

## 12. 样式架构

### 12.1 Tailwind 使用原则

- 使用 Tailwind 原子类完成大部分样式。
- 全局样式只放基础字体、body 背景、滚动条等。
- 不为每个组件单独创建 CSS 文件。
- 复杂复用样式可抽成组件或 className 常量。

### 12.2 响应式策略

- 移动端优先。
- 首页主容器使用 `max-w-5xl mx-auto`。
- 卡片在移动端单列，桌面端可双列或三列。
- 小时预报移动端横向滚动。

示例：

```tsx
<section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
  ...
</section>
```

---

## 13. 部署架构

### 13.1 静态部署

构建命令：

```bash
npm run build
```

产物目录：

```txt
dist/
```

可部署平台：

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

### 13.2 环境变量

MVP 使用 Open-Meteo 不需要 API Key，因此不需要环境变量。

如果后续接入需要 Key 的服务，使用 Vite 环境变量：

```txt
VITE_WEATHER_API_KEY=xxx
```

注意：

前端环境变量会暴露给浏览器，不适合存储敏感密钥。敏感密钥需要后端代理。

---

## 14. 性能设计

优化策略：

- 城市搜索输入可做 debounce。
- 相同城市避免重复收藏。
- 天气数据按当前城市切换时请求。
- 图片资源尽量使用 SVG 或 CSS 效果。
- 不引入大型 UI 框架。
- 动效保持轻量。

可选优化：

- 使用 TanStack Query 缓存天气请求。
- 使用 React.lazy 拆分非首屏组件。
- PWA 缓存静态资源。

---

## 15. 安全与隐私设计

隐私原则：

- 定位数据仅用于前端调用天气 API。
- 不上传定位数据到自建服务器。
- 不收集账号、手机号、学校等敏感信息。
- localStorage 仅保存收藏城市名称和经纬度。

版权原则：

- 不使用官方游戏素材。
- 不使用官方角色名作为核心卖点。
- 不使用官方 Logo、图标、音乐、立绘。
- 元素图标与 UI 需要原创或使用开源图标。

---

## 16. 可扩展方向

### 16.1 PWA

增加能力：

- 添加到桌面。
- 缓存最近一次天气。
- 离线显示上次数据。

### 16.2 空气质量

可接入 Open-Meteo Air Quality API。

展示内容：

- PM2.5。
- PM10。
- AQI。
- 口罩建议。

### 16.3 课程表联动

后续可支持用户手动输入课程时间，根据上课时间段生成天气提醒。

### 16.4 自定义锚点名称

允许用户将收藏城市重命名为：

- 学校。
- 家乡。
- 实习城市。
- 旅游城市。

---

## 17. 构建与运行

安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

本地预览构建产物：

```bash
npm run preview
```

---

## 18. 技术验收标准

- TypeScript 编译无错误。
- `npm run build` 成功。
- 城市搜索 API 正常调用。
- 天气 API 正常调用。
- 定位功能在 localhost 下可触发。
- 收藏功能刷新后仍保留。
- 页面移动端布局正常。
- 错误状态不会导致白屏。
- 不存在明显版权风险。
