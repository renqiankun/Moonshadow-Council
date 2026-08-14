# 月影议会

一款本机运行的人类与 AI 月影议会 Electron 应用。当前版本完成了主对局页的高保真视觉壳、九席位状态、公开/私密/AI 状态页签、上帝视角开关、事件轴、服务连接状态和基础桌面窗口控制。

## 技术栈

- Electron + React 19 + TypeScript + Vite
- Phosphor Icons
- React/CSS/SVG 负责全部 UI；首版不引入 Phaser
- 主进程、预加载层和渲染层严格分离

## 本地运行

```powershell
npm install
npm run dev
```

开发服务默认地址为 `http://127.0.0.1:4173/`。Vite 会同时启动 Electron 窗口。

## 验证与构建

```powershell
npm run typecheck
npm test
npm run build
npm run pack
```

`npm run pack` 生成未安装目录包；`npm run dist` 生成安装包。

## 项目边界

- `electron/main`：桌面窗口、导航/权限/CSP 防护、固定 IPC
- `electron/preload`：仅暴露版本号和窗口控制白名单
- `renderer`：React 界面与当前演示态数据
- `public/assets`：独立生成并切出的背景、木桌、头像与品牌图形
- `docs/ui`：视觉基准、实现截图、对比图与设计验收记录

当前数据仍是 UI 演示态。下一阶段接入游戏状态机、OpenAI 兼容 Provider Adapter 与 MCP 座位协议。
