---
title: '统一月影议会品牌文案'
type: 'chore'
created: '2026-08-14'
status: 'done'
route: 'one-shot'
---

# 统一月影议会品牌文案

## Intent

**Problem:** 应用描述和规则帮助仍使用旧玩法名称，且实施中曾出现目标名称误写，造成品牌不一致。

**Approach:** 将用户可见文案统一为“月影议会”，保留内部包名、应用 ID 与目录名，并增加逐文件及全项目文本回归检查。

## Suggested Review Order

**用户界面**

- 从帮助入口确认最终品牌和规则提示。
  [`App.tsx:83`](../../../renderer/App.tsx#L83)

**产品元数据与文档**

- 桌面应用描述统一使用正式品牌。
  [`package.json:6`](../../../package.json#L6)

- 项目首页标题和介绍保持一致。
  [`README.md:1`](../../../README.md#L1)

- 已确认范围与内部标识边界留档。
  [`brand-copy-design.md:1`](2026-08-14-moonshadow-council-brand-copy-design.md#L1)

**回归保护**

- 递归禁词扫描并精确保护每个品牌入口。
  [`sites-worker.test.mjs:32`](../../../tests/sites-worker.test.mjs#L32)
