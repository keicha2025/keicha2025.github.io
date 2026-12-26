# KEICHA 專案工作指示

- 主要 GitHub 儲存庫：[keicha2025/keicha2025.github.io](https://github.com/keicha2025/keicha2025.github.io)（`https://github.com/keicha2025/keicha2025.github.io.git`）。
- 保留 Jekyll 入口及既有訂單、付款、物流與 Firebase 資料契約。先檢查工作區、README 和相關頁面，完成後只提交本輪變更。
- 靜態共用結構優先使用 Jekyll layout、include 和資料檔。折疊、對話框、選項和表單驗證優先使用原生 HTML。以 CSS 處理排列與互動狀態，JavaScript 處理資料載入及瀏覽器 API。
- 執行 Jekyll 建置並檢查實際產出的頁面。互動變更至少驗證鍵盤路徑和適用的桌面、手機版面。使用測試資料驗證訂單流程，避免寫入正式訂單。
- 隱私權條款統一維護在 `_data/privacy.tsv`，依檔案列順序顯示。內容會作為純文字輸出，保留 `<br>` 換行。

## 部署完成條件

- 每輪變更驗證通過後，先在 `CHANGELOG.md` 末尾追加發布紀錄，只提交本輪相關檔案，並推送至主要儲存庫的 `main`（`origin/main`）。使用者明確要求僅本機、唯讀或暫停發布時，依該次指示。
- 正式發布僅限 [GitHub Pages](https://keicha2025.github.io/) 與 [Firebase Hosting](https://keicha-membership-system.web.app/) 的 `live` 頻道。推送 `main` 會啟動 `Keicha Automated Deployment`，以同一份建置產物發布兩站。其他分支不觸發部署，停用 Firebase Beta 與預覽頻道。
- 追蹤對應提交的建置和部署工作至結束，核對兩個公開網址及各自的部署紀錄。Firebase Hosting 如因 GitHub Actions 憑證無法部署，使用 [部署指南](docs/DEPLOY_GUIDE.md) 從同一份建置產物補發到 `live`。
- 頁首與頁面主標題（H1）統一使用共用元件：頁首 `_includes/header.html`，標題 `_includes/page-title.html`（樣式以 `denwa.html` 為準）。不替個別頁面另寫頁首或 H1 樣式。
