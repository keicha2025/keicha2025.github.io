/** Shared catalogue rules for the storefront and the admin. */
const MatchaStatus = (() => {
    const productLabels = {
        available: '可訂購',
        'out-of-stock': '缺貨中',
        discontinued: '已下架'
    };
    const brandLabels = {
        available: '可訂購',
        'out-of-stock': '缺貨中',
        discontinued: '隱藏'
    };

    const hiddenStatuses = ['inactive', 'hidden', 'discontinued', 'off', '已停用', '隱藏', '已隱藏', '下架', '已下架', '關閉'];
    const openStatuses = ['active', 'available', 'in-stock', 'open', 'on', '開啟', '开团', '開團', '接收訂單中', '收單中', '可供訂購', '可訂購', '啟用中', '開放接單', '上架'];
    const pausedStatuses = ['out-of-stock', 'sold-out', '缺貨', '缺貨中', '暫停接單'];

    function parseStatus(value) {
        const status = String(value ?? '').trim().toLowerCase();
        if (hiddenStatuses.includes(status)) return 'discontinued';
        if (openStatuses.includes(status)) return 'available';
        if (pausedStatuses.includes(status) || status.includes('完售')) return 'out-of-stock';
        return null;
    }

    function configuredStatus(item) {
        if (item.hidden === true) return 'discontinued';
        return parseStatus(item.status) || 'out-of-stock';
    }

    function stockQuantity(value) {
        if (!['string', 'number'].includes(typeof value) || String(value).trim() === '') return null;
        const stock = Number(value);
        return Number.isSafeInteger(stock) && stock >= 0 ? stock : null;
    }

    function productStatus(product) {
        const status = configuredStatus(product);
        if (status === 'available' && !stockQuantity(product.stock)) return 'out-of-stock';
        return status;
    }

    function purchaseIssue(product, brand, quantity) {
        if (!product || configuredStatus(brand || {}) === 'discontinued' || productStatus(product) === 'discontinued') {
            return productLabels.discontinued;
        }
        if (!brand || configuredStatus(brand) !== 'available') return `品牌${brandLabels['out-of-stock']}`;
        if (productStatus(product) === 'out-of-stock') return productLabels['out-of-stock'];
        if (quantity > stockQuantity(product.stock)) return '庫存不足';
        const limit = Number(product.max_limit);
        if (limit > 0 && quantity > limit) return `每筆訂單限購 ${limit} 件`;
        return '';
    }

    function firestoreFields(status) {
        return { status, hidden: status === 'discontinued' };
    }

    return { productLabels, brandLabels, parseStatus, configuredStatus, stockQuantity, productStatus, purchaseIssue, firestoreFields };
})();
