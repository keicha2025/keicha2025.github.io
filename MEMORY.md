# KEICHA 專案記錄

- 抹茶商品販售狀態以 `js/matcha-status.js` 為準。庫存歸零只影響是否能訂購，手動缺貨和品牌休單各自保留。舊 `hidden: true` 一律視為已下架，寫入時同步舊欄位。Excel 匯出保留設定的販售狀態，讓庫存為零的商品補貨後可恢復訂購。
- 抹茶品牌狀態使用「可訂購」、「缺貨中」、「隱藏」。前台只顯示前兩種標籤。
- KEICHA 正式發布僅限 GitHub Pages 與 Firebase Hosting 的 `keicha-membership-system.web.app`（`live`）。兩站共用 `main` 的同一份建置產物。Firebase Actions 憑證存於 GitHub `firebase-hosting` 環境 secret，使用僅具 Firebase Hosting 管理員角色的服務帳戶 `github-actions-hosting`（建立與 IAM 綁定皆免費）。憑證缺少或失效時，依部署指南用既有產物補發。
- 管理員帳號為 `wj209ing@gmail.com` 與 `keicha.nihoncha@gmail.com`，列於 `admin.html` 的 `ALLOWED_ADMINS` 與 `firestore.rules` 的 `isAdmin()`；新增時兩處都要改，且 Firestore 規則需另行手動發布。
- 訂單維持統一四狀態，後台不限制狀態間的轉換（2026-12-26 確認不加限制）。
- 日本代付 (`proxy_pay_orders`、`config/proxy_pay`) 業務已於 2026-12-26 結束，相關程式與說明已移除，勿再新增。Firestore 內的舊代付訂單資料未刪除，且已無存取權限。
- 後台寄信（電話代撥的「寄信結案」與抹茶、連結訂單的「寄信」）共用 GAS 的 `denwa_close_case`，寄出後寫入該訂單文件下的 `email_logs` 子集合，詳情視窗最下方顯示「寄信記錄」。子集合需要 `firestore.rules` 的管理員規則，且要手動發布；電話代撥寄信會結案，其他訂單只寄信。GAS 端的寄信身分檢查目前只允許 `wj209ing@gmail.com`。
- 後台「測試」頁籤：自動帶入資料由 `js/api.js` 統一處理，會等頁面的物流或方案選項出現後才填入（最長 20 秒），欄位與物流名稱改動時要同步更新該處。郵件樣式測試的每個選項都必須在 GAS 的 `getMockEmailData` 與 `handleTestEmail` 有對應情境，且只能寄到管理員信箱；新增或移除情境時兩端要一起改。
- 2026-12-26：全站頁首共用 `_includes/header.html`，其專用樣式在 `css/global.css` 的 `@layer keicha-site-header` 內（預設樣式，Tailwind 載入後以 Tailwind 為準）。部分頁面（`denwa-form`、`diy`、`fast`、`jyoukyou`、`card-order`、`admin`）會在版型之外再載入一次 `global.css`，因此頁首樣式不可寫成與 Tailwind 同位階的規則，否則會蓋掉頁首留白（曾造成 logo 內縮 16px）。頁首圖示尺寸由 `.site-header .material-symbols-rounded` 固定，各頁勿用更高權重的規則改它。
- 2026-12-26：頁面主標題（H1）統一使用 `_includes/page-title.html`（`title`、`description`、選填 `class`），樣式以電話代撥服務頁為準：品牌字體、品牌綠、置中、`text-3xl md:text-4xl`。首頁主視覺與結帳工具列（`diy`、`fast`、`order`、`card-order`、`maccha-store`）內的小型標題不套用。
