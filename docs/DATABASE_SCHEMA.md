# KEICHA 系統資料庫結構說明 (Firestore)

本文檔記錄了 KEICHA 專案在 Firebase Firestore 中的集合 (Collections) 結構與欄位定義。

---

## 1. 抹茶商店相關 (Matcha Shop)

### `matcha_brands` - 品牌管理
用於管理前端顯示的品牌類別。
- **ID**: 品牌名稱 (例如 `一保堂`) 或隨機生成
- `name` (String): 品牌顯示名稱
- `status` (String): `available`（可訂購）、`out-of-stock`（缺貨中）、`discontinued`（隱藏）。讀取時相容舊值 `active` 和 `inactive`。
- `display_order` (Number): 排序權重 (越小越靠前)
- `hidden` (Boolean): 相容舊資料。為 `true` 時視為隱藏。寫入時與品牌狀態同步。
- `created_at` (Timestamp): 建立時間

### `matcha_products` - 商品管理
儲存所有抹茶代購商品的詳細資訊。
- **ID**: 隨機生成
- `brand_id` (String): 隸屬品牌 ID (對應 `matcha_brands`)
- `name` (String): 商品名稱
- `spec` (String): 規格描述 (如 `30g罐裝`, `20g紙盒裝`)
- `price` (Number): 單價
- `price_multi` (Number): 同品牌商品兩件以上的優待單價
- `status` (String): `available`（可訂購）、`out-of-stock`（手動缺貨中）、`discontinued`（已下架）。可訂購商品在庫存歸零時顯示缺貨中，補貨後恢復可訂購。
- `stock` (Number): 非負整數。零庫存或舊資料的庫存無法辨識時，前台暫停販售。
- `max_limit` (Number): 單筆訂單購買上限
- `tag` (String): 特殊標籤 (如 `現貨`, `期間限定`)
- `note` (String): 商品簡介或備註
- `image_url` (String): 商品圖片連結
- `hidden` (Boolean): 相容舊資料。為 `true` 時視為已下架。新版寫入時與 `status` 同步。
- `category` (String): 分類名稱 (如 `日本代購`)
- `created_at` (Timestamp)

品牌缺貨時，前台保留品牌區塊並顯示「缺貨中」。品牌隱藏時，前台不顯示該品牌。這兩種情況都保留旗下商品各自的販售狀態。

### `orders` - 訂單管理
存儲來自抹茶商店 (含 DIY 自填單) 的訂單。
- **ID**: 隨機生成
- `order_id` (String): 可讀編號 (若無則使用 ID)
- `name` (String): 收件人真实姓名
- `phone` (String): 聯絡電話
- `email` (String): 電子信箱
- `line_name` (String): LINE 顯示名稱
- `items_text` (String): 商品內容純文字總覽
- `items` (Array): `[{ name, price, qty }]` 詳細品項列表
- `subtotal` (Number): 商品小計
- `shipping_fee` (Number): 運費
- `total` (Number): 應付總額
- `status` (String): `pending` (待處理) | `confirmed` (已確認) | `completed` (已完成) | `cancelled` (已取消)。舊資料的中文值與 `processing`、`shipped` 由前台與後台顯示時合併對應，詳見 [訂單狀態](STATE_MACHINE.md)。
- `logistics_type` (String): 物流渠道，沿用 `shipping_rules` 的 `method` 名稱 (如 `7-11 店到店`、`全家店到店`、`宅配`)
- `store_id` (String): 6 碼超商店號 (超取專用)
- `store_note` (String): 超商門市名稱 (超取專用)
- `shipping_address` (String): 完整收件地址 (宅配專用)
- `payment_method` (String): `cod` (貨到付款)
- `seller_note` (String): 賣家內部備註
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

---

## 2. 電話代撥相關 (Denwa Service)

### `denwa_plans` - 服務方案
管理電話代撥的計費方案。
- **ID**: 隨機生成
- `name` (String): 方案名稱 (如 `基本方案`)
- `price` (Number): 方案價格
- `desc` (String): 方案內容描述
- `status` (String): `available` (啟用中) | `discontinued` (已停用)。前台與後台讀取時相容舊值 `ON` 和 `OFF`；新寫入使用新值。
- `link` (String): 付款連結 (綠界 ECPay 或 PChomePay)
- `display_order` (Number): 排序
- `created_at` (Timestamp)

### `denwa_orders` - 預約訂單
儲存客戶送出的電話代撥預約需求。
- **ID**: 隨機生成
- `order_id` (String): 預約編號 (格式: `denwa-XXXXXXXX`)
- `customer_name` (String): 填單人姓名
- `line_name` (String): LINE 聯繫資訊
- `phone` (String): 聯絡電話
- `merchant_name` (String): 欲預約的日本商家/餐廳名稱
- `service_date` (String): 預約日期 (格式 `YYYY-MM-DD`)
- `service_time` (String): 預約時間 (格式 `HH:mm`)
- `adult_count` (Number): 大人人數
- `child_count` (Number): 小孩人數
- `total_count` (Number): 總人數
- `booking_name` (String): 提供給店家的留名 (英文/片假名)
- `plan_name` (String): 選購方案名稱
- `note` (String): 客戶特殊要求備註
- `contact_in_japan` (String): 在日期間的聯繫方式 (如飯店名)
- `status` (String): 與 `orders` 相同的 `pending` | `confirmed` | `completed` | `cancelled`，舊值合併對應。
- `public_reply` (String): 給客戶的公開進度回覆
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

---

## 3. 系統配置與會員 (System & Members)

### `shipping_rules` - 運費規則設定
- **ID**: 隨機生成
- `category` (String): 規則組別 (如 `自填單`)
- `method` (String): 物流渠道 (如 `7-11 店到店`, `宅配`)
- `base` (Number): 基礎運費
- `t1`, `f1` (Number): 滿額級距 1 與對應運費
- `t2`, `f2` (Number): 滿額級距 2 與對應運費
- `t3`, `f3` (Number): 滿額級距 3 (通常為免運門檻)

### `fast_checkout_config` - 舊版快速結帳配置
已被 `fast_checkout_links` 取代，僅在後台首次載入賣場清單時用來搬移資料，前台 `fast.html` 找不到賣場時才會退回讀取。
- **ID**: `default` (單一文檔)
- `status` (String): `開啟` | `關閉`
- `amount` (Number): 快速結帳的預設總金額
- `items_text` (String): 顯示在結帳頁的商品內容說明
- `enable_711`, `enable_fami`, `enable_home`: 各物流開關

### `fast_checkout_links` - 快速結帳賣場
每筆文件是一個快速結帳賣場，前台 `fast.html` 依網址後綴讀取；後綴 `main` 為預設賣場。結帳送出的訂單寫入 `orders`。
- **ID**: 隨機生成
- `suffix` (String): 網址後綴，不可重複
- `title` (String): 賣場名稱
- `status` (String): `available` (運作中) | `discontinued` (已停用)。舊資料可能為 `開啟`、`ON`。
- `amount` (Number): 結帳總金額
- `items_text` (String): 顯示在結帳頁的商品內容說明
- `enabled_methods` (Array<String>): 啟用的物流管道名稱 (對應 `shipping_methods` 的 `name`)
- `fees_map` (Object): 各物流管道的運費，鍵為管道名稱
- `is_free_shipping` (Boolean): 是否免運
- `use_uniform_fee` (Boolean): 是否所有管道統一運費
- `uniform_fee` (Number): 統一運費
- `created_at`, `updated_at` (Timestamp)

### `card_orders_links` - 專屬刷卡連結
每筆文件是一個專屬付款連結，前台 `card-order.html` 依網址後綴讀取。
- **ID**: 隨機生成
- `suffix` (String): 網址後綴，不可重複
- `title` (String): 連結標題
- `items_text` (String): 商品內容說明
- `amount` (Number): 總金額
- `payment_provider` (String): `ECPay` | `PCHomePay`
- `payment_methods` (Array<String>): `信用卡`、`ATM`
- `shipping_methods` (Array<String>): `7-11`、`全家`、`宅配`
- `is_free_shipping` (Boolean): 是否免運
- `use_uniform_fee` (Boolean): 是否所有管道統一運費
- `uniform_fee`, `fee_711`, `fee_fami`, `fee_home` (Number): 統一運費與各管道運費
- `stages` (Array): 分階段付款 `[{ label, amount, is_paid }]`，未啟用時為空陣列
- `image_enabled` (Boolean), `image_data` (String): 連結圖片與其網址
- `status` (String): `available` (啟用中) | `discontinued` (已隱藏)。舊資料可能為 `開啟`、`關閉`。
- `created_at`, `updated_at` (Timestamp)

### `card_orders` - 刷卡訂單
買家透過專屬連結或快速結帳付款時，由 GAS 建立。**ID** 即訂單編號。
- `order_id`, `tracking_code` (String): 訂單編號 (格式 `CYYMMDDXX`)
- `link_id` (String): 來源連結 ID
- `name`, `phone`, `email`, `line_name`, `note`: 買家資料與備註
- `amount` (Number): 本次支付金額
- `base_amount` (Number): 商品金額
- `shipping_fee` (Number): 運費
- `total_budget` (Number): 整張訂單總金額
- `logistics` (String): 物流管道
- `address` (String): 收件地址
- `stage_index` (Number): 分階段付款的階段
- `payment_method` (String): `ATM` 或信用卡
- `payment_provider` (String): `PCHomePay`；ECPay 訂單無此欄位
- `payment_status` (String): `pending` | `confirmed` | `completed` | `cancelled`，舊值合併對應
- `merchant_name` (String): 商品名稱
- `source_token` (String): 前台寫入來源驗證
- `request_id` (String): 防止重複送出的識別碼
- `created_at` (Timestamp)

### `email_logs` - 寄信記錄
後台按下「寄信」並成功寄出後，在該訂單文件下新增一筆。分別位於 `orders`、`denwa_orders`、`card_orders` 的文件之下，內含信件內容，僅管理員可讀寫。
- **ID**: 隨機生成
- `kind` (String): `denwa` | `orders` | `card_orders`
- `recipient` (String): 收件人 Email
- `subject`, `intro`, `note`, `outro` (String): 信件主旨、開頭、備註、結尾
- `rows` (Array): `[{ label, value }]` 信件中的資料表格
- `btn1`, `btn2` (Object): `{ show, text, link }` 信件按鈕設定
- `sent_by` (String): 操作的管理員 Email
- `sent_at` (Timestamp)

### `order_counters` - 訂單編號計數器
- **ID**: 日期代碼。前台為「前綴字元 + `YYMMDD`」(如 `M251226`)，GAS 為 `YYMMDD`
- `count` (Number): 當日已編到第幾號，交易遞增後組成訂單編號

### `shipping_methods` - 物流管道
- **ID**: 隨機生成
- `name` (String): 管道名稱 (如 `7-11 店到店`、`全家 店到店`、`宅配到府`)，`shipping_rules` 的 `method` 與 `fast_checkout_links` 的 `enabled_methods` 以此對應
- `query_url` (String): 門市或貨單查詢連結，可為空
- `created_at`, `updated_at` (Timestamp)

### `members` - 會員資料 (收件資訊填寫優化)
用於「電話號碼自動帶入」功能的資料來源。
- **ID**: 隨機生成 或 電話號碼
- `phone` (String): 會員手機 (主要查詢鍵)
- `name` (String): 真實姓名
- `email` (String): 常用的電子信箱
- `line_name` (String): LINE 紀錄名稱
- `store_711`, `store_711_note`: 預設 7-11 店號與門市
- `store_fami`, `store_fami_note`: 預設全家店號與門市
- `shipping_address` (String): 預設宅配地址
- `created_at` (Timestamp)
