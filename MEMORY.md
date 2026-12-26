# KEICHA 專案記錄

- 抹茶商品販售狀態以 `js/matcha-status.js` 為準。庫存歸零只影響是否能訂購，手動缺貨和品牌休單各自保留。舊 `hidden: true` 一律視為已下架，寫入時同步舊欄位。Excel 匯出保留設定的販售狀態，讓庫存為零的商品補貨後可恢復訂購。
- 抹茶品牌狀態使用「可訂購」、「缺貨中」、「隱藏」。前台只顯示前兩種標籤。
- KEICHA 正式發布僅限 GitHub Pages 與 Firebase Hosting 的 `keicha-membership-system.web.app`（`live`）。兩站共用 `main` 的同一份建置產物。Firebase Actions 憑證缺少時，依部署指南用既有產物補發。
