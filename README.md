# LkuN 的知识库与博客

基于 [Docusaurus 3](https://docusaurus.io/) 构建的个人技术知识库与博客网站，已托管至 GitHub 并通过 Vercel 实现自动构建与部署。

- **线上访问**：https://my-blog-lku-n.vercel.app
- **仓库地址**：https://github.com/LkuNQwQ/My-Blog

---

## 站点板块

| 路径 | 说明 | 内容维护位置 |
| :--- | :--- | :--- |
| `/` | 作者主页与个人简介 | `src/data/profile.js` |
| `/docs/intro` | 个人知识库（自动生成侧边栏） | `docs/` |
| `/blog` | 个人博客（时间线文章） | `blog/` |
| `/projects` | 开源项目卡片展示 | `src/data/projects.js` |
| `/friends` | 友情链接卡片展示 | `src/data/friends.js` |

---

## 目录结构

```text
my-website/
├── blog/                  # 博客文章、作者配置 (authors.yml)、标签配置 (tags.yml)
├── docs/                  # 知识库文档（按目录自动生成左侧导航）
├── src/
│   ├── css/               # 全局样式与主题色变量 (custom.css)
│   ├── data/              # 首页简介、项目列表、友链列表的数据源
│   └── pages/             # 自定义页面（首页、/projects、/friends）
├── static/                # 静态资源（图片、图标等）
├── docusaurus.config.js   # 全站主配置
└── sidebars.js            # 知识库侧边栏配置
```

---

## 本地开发

环境要求：`Node.js >= 20.0`

```bash
# 安装依赖
npm install

# 启动本地开发服务器（支持热更新）
npm start

# 构建生产静态文件（输出到 build/）
npm run build

# 清理本地缓存（遇到 Rspack/缓存异常时使用）
npm run clear
```

---

## 内容维护与自动部署

本项目已绑定 Vercel 生产分支 `main`，日常写完笔记、博客或更新数据后，只需推送至 GitHub 即可自动触发部署：

```bash
git add .
git commit -m "docs: 更新内容"
git push
```
