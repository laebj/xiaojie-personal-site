# 杨小杰个人网站

这是一个基于 Next.js App Router 和 Tailwind CSS 的个人网站，包含首页、博客列表、博客详情、SEO 元数据、站点地图和 Vercel 部署配置。

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 查看网站。

## 内容维护

- 首页内容：`components/HomePage.tsx`
- 导航和站点信息：`lib/site.ts`
- 博客文章：`content/posts.ts`
- 图片资产：`public/images/`，页面中使用 `/images/xxx.jpg`
- SEO、Open Graph、字体：`app/layout.tsx`
- 站点地图：`app/sitemap.ts`
- robots：`app/robots.ts`

## 真实网页地址

GitHub Pages 部署成功后，网站地址是：

`https://laebj.github.io/xiaojie-personal-site/`

每次推送到 `main` 分支后，GitHub Actions 会自动重新部署。

## 部署到 Vercel

1. 把项目推送到 GitHub。
2. 在 Vercel 新建项目并选择该仓库。
3. Framework Preset 选择 `Next.js`。
4. Build Command 使用 `npm run build`。
5. 部署后，把 `lib/site.ts` 里的 `url` 改成真实域名。
