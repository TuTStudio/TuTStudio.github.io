# TuTStudio 用户指南与版本门户

本仓库托管 TuTStudio 面向使用者的静态介绍网页与版本动态门户，仅展示完全脱敏的上层能力、逻辑脉络与版本摘要，不含私有课题细节、内部脚本或成员隐私。

- 在线访问：https://tutstudio.github.io
- 离线预览：双击本地 `index.html` 即可打开完整交互页面（零框架依赖、无需启动本地服务）

## 目录结构

- `index.html`：单页静态门户（页面结构、样式与交互逻辑）
- `site-data.js`：门户唯一数据源（版本号、场景口令、最近更新与 3 步上手）
- `.nojekyll`：告知 GitHub Pages 直接提供静态资源，跳过 Jekyll 构建

## 发版同步维护方式

每次 TuTStudio 任一仓库发布新 Release 时，维护者只需更新 `site-data.js`：

1. 将 `meta.updatedAt` 与 `repoVersions` 中对应仓库的版本号更新为最新版本。
2. 在 `releases` 数组顶部追加 1 条精简版本摘要（标题 + 2–3 条面向使用者的核心变化）。
3. 同步更新 `index.html` 中 `./site-data.js?v=<日期>` 的版本号参数以防浏览器旧缓存，执行脱敏检查后推送 `main`。
