# 旅行者校园天气助手 · Traveler Weather

面向学生场景的纯前端天气 Web 应用。采用幻想元素风视觉，将 Open-Meteo 天气数据映射为原创「元素状态」，并生成通勤、运动、自习等校园行动建议，可作为 Agent 辅助开发的前端数据流样例。

在线预览（与作品集同域部署）：`/traveler-weather/`  
作品集仓库：[TheFool-yiqi/developerprofiles](https://github.com/TheFool-yiqi/developerprofiles)

---

## 功能概览

| 模块 | 能力 |
|------|------|
| 城市搜索 | Open-Meteo Geocoding，debounce 搜索 |
| 浏览器定位 | Geolocation API，显示「当前位置」天气 |
| 当前天气 | 温度、体感、湿度、风速、中文天气状态 |
| 元素系统 | 7 种原创元素状态映射（雷/冰/岩/水/风/火/草） |
| 学生建议 | 带伞、防暑、骑车、防晒、自习/运动等场景文案 |
| 预报 | 24 小时 + 7 日预报 |
| 收藏锚点 | LocalStorage 持久化，快速切换城市 |

当前版本**不包含**后端、登录、云同步与推送通知。

---

## 技术栈

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Zustand（persist）
- Framer Motion
- lucide-react
- Open-Meteo API
- Vitest

---

## 本地运行

```bash
npm install
npm run dev
```

开发地址：**http://127.0.0.1:3003/**

与作品集联调时，在 `developerprofiles` 的 `.env.development` 中已配置：

```bash
VITE_TRAVELER_WEATHER_URL=http://127.0.0.1:3003/
```

---

## 常用命令

```bash
npm run dev              # 本地开发（base: /）
npm run build            # 独立部署构建
npm run build:portfolio  # 作品集子路径构建（base: /traveler-weather/）
npm run preview          # 预览构建产物
npm run test             # Vitest 单元测试
```

---

## 与作品集集成部署

本仓库作为 [developerprofiles](https://github.com/TheFool-yiqi/developerprofiles) 的**第四个项目**，通过一次 Webify 构建同域发布：

```text
developerprofiles  npm run build:site
    ├── dist/                    ← 作品集（/）
    ├── dist/student-ddl/        ← 项目 2
    ├── dist/startrail-notes/    ← 项目 3
    └── dist/traveler-weather/   ← 本项目
```

构建脚本会优先使用本地 sibling 目录 `../traveler_weather`；若不存在则从 GitHub 克隆本仓库。

### 环境变量

| 模式 | 文件 | 说明 |
|------|------|------|
| 开发 | `.env.development` | `VITE_BASE=/`，`VITE_PORTFOLIO_URL` 指向作品集 |
| 作品集 | `.env.portfolio` | `VITE_BASE=/traveler-weather/`，`VITE_PORTFOLIO_URL=/` |

页头「返回作品集」链接由 `VITE_PORTFOLIO_URL` 控制。

详细说明见作品集文档：[docs/PROJECT-LINKS.md](https://github.com/TheFool-yiqi/developerprofiles/blob/master/docs/PROJECT-LINKS.md) · [docs/TRAVELER-WEATHER-PLAN.md](https://github.com/TheFool-yiqi/developerprofiles/blob/master/docs/TRAVELER-WEATHER-PLAN.md)

---

## 项目结构

```text
src/
├── App.tsx
├── pages/Home.tsx
├── api/geocoding.ts, weather.ts
├── components/          # CitySearch, CurrentWeatherCard, ...
├── hooks/useWeather.ts, useCurrentLocation.ts
├── store/cityStore.ts
├── utils/elementMapper.ts, adviceGenerator.ts, weatherCode.ts
└── tests/
```

LocalStorage Key：`traveler-weather-city-store`

---

## 视觉与合规

- 风格：幻想元素风 **灵感**（渐变、玻璃拟态、元素色）
- **不使用**任何受版权保护的游戏官方角色、Logo 或素材

---

## 许可证

个人作品集子项目，源码随仓库公开。
