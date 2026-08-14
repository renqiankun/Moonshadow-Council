# 主对局页资产清单

视觉基准：`docs/ui/reference/game-table-main.png`（1584 × 992）。

| 资产 | 用途 | 目标文件 | 处理方式 |
| --- | --- | --- | --- |
| 月夜村落背景 | 整体氛围与纵深 | `public/assets/game-night-background.png` | 依据视觉稿独立生成 |
| 胡桃木议会桌 | 中央牌桌主视觉 | `public/assets/council-table.png` | 独立生成并去背 |
| 月下狼头像 | 九个座位头像 | `public/assets/wolf-avatar.png` | 独立生成并复用 |
| 浅金狼首标记 | 顶部品牌标识 | `public/assets/wolf-brand.png` | 独立生成并绿幕去背 |
| UI 图标 | 导航、状态与操作 | 图标库组件 | 不切图、不生成位图 |
| 面板、卡片与文字 | 可交互界面 | React + CSS | 不切图 |

禁止把完整视觉稿或带有 UI 文字的裁剪图直接铺到实现中。
