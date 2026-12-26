# KEICHA 訂單狀態定義 (Order Status)

本文檔說明 KEICHA 各類訂單使用的狀態值、顯示用語與既有防護。術語對照表的唯一實作是 `js/status-config.js`，修改狀態時先改該檔再更新本文。

## 1. 統一四狀態模型

抹茶訂單 (`orders`)、電話代撥預約 (`denwa_orders`)、日本代付 (`proxy_pay_orders`)、刷卡連結訂單 (`card_orders`，欄位為 `payment_status`) 與快速結帳連結 (`fast_checkout_links`，欄位為 `payment_status`) 共用同一組狀態。

| 狀態 | 中文顯示 | 標籤樣式 | 意義 |
| --- | --- | --- | --- |
| `pending` | 待處理 | 灰 | 訂單已建立，尚未確認或尚未付款 |
| `confirmed` | 已確認 | 灰 | 已付款或管理員已確認 |
| `completed` | 已完成 | 綠 | 已出貨、已交付或代撥結案 |
| `cancelled` | 已取消 | 灰 | 買家取消、缺貨取消或付款失敗 |

新資料一律寫入上述四個值。後台 `admin.html` 的狀態選單只提供這四個選項，前台 `order.html` 的訂單進度也以此顯示。

## 2. 舊值合併對應

舊資料仍可能帶有下列狀態。系統只做讀取時的顯示對應與批次資料修復 (`admin.html` 的系統維護)，不另設轉換流程。

| 舊值 | 顯示為 |
| --- | --- |
| `待處理`、`quoted`、`已報價` | `pending` 待處理 |
| `已確認`、`paid`、`已付款`、`processing`、`處理中`、`預約成功` | `confirmed` 已確認 |
| `已完成`、`結案`、`shipped`、`已出貨` | `completed` 已完成 |
| `已取消`、`failed`、`失敗` | `cancelled` 已取消 |

## 3. 既有防護

- **已付款防護**：GAS 在產生付款連結前檢查 `payment_status` 或 `status`，已付款或已完成的訂單不會再次建立 ECPay 或 PCHomePay 付款連結。
- **寫入來源**：`firestore.rules` 只允許帶有 `source_token` 的前台建立訂單；`orders`、`denwa_orders`、`proxy_pay_orders` 的訪客查詢限制單次筆數。

## 4. 尚未實作的部分

後台目前可在四個狀態之間任意切換，沒有依來源狀態驗證轉換是否合法，也沒有 `voided` 狀態。若要限制轉換，需在 `admin.html` 與 GAS 同時加上對照表。
