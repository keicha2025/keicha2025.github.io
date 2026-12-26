# Changelog

## 2026-11-24

- Replace custom navigation, disclosure, dialog, and select behavior with native HTML controls.
- Render shared privacy clauses during the Jekyll build and use a native HTML template for Firestore-backed reservation plans.
- Use native reservation validation and allocate one order sequence number per submission.
- Document the automatic production and beta deployments on pushes to `main`, including verification of both public endpoints.

共用導覽、電話服務與預約表單改用原生 HTML 控制項，兩處隱私條款共用建置資料。每輪變更驗證後推送 `main`，並確認正式站與測試站的部署結果。

## 2026-11-24 — GitHub Pages deployment history

- Associate the production deployment job with the `github-pages` environment and publish the Pages URL in its deployment record.
- Verify the latest successful environment deployment against the released commit.

正式部署完成後，GitHub 的 `github-pages` 環境會顯示本次發布紀錄。

## 2026-11-24 — Documentation cleanup

- Remove the project memory, admin button inventory, and five historical reports.

已移除指定的專案記憶、後台按鈕清單及五份歷史報告。

## 2026-11-24 — Design system palette

設計系統採用 README 的六個基礎色，狀態標籤範例一併對齊色票。

## 2026-11-29 — Repository documentation

- Update project and deployment documentation to reference `keicha2025/keicha2025.github.io` for repository, workflow, and Pages deployment links.

專案與部署文件已更新為指向 `keicha2025/keicha2025.github.io` 儲存庫，公開正式站網址為 `https://keicha2025.github.io/`。

## 2026-12-22 — Denwa form note reminder

- Add an info reminder under the note field in `denwa-form.html` advising customers to pre-fill meal selections when required by the restaurant.

`denwa-form.html` 備註欄位下方新增提醒，建議顧客預先填寫部分店家於訂位時需確認的餐點內容。

## 2026-12-23 — Admin email brand sender

- Send admin notification emails using `from: SENDER_ALIAS` and `name: 'KEICHA'` (with fallback) across `gas/firebase_handler.gs`, `gas/core.gs`, and `gas/denwa.gs`.

管理員通知信件已統一加上 `from: SENDER_ALIAS` 與 `name: 'KEICHA'` 寄件人設定（含失敗時退回預設寄件人），使寄給管理員的信件也以 KEICHA 品牌名義發送。

## 2026-12-23 — Remove unused legacy GAS endpoints

- Remove unused `MATCHA`, `CORE`, and `DENWA` endpoints and their legacy helper methods from `js/api.js`.

移除 `js/api.js` 中未使用的舊版 `MATCHA`、`CORE`、`DENWA` GAS 端點與對應方法。

## 2026-12-23 — Remove unused GAS script files

- Remove unused legacy GAS source files: `gas/core.gs`, `gas/denwa.gs`, and `gas/matcha.gs` (keeping `gas/firebase_handler.gs`).

移除未使用的舊版 GAS 程式碼檔案：`gas/core.gs`、`gas/denwa.gs`、`gas/matcha.gs`，僅保留目前使用的 `gas/firebase_handler.gs`。

## 2026-12-23 — Remove Firebase Beta deployment from documentation

- Update `AGENTS.md`, `.agents/rules/AGENTS.md`, `README.md`, and `docs/DEPLOY_GUIDE.md` to deploy only to GitHub Pages production and discontinue Firebase Beta Hosting deployment.

更新專案工作指示與部署文件，正式停用 Firebase Beta 測試站部署，僅保留 GitHub Pages 正式站部署流程。

## 2026-12-23 — Fix email footer brand logo URL

- Fix `KEICHA_logotype.png` image URL in `gas/core.gs`, `gas/denwa.gs`, and `admin.html` from `/keicha/images/KEICHA_logotype.png` to `/images/KEICHA_logotype.png`.

修正 `gas/core.gs`、`gas/denwa.gs` 與 `admin.html` 信件模板底部 `KEICHA_logotype.png` 圖片路徑，移除多餘的 `/keicha` 前綴以正確顯示品牌標誌。

## 2026-12-24 — Auto-save denwa close-case email draft in browser storage

- Add `localStorage` draft persistence (`keicha_denwa_close_draft_<orderId>`) for the phone dialing completion email modal in `admin.html`, saving edits on input/change and restoring them on reopen until the email is sent.

於 `admin.html` 電話代撥結案通知信件彈窗新增瀏覽器 `localStorage` 即時草稿儲存功能（`keicha_denwa_close_draft_<orderId>`），編輯時自動儲存、重新開啟時自動還原，並於成功發送後清除。


## 2026-12-24 — Update denwa.html layout, colors, and sections

- Remove the redundant privacy policy section and its TOC link from `denwa.html`.
- Replace red and amber/yellow styling with light green (`bg-[#f0f6ec]` / `text-brandGreen`) for "無法受理之服務", card-neutral styling (`bg-white/60` / `text-brandGreen`) for "排除條款", and slate styling (`bg-slate-100`) for "商家取消費用".
- Expand the "退款規則" subsections directly instead of using `<details>` disclosures.
- Hide the "頁面導覽" sidebar on mobile viewports (`hidden md:block`).

更新 `denwa.html` 版面與配色：移除重複的隱私權條款區塊與導覽連結、將「無法受理之服務」改為淡綠色、將「排除條款」與「商家取消費用」對齊頁面既有配色、「退款規則」改為直接展開，並於行動版隱藏「頁面導覽」。


## 2026-12-24 — Denwa refund rules layout and exclusion clause

- Remove card/container wrappers inside the "退款規則" section in `denwa.html` to match the plain layout of "免責聲明".
- Add "不同致電對象" to the "排除條款" list, clarifying that billing is per single call recipient.

移除 `denwa.html`「退款規則」內層卡片容器，改為與「免責聲明」一致的純文字排版；並於「排除條款」新增「不同致電對象」說明，明確以單一致電對象為一個計費單位。


## 2026-12-24 — Update denwa.html CTA labels and remove payment section

- Rename CTA button labels in `denwa.html` from "填表" to "填寫表單" and from "私訊" to "私訊詢問".
- Remove the `#section-payment` ("服務費用支付") section and its TOC navigation link.

更新 `denwa.html` 按鈕文字（「填表」改為「填寫表單」、「私訊」改為「私訊詢問」），並移除「服務費用支付」區塊與對應導覽連結。


## 2026-12-24 — Truncate merchant name in admin denwa tab

- Truncate the merchant (`商家`) column in `admin.html` phone proxy (`電話代撥`) tab to 30 characters followed by `...`, with the full name preserved in the cell `title` attribute.

調整 `admin.html` 管理後台「電話代撥」頁籤的「商家」欄位，超過 30 個字元時截斷並顯示 `...`，滑鼠懸停時透過 `title` 顯示完整名稱。
## 2026-12-26 — 統一抹茶商品販售狀態

- 前台、後台單筆與批次編輯，以及單一品牌和全品牌 Excel，統一使用「可訂購」、「缺貨中」與「已下架」。舊版 Excel 匯入預覽會指出狀態衝突及無效資料。
- 新商品預設已下架及零庫存。零庫存會暫停訂購，補貨後依商品設定恢復。品牌暫停接單或下架時，旗下商品一起停止接單。
- 送單前重新讀取商品和品牌的最新狀態、庫存及限購數量，並列出需要調整的購物車品項。

## 2026-12-26 — 恢復抹茶品牌狀態用語

- 品牌狀態恢復為「可訂購」、「缺貨中」與「隱藏」，前台只顯示可訂購與缺貨中的品牌。

## 2026-12-26 — 加寬後台品牌提示下方間距

- 品牌提示與下方商品表格之間保留 16 px 的間距。

## 2026-12-26 — Limit deployments to both production sites

- Publish the same `main` build to GitHub Pages and the Firebase Hosting live channel. Remove Beta deployment naming, branch triggers, and manual target options.
- Update the deployment guide and repository instructions. The Firebase retry script reuses the GitHub Actions build artifact and deploys the production Hosting target.

正式發布統一到 GitHub Pages 與 Firebase Hosting 正式站，其他分支及 Firebase 預覽頻道不發布。


## 2026-12-26 — Set up Firebase Hosting GitHub Actions credentials

- Store the `FIREBASE_SERVICE_ACCOUNT_KEICHA_MEMBERSHIP_SYSTEM` secret in the `firebase-hosting` environment, using a key for the `github-actions-hosting` service account with the Firebase Hosting admin role only.
- Document the credential in the deployment guide.

補齊 Firebase Hosting 的 GitHub Actions 部署憑證，推送 `main` 後兩個正式站皆自動部署。


## 2026-12-26 — Documentation consistency review

- Describe the unified four-status order model and legacy value mapping; remove unimplemented transition rules.
- Update order, plan, and fast checkout fields in the database schema to match the code, and remove README references to directories that no longer exist.
- Remove an outdated Firestore rules comment.

文件與程式碼對照後更新訂單狀態、資料庫欄位與 README 目錄說明。


## 2026-12-26 — Complete the schema documentation and add an administrator

- Document the payment link, card order, proxy payment, order counter, shipping method, and system config collections, and mark the legacy fast checkout config.
- Add `keicha.nihoncha@gmail.com` to the admin allowlist in `admin.html` and in the Firestore rules.

補齊資料庫說明文件，並將 `keicha.nihoncha@gmail.com` 加入後台與資料庫的管理員名單。


## 2026-12-26 — Remove the proxy payment service and an administrator account

- Remove the Japan proxy payment order lookup, order page, tracking, repay, and Firestore rule code; drop it from the status and schema documentation.
- Remove `wj370ing@gmail.com` from the Firestore rules and the test email recipients.

日本代付業務結束，移除相關程式與說明，並移除 `wj370ing@gmail.com` 的權限。

## 2026-12-26 — Admin mail log and mail action for all orders

- Save every admin-sent order email to an `email_logs` subcollection under the order (`orders`, `denwa_orders`, `card_orders`) and show it as 「寄信記錄」 at the bottom of each details dialog.
- Use the `mail` icon for the send action and add it to the matcha and card order tables. Sending keeps closing a denwa order; other order types only send the letter.
- Allow only administrators to read and write `email_logs` in `firestore.rules` and document the collection.

後台寄出的每封信都會存成紀錄，詳情視窗最下方新增「寄信記錄」。寄信按鈕改為信封圖示，並在抹茶訂單與連結訂單也提供。電話代撥寄信後仍會結案，其他訂單只寄信、不改狀態。


## 2026-12-26 — Repair the admin testing tab

- Remove the two payment link scenarios that have no template on the backend, and show the actual sent and failed counts of a test email batch instead of always reporting success.
- State that test emails can only go to the administrator mailboxes.
- Fill the test data after the page has loaded its settings, pick the logistics card by its real name, and also fill the store number, items, amount, restaurant, and booking name.
- Keep the test flag when entering a store code on the fast checkout entry page.

後台「測試」頁籤恢復可用：移除兩個失效的測試信選項並顯示實際寄送結果，自動帶入測試資料改為等頁面載入後填入物流與必填欄位。


## 2026-12-26 — Unify the site header and page titles

- Put the header fallback styles in `css/global.css` inside a cascade layer so pages that load the stylesheet twice no longer shrink the header's side padding and shift the logo and menu.
- Pin the header icon sizes so page-level `.material-symbols-rounded` rules do not resize the menu and share icons.
- Add the shared `_includes/page-title.html` and use it for the phone booking form, order tracking, privacy, contact, payment, and result pages so every page title matches the phone-call service page (brand font, brand green, centered, same subtitle style).

頁首在所有頁面位置一致：修正部分頁面頁首左右留白被壓縮、選單圖示大小不一的問題。各頁標題統一成電話代撥服務頁的樣式。
