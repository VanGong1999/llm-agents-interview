# 工程切片 · Engineering Notes

一个可部署到 GitHub Pages 的静态 AI 工程知识库。首页为 **Cyberpunk 风格知识地图仪表盘**（力导向关系图 + 多面板实时指标），并包含资料库、全文搜索、工程精华、主题索引、详情阅读和交互流程图。顶栏「◇」可切换阅读降辉模式，便于长文阅读；`docs/` 正文内容不受视觉改版影响。

## 本地运行

需要 Node.js 22.23.4 或更高版本。

```sh
npm ci
npm run dev
```

生产预览（含 Pagefind 搜索）：

```sh
npm run build
npm run preview
```

## 部署 GitHub Pages

请把本目录**解压后的内容**放在 GitHub 仓库根目录，不要把 zip 文件直接上传，也不要形成 `engineering-notes/engineering-notes/` 这样的双层目录。仓库根目录应该能直接看到 `package.json`、`package-lock.json`、`astro.config.mjs`、`src/`、`docs/` 和 `.github/`。

1. 在 GitHub 新建一个仓库，例如 `engineering-notes`。
2. 将本目录中的全部内容提交到仓库的 `main` 分支，确保 `.github/workflows/deploy.yml` 也被提交。
3. 打开仓库 `Settings → Pages`，在 `Build and deployment → Source` 中选择 `GitHub Actions`。
4. 打开 `Settings → Actions → General`，确认允许 GitHub Actions 运行；如果有 `Workflow permissions`，选择允许工作流读写仓库内容的默认设置。
5. 推送到 `main` 后，进入 `Actions → Deploy knowledge base`，等待 `build` 和 `deploy` 两个 job 都变成绿色。
6. 项目仓库地址为 `https://用户名.github.io/仓库名/`；如果仓库名正好是 `用户名.github.io`，地址则是根域名。

也可以在本地用 Git 推送：

```sh
cd engineering-notes
git init
git add .
git commit -m "deploy engineering notes"
git branch -M main
git remote add origin https://github.com/用户名/仓库名.git
git push -u origin main
```

如果远程仓库已经有内容，先在 GitHub 建议创建空仓库，不要自动添加 README、License 或 `.gitignore`，可避免第一次推送产生冲突。

尚未创建或推送任何远程仓库。使用自定义域名时，需要调整工作流中的 SITE_URL 和 BASE_PATH，并配置 Pages 域名。

手动验证子路径：

```sh
BASE_PATH=/engineering-notes SITE_URL=https://yourname.github.io npm run build
```

## 内容与目录

- `src/data/content.js`：主题词表、12 个资料集、工程精华与来源信息。
- `src/pages/`：静态页面；`articles/[id].astro` 生成文章详情。
- `src/components/`：内容卡片与流程图。
- `src/styles/global.css`：霓虹仪表盘设计系统、响应式布局、阅读降辉与减少动画支持。
- `src/lib/graph-data.js`：主题/资料集力导向图数据构建。
- `src/scripts/dashboard.js`：首页 force-graph、KPI 动画与日志流。
- `src/scripts/site.js`：筛选、收藏、已读、导入导出、搜索、阅读降辉与图解播放。
- `scripts/validate.mjs`：构建前检查 ID、主题及证据关系。
- `docs/content-template.md`：未来真实内容的数据模板与提炼提示词。
- `docs/01-course-packs/`：完整课程包；每个课程保持独立目录。
- `docs/02-themes/`：预建的 19 个 AI 工程主题目录，适合放课程外的零散资料；记忆主题下的 `videos/` 收纳 YouTube 视频笔记。
- `docs/00-inbox/`：暂时无法归类的新资料。
- `wechat-articles/`：微信公众号文章离线存档（正文 Markdown、原始分辨率配图、HTML 快照）与抓取流水线；已发布的资料集同时保留在这里。

课程资料集使用稳定 ID 和章节锚点连接；每篇原始 Markdown 都会生成独立详情页。新增课程包放入 `docs/01-course-packs/` 并在 `src/data/content.js` 登记，新增零散资料先放入对应的 `docs/02-themes/` 主题目录。

## 已实现的能力

- 中英混合内容的静态全文搜索；开发模式没有 Pagefind 索引时使用本地内容搜索。
- 主题、关键词、难度筛选，筛选 URL 可分享。
- 本机收藏、已读记录，JSON 导入导出。
- 工程精华到详情锚点跳转和返回，目标高亮。
- 图解单步、播放、暂停和重置。
- 首页知识关系图（force-graph）与多面板实时指标；顶栏阅读降辉。
- 移动导航、键盘搜索、无结果页面、404。

## 当前边界

当前网站接入 8 个课程/工作坊资料包、1 个 Agent Memory 视频笔记集、1 个 Hermes Agentic RL 工程笔记集与 2 个微信公众号资料集（美团 Agent 评测、橙研所精选文章），共 156 篇原始 Markdown；工程精华仍需后续提取。没有账户登录、跨设备同步、在线采集、自动转录或模型调用。大体积音视频、私有原稿与 API 密钥不应提交到公开仓库。部署上线需要你自己的 GitHub 仓库。
