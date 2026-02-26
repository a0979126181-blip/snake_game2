# 🐍 Snake Game 部署安全檢查清單

## 📋 已修復的安全問題

✅ **1. 移除 CDN 依賴 Tailwind**
- 從 `<script src="https://cdn.tailwindcss.com">` 改為本地安裝
- 新增 `tailwindcss`, `postcss`, `autoprefixer` 依賴
- 新增 `tailwind.config.ts` 和 `postcss.config.js` 配置

✅ **2. 添加安全響應頭**
- `public/_headers` 配置：
  - `X-Content-Type-Options: nosniff` - 防止 MIME sniffing
  - `X-Frame-Options: DENY` - 防止點擊劫持
  - `X-XSS-Protection: 1; mode=block` - XSS 保護
  - `Referrer-Policy: strict-origin-when-cross-origin` - 隱私保護
  - `Permissions-Policy` - 禁用不必要的瀏覽器 API

✅ **3. GitHub Actions 自動部署配置**
- `.github/workflows/deploy.yml` - 安全的自動化部署流程
- 使用最新的 GitHub Actions (v4)
- 使用 `npm ci` 而非 `npm install` 確保依賴版本一致性

✅ **4. 改進 HTML 元標籤**
- 添加 `description` 元標籤 (SEO)
- 改用 `lang="zh-TW"` (語言配置)
- 添加 `X-UA-Compatible` 標籤

## ⚠️ 需要手動配置 (GitHub Pages)

### Step 1: 配置 GitHub Repository

1. 前往 **Settings** → **Pages**
2. **Source** 選擇：
   - Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`
3. 儲存設定

### Step 2: 推送代碼並啟動部署

\`\`\`bash
git add .
git commit -m "Security improvements and GitHub Pages deployment"
git push origin main
\`\`\`

監控部署進度：**Actions** 標籤頁面

### Step 3: 部署完成後

訪問你的網站：\`https://[username].github.io/snake_game\`

## 🔒 剩餘注意事項

⚠️ **localStorage 安全性**
- 目前代碼將高分儲存到 localStorage
- 在未來如需用戶帳戶功能，應改用後端 API + 安全 Cookie

⚠️ **版本更新**
- 定期運行 `npm audit` 檢查依賴安全漏洞
- GitHub 會自動通知依賴漏洞，優先修復

⚠️ **.gitignore**
- 已包含 `.env.local` - 請勿提交 API 密鑰

## 🚀 本地開發

\`\`\`bash
npm install
npm run dev
\`\`\`

## 📦 構建和預覽

\`\`\`bash
npm run build
npm run preview
\`\`\`

## ✨ 快速部署

\`\`\`bash
npm run deploy
\`\`\`

---
**最後更新**: 2026-02-26
