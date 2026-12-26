# KEICHA 開發與部署指南

| 正式站 | 發布環境 |
| --- | --- |
| [GitHub Pages](https://keicha2025.github.io/) | `github-pages` |
| [Firebase Hosting](https://keicha-membership-system.web.app/) | `firebase-hosting`，發布至 `live` 頻道 |

`main` 推送會啟動 [Keicha Automated Deployment](https://github.com/keicha2025/keicha2025.github.io/actions/workflows/deploy.yml)。流程建置一次，再用同一份 `jekyll-build` 產物發布兩站。其他分支不部署。介面變更在本機驗證，Firebase Beta 與預覽頻道已停用。

## 每輪變更的發布步驟

1. 核對 [儲存庫](https://github.com/keicha2025/keicha2025.github.io)、分支及工作區。執行 `bundle exec jekyll build`，依 [設計規範](DESIGN_SYSTEM.md) 在本機驗證介面變更。
2. 在 `CHANGELOG.md` 末尾追加發布紀錄，只提交本輪檔案，推送至 `origin/main`。
3. 在 Actions 追蹤該提交的建置與兩個部署工作。也可使用 GitHub CLI。

   ```bash
   gh run list --workflow deploy.yml --commit "$(git rev-parse HEAD)"
   gh run watch <RUN_ID> --exit-status
   ```

4. 開啟兩個公開網址核對本輪變更。檢查 [GitHub Pages 部署紀錄](https://github.com/keicha2025/keicha2025.github.io/deployments/github-pages) 與 [Firebase Hosting 版本記錄](https://console.firebase.google.com/project/keicha-membership-system/hosting/sites)，並記錄來源提交及發布結果。

## 重跑與手動發布

在原執行紀錄補跑失敗的工作可沿用同一份產物。若產物已過期，從目前 `main` 重新執行整套流程。在 GitHub 網頁選擇 **Actions → Keicha Automated Deployment → Run workflow → main**。

```bash
gh workflow run deploy.yml --ref main
```

Firebase Hosting 的 GitHub Actions 工作需要儲存庫或 `firebase-hosting` 環境下的 `FIREBASE_SERVICE_ACCOUNT_KEICHA_MEMBERSHIP_SYSTEM` secret。此 secret 已設定在 `firebase-hosting` 環境，內容為服務帳戶 `github-actions-hosting@keicha-membership-system.iam.gserviceaccount.com` 的 JSON 金鑰；該帳戶只有專案的 Firebase Hosting 管理員角色，服務帳戶、IAM 與金鑰皆不需費用。若 Actions 憑證缺少或失效，使用已登入且有部署權限的 Firebase CLI 補發。先安裝並登入 GitHub CLI 與 Firebase CLI，再從專案目錄執行以下命令。

```bash
bash sync.sh <RUN_ID>
```

腳本只接收目前 `origin/main` 的正式部署執行 ID。它下載該次 `jekyll-build` 產物，使用同一提交的 Firebase 設定，部署指定的 Hosting 正式站，並把提交編號寫入 Firebase 發布訊息。完成後核對 `live` 版本紀錄與公開網址。

## 部署設定

- GitHub 的 **Settings → Pages → Build and deployment** 使用 **GitHub Actions**。
- Firebase 的 `production` 目標只對應 `keicha-membership-system`。兩種發布路徑只更新 Hosting 網站內容與設定。Firestore 規則有自己的發布範圍。
