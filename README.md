# 宝宝取名助手 🌸

一个温馨可爱的宝宝取名网站，纯前端实现。

## 功能特点

- 👶 支持男宝、女宝、通用名字生成
- 🏠 可输入自定义姓氏
- 📊 可选择生成数量（5/10/20个）
- ❤️ 收藏喜欢的名字
- 💾 本地存储收藏，刷新不丢失
- 📱 响应式设计，手机端完美适配
- 🎨 温馨可爱的视觉风格

## 技术栈

- 纯 HTML5 + CSS3 + JavaScript
- 无需后端，无需数据库
- 使用 localStorage 存储收藏

## 部署到 Cloudflare Pages

### 方法一：通过 Git 部署（推荐）

1. 将代码推送到 GitHub/GitLab

```bash
cd baby-name-generator
git init
git add .
git commit -m "初始化宝宝取名网站"
git remote add origin <你的仓库地址>
git push -u origin main
```

2. 登录 Cloudflare Dashboard

3. 进入 Pages → 创建项目 → 连接到 Git

4. 选择你的仓库，点击保存并部署

5. 几秒钟后网站就上线了！🎉

### 方法二：直接上传

1. 登录 Cloudflare Dashboard

2. 进入 Pages → 创建项目 → 直接上传

3. 将 `baby-name-generator` 文件夹内的所有文件上传

4. 点击部署

## 自定义

如需修改名字库，编辑 `script.js` 中的 `nameData` 对象。

## 许可

MIT License
