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
