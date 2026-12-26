/**
 * js/api.js
 * Centralized API management for KEICHA project.
 */

const ENDPOINTS = {
    // Current centralized handler (Used for notifications)
    FIREBASE_HANDLER: "https://script.google.com/macros/s/AKfycbxuhZcx8uKvrASAQy7ZEf3k979DT4b4qU6MK7Rhb8oiOir8QWCxlgmR4vYdticnxD0B/exec"
};

const API = {
    // --- Internal Helpers ---
    async _get(url, params = {}) {
        const query = new URLSearchParams(params).toString();
        const fullUrl = query ? `${url}?${query}` : url;
        try {
            const res = await fetch(fullUrl);
            return await res.json();
        } catch (e) { console.error("GET Error:", e); throw e; }
    },

    async _post(url, payload, isFormData = false) {
        try {
            const options = { method: 'POST' };
            if (isFormData) {
                options.body = payload;
            } else {
                options.body = JSON.stringify(payload);
            }
            const res = await fetch(url, options);
            return await res.json();
        } catch (e) { console.error("POST Error:", e); throw e; }
    },

    // --- Notifications ---
    /**
     * Send email notifications via Google Apps Script.
     * Used for new orders (Matcha & Denwa) and other system alerts.
     * @param {string} action 
     * @param {object} data 
     * @param {string} [idToken] - Optional Firebase ID Token for admin authentication
     */
    async sendNotification(action, data, idToken = null) {
        const payload = { action, data };
        if (idToken) payload.idToken = idToken;
        return await this._post(ENDPOINTS.FIREBASE_HANDLER, payload);
    },

    // --- CARD ORDER (Payment Links) ---
    /**
     * Generate payment form or URL for specialized card payment links.
     * @param {object} payload - Order data including link_id, amounts, and customer info.
     */
    async generateCardPayment(payload) {
        return await this._post(ENDPOINTS.FIREBASE_HANDLER, payload);
    },

    // 自帶測試資料處理
    initTestFill: function () {
        const params = new URLSearchParams(window.location.search);
        if (params.get('test_fill') !== '1') return;

        console.log('[TestFill] 偵測到測試參數，等待頁面載入完成後自動填入資料...');

        const fieldMap = {
            // 姓名類
            'input-name': 't-測試姓名',
            'name': 't-測試姓名',
            'customerName': 't-測試姓名',

            // 電話類
            'input-phone': '0912345678',
            'phone': '0912345678',
            'tel': '0912345678',

            // Email
            'input-email': 'test@example.com',
            'email': 'test@example.com',

            // LINE
            'input-line': 't-line-id',
            'line': 't-line-id',
            'line_id': 't-line-id',
            'lineName': 't-line-id',

            // 備註 / 地址
            'input-note': 't-這是一則測試備註',
            'note': 't-這是一則測試備註',
            'comment': 't-這是一則測試備註',
            'address': 't-測試地址區街路123號',

            // 自填單 (diy)
            'input-items': 't-測試商品 x1',
            'input-amount': '1000',

            // 電話代撥表單 (denwa-form)
            'shopName': 't-測試餐廳',
            'bookingName': 'TEST TAIWAN',
            'japanContact': 't-測試飯店'
        };

        const setField = (el, value) => {
            el.value = value;
            // 觸發 input 事件讓頁面的監聽器更新金額與草稿
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        };

        const fill = () => {
            // 物流卡片由 Firestore 資料動態產生，依實際的物流名稱帶入店號
            const cards = Array.from(document.querySelectorAll('.logistics-card'));
            const card = cards.find(c => (c.dataset.method || '').includes('7-11')) || cards[0];
            if (card) {
                card.click();
                const m = card.dataset.method;
                const storeId = document.getElementById(`store-id-${m}`);
                const storeNote = document.getElementById(`store-note-${m}`);
                const storeAddr = document.getElementById(`store-addr-${m}`);
                if (storeId) setField(storeId, '000711');
                if (storeNote) setField(storeNote, 't-測試門市');
                if (storeAddr) setField(storeAddr, 't-測試地址區街路123號');
            }

            for (const [id, value] of Object.entries(fieldMap)) {
                const el = document.getElementById(id);
                if (el) setField(el, value);
            }

            console.log('[TestFill] 填入完成');
        };

        // 表單與物流選項在 Firestore 資料抵達後才出現，最長等待 20 秒
        const deadline = Date.now() + 20000;
        const timer = setInterval(() => {
            const portal = document.getElementById('portal-mask');
            if (portal && getComputedStyle(portal).display !== 'none') {
                // 快速結帳的賣場代碼入口頁，尚無表單可填
                clearInterval(timer);
                return;
            }
            const planReady = !!document.querySelector('input[name="paymentPlan"]');
            const cardsReady = document.querySelectorAll('.logistics-card').length > 0;
            if (planReady || cardsReady || Date.now() > deadline) {
                clearInterval(timer);
                // 讓頁面先完成草稿與會員資料帶入，再覆蓋為測試資料
                setTimeout(fill, 300);
            }
        }, 300);
    }
};

window.addEventListener('DOMContentLoaded', () => {
    if (window.API && typeof window.API.initTestFill === 'function') {
        window.API.initTestFill();
    }
});

window.API = API;
