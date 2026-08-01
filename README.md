# VoiceLab by ACCUPASS

本機測試用的 xAI Voice Agent 工作台，提供 Agent 切換、文字測試、麥克風測試狀態與 ACCUPASS 客戶服務中心入口。

## 新增 Agent

在 `app/page.tsx` 的 `AGENTS` 陣列新增一筆 `{ id, name, description, accent }` 設定即可。

## xAI 串接安全性

這個頁面刻意不直接持有 API key。瀏覽器原生 WebSocket 無法帶 Node.js 範例中的 `Authorization` header，因此正式連線必須經由私密 Relay 或後端取得授權。將 `XAI_API_KEY` 只放在後端的 secret；可參考 `.env.example`。

## GitHub Pages

推送至 `master` 後，GitHub Actions 會將靜態網站部署至 GitHub Pages。它不會讀取 `.env` 或部署任何 API key。
