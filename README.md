# 拾光修复 · 老照片修复小店

简约风静态站点（概念演示）：小店首页 + 客服咨询浮窗 + 搜索彩蛋。

## 页面

- `index.html`：首页（修复服务、修复流程、修复案例、常见问题、客服浮窗）
- `archive.html`：归档咨询对话 #2014（含图片 1、图片 2 的大图预览）
- `assets/`：样式、脚本与图片素材

## 两个小功能

- 客服：右下角「客服」→ 输入内容发送 → 约半秒后回复「客服已下线」，纯前端演示，无真实客服。
- 搜索：顶部搜索框输入 `@2014help`（大小写不敏感，也接受 `2014help`）自动跳转归档对话；其他关键词提示未找到。

## 本地预览

直接双击 `index.html`，或在目录内执行：

```bash
python -m http.server 8765
```

然后打开 <http://127.0.0.1:8765/index.html>。

## 部署到 GitHub Pages

本地仓库已初始化并提交完成，你只需要把仓库推上去并开启 Pages：

1. 在 GitHub 新建一个仓库，例如 `shiguang`。
2. 在本目录执行下面任意一种（换成你的 GitHub 用户名）：

**方式 A：一键脚本**（不带参数运行，会提示你输入用户名；尖括号只是占位符，别原样敲进去）

```powershell
.\deploy.ps1
```

也可以直接传用户名（不要带 `<>`）：

```powershell
.\deploy.ps1 -Username 你的GitHub用户名
```

**方式 B：手动**

```bash
git remote add origin https://github.com/<你的用户名>/shiguang.git
git push -u origin main
```

3. 打开仓库 **Settings → Pages**，**Source** 选 `Deploy from a branch`，**Branch** 选 `main`，目录选 `/ (root)`，点击 **Save**。
4. 等 1–2 分钟，访问 `https://<你的用户名>.github.io/shiguang/`。

> 如果仓库名直接叫 `<你的用户名>.github.io`，访问地址就是 `https://<你的用户名>.github.io/`。
