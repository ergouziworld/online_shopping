# 图片素材采集方案

## 1. 原则

满篮鲜可以批量采集商品展示图，但不建议抓取盒马、淘宝、京东、叮咚买菜等商业平台图片。这些图片通常包含版权、商标、包装或平台自有素材，直接用于项目展示有侵权风险，也会让作品看起来像仿站。

建议使用以下来源：

- Wikimedia Commons 等开放授权图库
- Unsplash/Pexels 等图库 API
- 自行拍摄或生成的原创商品图
- 平台自有供应商上传并授权的商品图

## 2. 当前脚本

脚本路径：

```bash
scripts/fetch-product-images.mjs
```

关键词配置：

```bash
scripts/product-image-keywords.json
```

默认输出目录：

```bash
assets/products/
```

授权记录：

```bash
assets/products/credits.json
```

## 3. 使用方式

下载每个商品 1 张图片：

```bash
npm run assets:fetch
```

Windows PowerShell 如果提示 `npm.ps1` 被执行策略拦截，可以使用：

```bash
npm.cmd run assets:fetch
```

或者直接运行：

```bash
node scripts/fetch-product-images.mjs --limit 1
```

下载每个商品 2 张图片：

```bash
npm run assets:fetch -- --limit 2
```

强制重新下载：

```bash
npm run assets:fetch -- --force
```

## 4. 后续扩展

如果需要更稳定、更商业化的图片质量，可以接入：

- Unsplash API
- Pexels API
- 自建供应商图片上传后台
- AI 生成统一白底商品图

其中，AI 生成图适合课程原型和视觉统一；真实上线项目应优先使用供应商授权图片和平台实拍图片。
