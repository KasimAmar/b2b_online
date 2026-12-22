const BYN_ICON = `<svg class="byn-sign" viewBфox="0 0 420 510" fill="none" stroke="currentColor" stroke-width="46" stroke-linecap="square"><path d="M90 40H330M90 40V465H250C325 465 375 415 375 340C375 265 325 215 250 215H90M25 345H255"/></svg>`;

       let noticeOpenedAt = 0;
    function showNotice(t, title = 'Внимание', icon = '⚠️') {
        const _top_noticeModal = document.getElementById('noticeModal'); if (_top_noticeModal) _top_noticeModal.style.zIndex = '9990';
        document.getElementById('noticeTitle').textContent = title;
        document.getElementById('noticeText').textContent = t;
        document.getElementById('noticeIcon').textContent = icon;
        const modal = document.getElementById('noticeModal');
        modal.style.display = 'flex';
        noticeOpenedAt = Date.now();
        const btn = modal.querySelector('button');
        if (btn) setTimeout(() => btn.focus(), 80);
    }
    function closeNoticeModal() {
        document.getElementById('noticeModal').style.display = 'none';
    }
    function showToast(text, type = 'info') {
        let stack = document.getElementById('crmToastStack');
        if (!stack) {
            stack = document.createElement('div');
            stack.id = 'crmToastStack';
            stack.className = 'crm-toast-stack';
            document.body.appendChild(stack);
        }
        const el = document.createElement('div');
        el.className = 'crm-toast' + (type === 'success' ? ' is-success' : (type === 'warn' ? ' is-warn' : (type === 'error' ? ' is-error' : '')));
        const ico = type === 'success' ? '✓' : (type === 'warn' ? '!' : (type === 'error' ? '✕' : 'ℹ'));
        el.innerHTML = `<span style="width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,0.14);display:grid;place-items:center;font-size:12px;flex-shrink:0;">${ico}</span><span style="flex:1;line-height:1.35;">${escapeHtml(text)}</span>`;
        stack.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(6px)';
            el.style.transition = '.2s';
            setTimeout(() => el.remove(), 220);
        }, 3200);
    }

    function closeTopOpenModal() {
        const notice = document.getElementById('noticeModal');
        if (notice && notice.style.display === 'flex') { closeNoticeModal(); return; }
        const confirmM = document.getElementById('confirmModal');
        if (confirmM && confirmM.style.display === 'flex') { closeConfirmModal(false); return; }
        const promptM = document.getElementById('promptModal');
        if (promptM && promptM.style.display === 'flex') { closePromptModal(false); return; }
        const closers = [
            ['changeCodeModal', closeChangeCodeModal],
            ['editPaymentModal', closeEditPaymentModal],
            ['adminSupplierPayModal', closeAdminSupplierPayModal],
            ['adminNewSupplyModal', closeAdminNewSupplyModal],
            ['supplyDetailModal', closeSupplyDetailModal],
            ['supplierFormModal', closeSupplierFormModal],
            ['adminPaymentModal', closeAdminPaymentModal],
            ['adminNewOrderModal', closeAdminNewOrderModal],
            ['clientFormModal', closeClientFormModal],
            ['priceManageModal', closePriceManageModal],
            ['orderModal', closeOrderModal]
        ];
        for (const [id, fn] of closers) {
            const el = document.getElementById(id);
            if (el && el.style.display === 'flex') { fn(); return; }
        }
    }

    document.addEventListener('keydown', function(e) {
        const notice = document.getElementById('noticeModal');
        if (notice && notice.style.display === 'flex' && (e.key === 'Enter' || e.key === 'Escape')) {
            if (Date.now() - noticeOpenedAt < 250) return;
            e.preventDefault();
            closeNoticeModal();
            return;
        }
        if (e.key === 'Escape') {
            closeTopOpenModal();
        }
    });

    document.addEventListener('click', function(e) {
        if (e.target && e.target.classList && e.target.classList.contains('modal')) {
            closeTopOpenModal();
        }
    });

    let confirmResolver = null;

    function showConfirm(t, title = 'Подтвердите действие', icon = '❓', okText = 'Подтвердить', isDanger = false) {
        const _top_confirmModal = document.getElementById('confirmModal'); if (_top_confirmModal) _top_confirmModal.style.zIndex = '9995';
        document.getElementById('confirmTitle').textContent = title; document.getElementById('confirmText').textContent = t; document.getElementById('confirmIcon').textContent = icon;
        const b = document.getElementById('confirmOkBtn'); b.textContent = okText; b.className = isDanger ? 'btn btn-danger' : 'btn';
        document.getElementById('confirmModal').style.display = 'flex'; return new Promise(r => { confirmResolver = r; });
    }
    function closeConfirmModal(res) { document.getElementById('confirmModal').style.display = 'none'; if (confirmResolver) { confirmResolver(res); confirmResolver = null; } }
    let promptResolver = null;
    function showPrompt(t, title = 'Вход для поставщика', inputType = 'password', placeholder = 'Введите пароль', defaultValue = '') {
        const modal = document.getElementById('promptModal');
        if (modal) modal.style.zIndex = '9999';
        document.getElementById('promptTitle').textContent = title;
        document.getElementById('promptText').textContent = t;

        // Пересоздаём поле при смене type (например, password → text), чтобы macOS/браузер
        // гарантированно снимал блокировку раскладки (Secure Input) и можно было писать по-русски.
        let inp = document.getElementById('promptInput');
        if (inp) {
            if (inp.type !== inputType) {
                const fresh = inp.cloneNode(false);
                fresh.type = inputType;
                fresh.setAttribute('autocomplete', inputType === 'password' ? 'current-password' : 'off');
                fresh.setAttribute('inputmode', inputType === 'number' ? 'decimal' : 'text');
                inp.replaceWith(fresh);
                inp = fresh;
            }
            inp.placeholder = placeholder;
            inp.value = defaultValue;
        }

        // Обновляем подпись кнопки подтверждения (чтобы не было «Войти» при вводе текста)
        if (modal) {
            const btns = modal.querySelectorAll('button');
            btns.forEach(b => {
                const txt = String(b.textContent || '').trim();
                if (txt === 'Войти' || txt === 'Подтвердить' || txt === 'ОК') {
                    b.textContent = inputType === 'password' ? 'Войти' : 'Подтвердить';
                }
            });
            // Прячем иконку замка для обычного текстового/числового ввода
            const iconSvg = modal.querySelector('svg');
            if (iconSvg && iconSvg.parentElement && iconSvg.parentElement.tagName === 'DIV') {
                iconSvg.parentElement.style.display = inputType === 'password' ? '' : 'none';
            }
            modal.style.display = 'flex';
        }
        if (inp) {
            setTimeout(() => { inp.focus(); if (defaultValue) inp.select(); }, 60);
        }
        return new Promise(r => { promptResolver = r; });
    }

    function closePromptModal(sub) {
        const inp = document.getElementById('promptInput');
        const v = inp ? inp.value : '';
        if (inp) inp.blur();
        const modal = document.getElementById('promptModal');
        if (modal) modal.style.display = 'none';
        if (promptResolver) { promptResolver(sub ? v : null); promptResolver = null; }
    }
    async function hashCode(str) {
        const s = String(str ?? '');
        if (window.crypto && crypto.subtle) {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
            return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
        let h1 = 0xdeadbeef ^ s.length, h2 = 0x41c6ce57 ^ s.length;
        for (let i = 0; i < s.length; i++) {
            const ch = s.charCodeAt(i);
            h1 = Math.imul(h1 ^ ch, 2654435761);
            h2 = Math.imul(h2 ^ ch, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return 'fb_' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
    }

    function escapeHtml(val) {
        return String(val ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function escapeJsStr(val) {
        return escapeHtml(String(val ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' '));
    }

    function safeStorageGet(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return parsed ?? fallback;
        } catch (e) {
            return fallback;
        }
    }

    let _storageQuotaWarned = false;
    function safeStorageSet(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            if (!_storageQuotaWarned) {
                _storageQuotaWarned = true;
                showNotice('Память браузера (localStorage) переполнена. Уменьшите размер логотипа/баннера или сделайте экспорт резервной копии.', 'Ошибка сохранения', '⚠️');
            }
            return false;
        }
    }

    function safeStorageSetRaw(key, value) {
        try {
            localStorage.setItem(key, String(value));
            return true;
        } catch (e) {
            if (!_storageQuotaWarned) {
                _storageQuotaWarned = true;
                showNotice('Память браузера (localStorage) переполнена. Уменьшите размер логотипа/баннера или сделайте экспорт резервной копии.', 'Ошибка сохранения', '⚠️');
            }
            return false;
        }
    }

    function requireXlsx() {
        if (typeof XLSX !== 'undefined') return true;
        showNotice(
            window.__xlsxLoadFailed
                ? 'Не удалось загрузить библиотеку Excel с CDN. Проверьте подключение к интернету и обновите страницу.'
                : 'Библиотека Excel ещё загружается. Подождите пару секунд и повторите попытку.',
            'Excel недоступен',
            '📊'
        );
        return false;
    }

    async function isValidAdminPass(pass) {
        if (pass === null || pass === undefined) return false;
        const val = String(pass);
        if (settings && settings.adminPassHash) {
            return (await hashCode(val)) === settings.adminPassHash;
        }
        return val === 'zxcv';
    }

    function parseRuDateToTs(dateStr, fallbackTs = 0) {
        const s = String(dateStr || '').trim();
        const m = s.match(/^(\d{2})\.(\d{2})\.(\d{4})(?:[,\s]+(\d{2}):(\d{2}))?/);
        if (!m) return fallbackTs;
        const ts = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4] || 0), Number(m[5] || 0)).getTime();
        return isNaN(ts) ? fallbackTs : ts;
    }

    function isDateStrInRange(dateStr, fromIso, toIso) {
        if (!fromIso && !toIso) return true;
        const ts = parseRuDateToTs(dateStr, 0);
        if (!ts) return false;
        if (fromIso) {
            const fromTs = new Date(fromIso + 'T00:00:00').getTime();
            if (!isNaN(fromTs) && ts < fromTs) return false;
        }
        if (toIso) {
            const toTs = new Date(toIso + 'T23:59:59.999').getTime();
            if (!isNaN(toTs) && ts > toTs) return false;
        }
        return true;
    }

    function compressImageFile(file, maxW, maxH, callback) {
        const reader = new FileReader();
        reader.onload = function(evt) {
            const dataUrl = evt.target.result;
            if (file && (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || ''))) {
                callback(dataUrl);
                return;
            }
            const img = new Image();
            img.onload = function() {
                let w = img.width, h = img.height;
                if (w > maxW || h > maxH) {
                    const ratio = Math.min(maxW / w, maxH / h);
                    w = Math.max(1, Math.round(w * ratio));
                    h = Math.max(1, Math.round(h * ratio));
                }
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                const mime = (file.type === 'image/png' || file.type === 'image/webp') ? 'image/png' : 'image/jpeg';
                let out = mime === 'image/png' ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.82);
                if (out.length > 350000) {
                    out = canvas.toDataURL('image/jpeg', 0.75);
                }
                callback(out);
            };
            img.onerror = function() { callback(dataUrl); };
            img.src = dataUrl;
        };
        reader.readAsDataURL(file);
    }

    const DEFAULT_SETTINGS = { companyName: "ООО «ТехноОпт Трейд»", phone: "", minOrder: 0, eurRate: 3.50, rateMarkup: 3, logo: "", logoSquare: "" };
    const DEFAULT_CLIENTS = [{ id: 1, name: "Клиент 1", requisites: "", code: "1001", discount: 0, delayDays: 0 }];
    const DEFAULT_PRODUCTS = [
        { sku: "БЛ-1050", name: "Болт с шестигранной головкой М10х50 оц. (уп. 100 шт)", category: "Крепеж", price: 24.50, stock: 100, weight: 2.8 },
        { sku: "БЛ-1260", name: "Болт с шестигранной головкой М12х60 оц. (уп. 50 шт)", category: "Крепеж", price: 19.80, stock: 100, weight: 2.4 },
        { sku: "ГК-1000", name: "Гайка шестигранная М10 DIN 934 оц. (уп. 200 шт)", category: "Крепеж", price: 14.20, stock: 100, weight: 2.1 },
        { sku: "ШБ-1000", name: "Шайба плоская М10 DIN 125 оц. (уп. 500 шт)", category: "Крепеж", price: 11.00, stock: 100, weight: 1.9 },
        { sku: "СМ-4275", name: "Саморез по дереву 4.2х75 фосфатированный (уп. 500 шт)", category: "Саморезы", price: 16.40, stock: 100, weight: 2.5 },
        { sku: "СМ-3535", name: "Саморез по металлу 3.5х35 (уп. 1000 шт)", category: "Саморезы", price: 18.90, stock: 100, weight: 2.2 },

    ];

    let settings = safeStorageGet('b2b_settings', DEFAULT_SETTINGS);
    let clients = safeStorageGet('b2b_clients', DEFAULT_CLIENTS);
    let products = safeStorageGet('b2b_products', DEFAULT_PRODUCTS);
    let currentClient = null, cart = {}, rawExcelRows = [], orders = safeStorageGet('b2b_orders', []);
    let suppliers = safeStorageGet('b2b_suppliers', [
        { id: 1, name: "Поставщик 1", unp: "", bankAccount: "", legalAddress: "", contact: "", phone: "", currency: "EUR", delayDays: 0, note: "" }
    ]);
    let supplies = safeStorageGet('b2b_supplies', []);
    window.activeSupplierCardIdx = null;
    let editingPaymentCtx = null;

    function isOrderForClient(o, c) {
        if (!o || !c) return false;
        if (o.clientId !== undefined && o.clientId !== null && c.id !== undefined && c.id !== null) {
            return String(o.clientId) === String(c.id);
        }
        return String(o.clientName || '').trim() === String(c.name || '').trim();
    }

    function findClientForOrder(o) {
        if (!o || !Array.isArray(clients)) return null;
        if (o.clientId !== undefined && o.clientId !== null) {
            const byId = clients.find(c => String(c.id) === String(o.clientId));
            if (byId) return byId;
        }
        return clients.find(c => String(c.name || '').trim() === String(o.clientName || '').trim()) || null;
    }

    function findClientIdxForOrder(o) {
        if (!o || !Array.isArray(clients)) return -1;
        if (o.clientId !== undefined && o.clientId !== null) {
            const idx = clients.findIndex(c => String(c.id) === String(o.clientId));
            if (idx >= 0) return idx;
        }
        return clients.findIndex(c => String(c.name || '').trim() === String(o.clientName || '').trim());
    }

    function isSupplyForSupplier(x, s) {
        if (!x || !s) return false;
        if (x.supplierId !== undefined && x.supplierId !== null && s.id !== undefined && s.id !== null) {
            return String(x.supplierId) === String(s.id);
        }
        return String(x.supplierName || '').trim() === String(s.name || '').trim();
    }

    function findSupplierIdxForSupply(x) {
        if (!x || !Array.isArray(suppliers)) return -1;
        if (x.supplierId !== undefined && x.supplierId !== null) {
            const idx = suppliers.findIndex(s => String(s.id) === String(x.supplierId));
            if (idx >= 0) return idx;
        }
        return suppliers.findIndex(s => String(s.name || '').trim() === String(x.supplierName || '').trim());
    }

    function syncClientBalance(c) {
        if (!c) return 0;
        const realSaldo = getClientRealSaldo(c);
        c.balance = Math.max(0, realSaldo);
        if (currentClient && String(currentClient.id) === String(c.id)) {
            currentClient.balance = c.balance;
        }
        return realSaldo;
    }

    function migrateDataIntegrity() {
        let changedClients = false, changedOrders = false, changedSuppliers = false, changedSupplies = false;
        const baseTs = Date.now();
        (clients || []).forEach((c, i) => {
            if (c.id === undefined || c.id === null) { c.id = baseTs + i; changedClients = true; }
            if (Array.isArray(c.directPayments)) {
                c.directPayments.forEach((dp, idx) => {
                    if (!dp.createdAt) { dp.createdAt = parseRuDateToTs(dp.date, (Number(c.id) || 0) + idx); changedClients = true; }
                });
            }
            if (Array.isArray(c.refundHistory)) {
                c.refundHistory.forEach((r, idx) => {
                    if (!r.createdAt) { r.createdAt = parseRuDateToTs(r.date, (Number(c.id) || 0) + idx); changedClients = true; }
                });
            }
        });
        (orders || []).forEach(o => {
            if (o.clientId === undefined || o.clientId === null) {
                const c = clients.find(cl => String(cl.name || '').trim() === String(o.clientName || '').trim());
                if (c) { o.clientId = c.id; changedOrders = true; }
            }
        });
        (suppliers || []).forEach((s, i) => {
            if (s.id === undefined || s.id === null) { s.id = baseTs + 1000 + i; changedSuppliers = true; }
            if (Array.isArray(s.directPayments)) {
                s.directPayments.forEach((dp, idx) => {
                    if (!dp.createdAt) { dp.createdAt = parseRuDateToTs(dp.date, (Number(s.id) || 0) + idx); changedSuppliers = true; }
                });
            }
            if (Array.isArray(s.refundHistory)) {
                s.refundHistory.forEach((r, idx) => {
                    if (!r.createdAt) { r.createdAt = parseRuDateToTs(r.date, (Number(s.id) || 0) + idx); changedSuppliers = true; }
                });
            }
        });
        (supplies || []).forEach(x => {
            if (x.supplierId === undefined || x.supplierId === null) {
                const s = suppliers.find(sp => String(sp.name || '').trim() === String(x.supplierName || '').trim());
                if (s) { x.supplierId = s.id; changedSupplies = true; }
            }
        });
        if (changedClients) safeStorageSet('b2b_clients', clients);
        if (changedOrders) safeStorageSet('b2b_orders', orders);
        if (changedSuppliers) safeStorageSet('b2b_suppliers', suppliers);
        if (changedSupplies) safeStorageSet('b2b_supplies', supplies);
    }

          function getAvailableStock(sku) {
        const prod = products.find(p => p.sku === sku);
        if (!prod) return 0;
        const now = Date.now();
        const reservedQty = orders
            .filter(o => o && !o.isShipped && o.status !== 'deleted' && o.status !== 'cancelled' && ((o.status === 'reserved' && o.expiresAt > now) || o.status === 'paid'))
            .reduce((sum, o) => {
                const matches = (o.items || []).filter(i => String(i.sku).trim() === String(sku).trim());
                return sum + matches.reduce((s, item) => s + (item.stockQty !== undefined ? Number(item.stockQty) : Number(item.qty)), 0);
            }, 0);
        return Math.max(0, (Number(prod.stock) || 0) - reservedQty);
    }

    function deductOrderStockOnce(order) {
        if (!order || order.stockDeducted) return false;
        (order.items || []).forEach(item => {
            const qty = Number(item.qty) || 0;
            const prod = products.find(p => String(p.sku || '').trim().toLowerCase() === String(item.sku || '').trim().toLowerCase());
            if (prod && !isServiceProduct(prod)) {
                prod.stock = Math.max(0, (Number(prod.stock) || 0) - qty);
            }
            // При фактической отгрузке позиция целиком уходит со склада (включая ранее бывшие «под заказ»).
            item.stockQty = qty;
            item.preorderQty = 0;
        });
        order.hasPreorder = false;
        order.stockDeducted = true;
        safeStorageSet('b2b_products', products);
        return true;
    }

    var _shipOrderModalState = window._shipOrderModalState || null;

    function getAvailableSupplyBatchesForSku(sku, excludeOrderId) {
        const key = String(sku || '').trim().toLowerCase();
        if (!key) return [];
        const usedMap = {};
        (orders || []).forEach(o => {
            if (!o || o.id === excludeOrderId || o.status === 'deleted' || !o.isShipped) return;
            (o.items || []).forEach(it => {
                if (String(it.sku || '').trim().toLowerCase() !== key) return;
                if (!Array.isArray(it.batchAllocations)) return;
                it.batchAllocations.forEach(a => {
                    const sid = String(a.supplyId);
                    usedMap[sid] = (usedMap[sid] || 0) + (Number(a.qty) || 0);
                });
            });
        });
        const recSupplies = (supplies || [])
            .filter(s => s && s.status === 'received')
            .slice()
            .sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0)); // FIFO: старые приходы первыми

        const batches = [];
        recSupplies.forEach(s => {
            const matchItems = (s.items || []).filter(it => String(it.sku || '').trim().toLowerCase() === key);
            if (matchItems.length === 0) return;
            const receivedQty = matchItems.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
            if (receivedQty <= 0) return;
            const shippedQty = usedMap[String(s.id)] || 0;
            const remainingQty = Math.max(0, receivedQty - shippedQty);
            batches.push({
                supplyId: s.id,
                docNum: s.docNum || String(s.id),
                gtdNum: s.gtdNum || '',
                date: s.receivedAt || s.date || '',
                supplierName: s.supplierName || '',
                cost: Number(matchItems[0].cost) || 0,
                receivedQty,
                shippedQty,
                remainingQty
            });
        });
        return batches;
    }

    function ensureShipOrderBatchModal() {
        let modal = document.getElementById('shipOrderBatchModal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'shipOrderBatchModal';
        modal.className = 'modal';
        modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:10050; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
        modal.innerHTML =
            '<div class="modal-content" style="display:flex; flex-direction:column; background:#fff; border-radius:14px; overflow:hidden; box-shadow:0 25px 50px -12px rgba(15,23,42,0.28);">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; padding:0 0 12px 0; border-bottom:1px solid #e2e8f0; margin-bottom:14px;">' +
                    '<h3 id="shipOrderModalTitle" style="margin:0; font-size:18px; color:#0f172a;">🚚 Отгрузка заказа</h3>' +
                    '<button type="button" class="btn btn-outline crm-btn-sm" onclick="closeShipOrderModal()" style="padding:4px 10px;">✕</button>' +
                '</div>' +
                '<div id="shipOrderModalBody" style="overflow:hidden; flex:1 1 auto; min-height:0; display:flex; flex-direction:column;"></div>' +
                '<div style="display:flex; justify-content:space-between; align-items:center; gap:12px; padding:12px 0 0 0; margin-top:12px; border-top:1px solid #e2e8f0; flex-wrap:wrap;">' +
                    '<span id="shipOrderModalHint" style="font-size:12.5px; color:#475569;"></span>' +
                    '<div style="display:flex; gap:8px;">' +
                        '<button type="button" class="btn btn-outline" onclick="closeShipOrderModal()">Отмена</button>' +
                        '<button type="button" class="btn btn-primary" id="confirmShipOrderBtn" onclick="confirmShipOrderWithBatches()">Подтвердить отгрузку</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
        document.body.appendChild(modal);
        return modal;
    }

    function closeShipOrderModal() {
        const modal = document.getElementById('shipOrderBatchModal');
        if (modal) modal.style.display = 'none';
        _shipOrderModalState = null;
    }

    function formatBatchOptionLabel(b) {
        const gtd = b.gtdNum ? `ГТД: ${b.gtdNum}` : 'ГТД: —';
        const dt = b.date ? String(b.date).split(',')[0] : '';
        return `Приход №${b.docNum} • ${gtd} • ост: ${b.remainingQty}${dt ? ' • ' + dt : ''}${b.supplierName ? ' (' + b.supplierName + ')' : ''}`;
    }

    function renderShipOrderModalBody() {
        const st = _shipOrderModalState;
        if (!st) return;
        const order = orders.find(o => o.id === st.orderId);
        if (!order) return;
        const body = document.getElementById('shipOrderModalBody');
        if (!body) return;

        const isPaid = order.status === 'paid';
        const warnBanner = isPaid
            ? `<div style="padding:10px 14px; border-radius:8px; background:#ecfdf5; border:1px solid #a7f3d0; color:#065f46; font-size:13px; margin-bottom:14px;">✓ Счёт № <strong>${escapeHtml(order.invoiceNum)}</strong> оплачен. Выберите, с какого прихода (и с каким номером ГТД) списать каждую позицию.</div>`
            : `<div style="padding:10px 14px; border-radius:8px; background:#fffbeb; border:1px solid #fde68a; color:#92400e; font-size:13px; margin-bottom:14px;">⚠️ <strong>Внимание:</strong> счёт № <strong>${escapeHtml(order.invoiceNum)}</strong> ещё НЕ ОПЛАЧЕН! Товар будет отгружен с пометкой «Не оплачен», а остатки спишутся с выбранных приходов.</div>`;

        const rowsHtml = st.rows.map((row, rIdx) => {
            const availBatches = row.batches.filter(b => b.remainingQty > 0);
            let allocHtml = '';
            if (availBatches.length === 0) {
                allocHtml = `<span style="font-size:12px; color:#64748b;">Нет доступных приходов с остатком (списание из общего остатка)</span>`;
            } else {
                const linesHtml = row.allocs.map((al, aIdx) => {
                    const opts = availBatches.map(b =>
                        `<option value="${escapeHtml(String(b.supplyId))}" ${String(al.supplyId) === String(b.supplyId) ? 'selected' : ''}>${escapeHtml(formatBatchOptionLabel(b))}</option>`
                    ).join('');
                    const rmBtn = row.allocs.length > 1
                        ? `<button type="button" class="btn btn-outline crm-btn-sm" onclick="removeShipBatchLine(${rIdx}, ${aIdx})" title="Убрать строку" style="padding:2px 7px; color:#dc2626;">✕</button>`
                        : '';
                    return `<div style="display:flex; gap:6px; align-items:center; margin-bottom:${aIdx < row.allocs.length - 1 ? '6px' : '0'};">` +
                        `<select onchange="updateShipBatchSelect(${rIdx}, ${aIdx}, this.value)" style="flex:1 1 auto; min-width:260px; font-size:12.5px; padding:5px 8px; border:1px solid #cbd5e1; border-radius:6px; background:#fff;">${opts}</select>` +
                        (row.allocs.length > 1
                            ? `<input type="number" min="0" value="${al.qty}" onchange="updateShipBatchQty(${rIdx}, ${aIdx}, this.value)" style="width:74px; text-align:center; padding:5px 6px; border:1px solid #cbd5e1; border-radius:6px; font-size:12.5px;">`
                            : '') +
                        rmBtn +
                    `</div>`;
                }).join('');

                const assigned = row.allocs.reduce((s, a) => s + (Number(a.qty) || 0), 0);
                const selectedBatch = availBatches.find(b => String(b.supplyId) === String(row.allocs[0]?.supplyId));
                const shortSingle = row.allocs.length === 1 && selectedBatch && selectedBatch.remainingQty < row.needQty;
                const statusBadge = row.allocs.length > 1
                    ? (assigned === row.needQty
                        ? `<span style="font-size:11px; color:#059669; font-weight:600;">✓ Распределено: ${assigned}/${row.needQty}</span>`
                        : `<span style="font-size:11px; color:#d97706; font-weight:600;">⚠ Распределено: ${assigned}/${row.needQty}</span>`)
                    : (shortSingle
                        ? `<span style="font-size:11px; color:#d97706; font-weight:600;">В выбранном приходе только ${selectedBatch.remainingQty} из ${row.needQty} — разбейте на несколько партий</span>`
                        : '');
                const splitBtn = availBatches.length > 1
                    ? `<button type="button" class="btn btn-outline crm-btn-sm" onclick="addShipBatchLine(${rIdx})" style="font-size:11px; padding:2px 8px;">+ Разбить по партиям</button>`
                    : '';
                allocHtml = linesHtml +
                    ((statusBadge || splitBtn)
                        ? `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:5px; flex-wrap:wrap;">${statusBadge}<span></span>${splitBtn}</div>`
                        : '');
            }

            return `<tr>` +
                `<td style="vertical-align:top; max-width:320px; padding:10px 12px;">` +
                    `<strong style="display:block; color:#0f172a; font-size:13px;">${escapeHtml(row.sku)}</strong>` +
                    `<div title="${escapeHtml(row.name)}" style="font-size:11.5px; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:310px; margin-top:2px; cursor:help;">${escapeHtml(row.name)}</div>` +
                `</td>` +
                `<td style="vertical-align:top; text-align:center; white-space:nowrap; font-weight:600; padding:10px 12px;">${row.needQty} ${escapeHtml(row.unit)}</td>` +
                `<td style="vertical-align:top; width:55%; padding:10px 12px;">${allocHtml}</td>` +
            `</tr>`;
        }).join('');

        const _cli = findClientForOrder(order);
        const _disc = _cli ? (Number(_cli.discount) || 0) : (Number(order.discount) || 0);
        const _delay = _cli ? (Number(_cli.delayDays) || 0) : 0;
        const _rate = Number(order.rate) || ((Number(settings.eurRate) || 1) * (1 + (Number(settings.rateMarkup) || 0) / 100));
        const _payInfo = getOrderPaidInfo(order);
        let _sumBynNoVat = 0, _sumEur = 0, _totalWeight = 0;
        (order.items || []).forEach(it => {
            const q = Number(it.qty) || 0;
            const pByn = Number(it.price) || 0;
            _sumBynNoVat += pByn * q;
            const baseEur = it.baseEur !== undefined ? Number(it.baseEur) : 0;
            const discEur = baseEur > 0 ? +(baseEur * (1 - _disc / 100)).toFixed(3) : (_rate > 0 ? +((pByn * 1.2) / _rate).toFixed(3) : 0);
            _sumEur += discEur * q;
            const prod = (products || []).find(p => String(p.sku || '').trim() === String(it.sku || '').trim());
            _totalWeight += (prod ? (parseFloat(String(prod.weight || '').replace(',', '.')) || 0) : 0) * q;
        });
        _sumBynNoVat = +_sumBynNoVat.toFixed(2);
        const _vatSum = +(_sumBynNoVat * 0.20).toFixed(2);
        const _totalWithVat = +(_sumBynNoVat + _vatSum).toFixed(2);

        const _metaHeaderCard =
            `<div style="display:grid; grid-template-columns: 1.55fr 1fr; gap:18px; align-items:stretch; background:#f8fafd; border:1px solid #e2e8f0; border-radius:12px; padding:14px 18px; margin-bottom:14px;">` +
                `<div style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">` +
                    `<div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px 24px; font-size:13.5px; color:#334155;">` +
                        `<div><span style="color:#64748b;">Продавец:</span> <strong>${escapeHtml(settings.companyName || '—')}</strong></div>` +
                        `<div><span style="color:#64748b;">Покупатель:</span> <strong>${escapeHtml(order.clientName || '—')}</strong></div>` +
                        `<div><span style="color:#64748b;">УНП:</span> <strong>${escapeHtml(settings.unp || '—')}</strong></div>` +
                        `<div><span style="color:#64748b;">УНП:</span> <strong>${escapeHtml((_cli && _cli.unp) || '—')}</strong></div>` +
                        `<div><span style="color:#64748b;">Дата док.:</span> <strong>${escapeHtml(order.date || '—')}</strong></div>` +
                        `<div><span style="color:#64748b;">Отсрочка / Скидка:</span> <strong>${_delay} дн. / ${_disc}%</strong></div>` +
                    `</div>` +
                    `<div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap; padding-top:6px; border-top:1px solid #e2e8f0;">` +
                        `<span style="display:inline-flex; align-items:center; gap:6px; font-size:12.5px; background:#fff; border:1px solid #cbd5e1; border-radius:8px; padding:5px 10px;">` +
                            `<span style="color:#2C2C2C; font-weight:600;">Курс EUR/BYN:</span> <strong>${_rate.toFixed(4)}</strong>` +
                        `</span>` +
                        `<div style="display:flex; align-items:center; gap:8px; flex:1 1 220px;">` +
                            `<label for="shipOrderTtnInput" style="font-size:12.5px; font-weight:600; color:#334155; white-space:nowrap;">№ отгрузки / ТТН:</label>` +
                            `<input type="text" id="shipOrderTtnInput" value="${escapeHtml(st.ttn || '')}" oninput="if(_shipOrderModalState)_shipOrderModalState.ttn=this.value;" placeholder="Например: ТТН №123456" style="flex:1 1 auto; max-width:240px; padding:5px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; background:#fff;">` +
                        `</div>` +
                        `<div style="display:flex; align-items:center; gap:8px;">` +
                            `<label for="shipOrderDateInput" style="font-size:12.5px; font-weight:600; color:#334155; white-space:nowrap;">Дата отгрузки:</label>` +
                            `<input type="date" id="shipOrderDateInput" value="${escapeHtml(st.shipDate || _todayIsoDate())}" oninput="if(_shipOrderModalState)_shipOrderModalState.shipDate=this.value;" style="padding:5px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; background:#fff;">` +
                        `</div>` +
                    `</div>` +
                `</div>` +
                `<div style="background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:10px 14px; display:flex; flex-direction:column; gap:4px; font-size:13px;">` +
                    `<div style="display:flex; justify-content:space-between;"><span style="color:#64748b;">Сумма EUR (с НДС):</span><strong>${_sumEur.toFixed(2)} EUR</strong></div>` +
                    `<div style="display:flex; justify-content:space-between;"><span style="color:#64748b;">Сумма BYN (без НДС):</span><strong>${_sumBynNoVat.toFixed(2)}${BYN_ICON}</strong></div>` +
                    `<div style="display:flex; justify-content:space-between;"><span style="color:#64748b;">НДС (20%):</span><strong>${_vatSum.toFixed(2)}${BYN_ICON}</strong></div>` +
                    `<div style="display:flex; justify-content:space-between; font-size:14.5px; padding-top:4px; margin-top:2px; border-top:1px solid #f1f5f9;"><strong>Всего с НДС:</strong><strong style="color:#2C2C2C;">${_totalWithVat.toFixed(2)}${BYN_ICON}</strong></div>` +
                    `<div style="display:flex; justify-content:space-between; font-size:12.5px;"><span style="color:#64748b;">Оплачено / Остаток:</span><span><strong style="color:#059669;">${_payInfo.paid.toFixed(2)}</strong> / <strong style="color:${_payInfo.left > 0.009 ? '#dc2626' : '#059669'};">${_payInfo.left.toFixed(2)}${BYN_ICON}</strong></span></div>` +
                    `<div style="display:flex; justify-content:space-between; font-size:12px;"><span style="color:#64748b;">Общий вес:</span><span style="color:#475569;">${_totalWeight.toFixed(2)} кг</span></div>` +
                `</div>` +
            `</div>`;

        body.innerHTML = warnBanner + _metaHeaderCard +
            `<div style="flex:1 1 auto; min-height:220px; overflow-y:auto; overflow-x:auto; border:1px solid #e2e8f0; border-radius:10px;">` +
                `<table style="width:100%; border-collapse:collapse;">` +
                    `<thead><tr>` +
                        `<th style="text-align:left; padding:10px 12px; background:#f8fafc; border-bottom:1px solid #e2e8f0;">Артикул / Наименование</th>` +
                        `<th style="text-align:center; padding:10px 12px; background:#f8fafc; border-bottom:1px solid #e2e8f0; width:130px;">Отгрузить</th>` +
                        `<th style="text-align:left; padding:10px 12px; background:#f8fafc; border-bottom:1px solid #e2e8f0;">С какого прихода / № ГТД</th>` +
                    `</tr></thead>` +
                    `<tbody>${rowsHtml}</tbody>` +
                `</table>` +
            `</div>`;

        const hintEl = document.getElementById('shipOrderModalHint');
        if (hintEl) {
            const withBatches = st.rows.filter(r => r.batches.some(b => b.remainingQty > 0)).length;
            hintEl.textContent = withBatches > 0
                ? `Автоматически подставлены самые ранние приходы (FIFO) для ${withBatches} из ${st.rows.length} поз.`
                : 'По этим артикулам пока нет оприходованных партий — остатки спишутся общим количеством.';
        }
    }

    function updateShipBatchSelect(rIdx, aIdx, supplyId) {
        const st = _shipOrderModalState;
        if (!st || !st.rows[rIdx] || !st.rows[rIdx].allocs[aIdx]) return;
        st.rows[rIdx].allocs[aIdx].supplyId = supplyId;
        renderShipOrderModalBody();
    }

    function updateShipBatchQty(rIdx, aIdx, val) {
        const st = _shipOrderModalState;
        if (!st || !st.rows[rIdx] || !st.rows[rIdx].allocs[aIdx]) return;
        st.rows[rIdx].allocs[aIdx].qty = Math.max(0, parseInt(val, 10) || 0);
        renderShipOrderModalBody();
    }

    function addShipBatchLine(rIdx) {
        const st = _shipOrderModalState;
        if (!st || !st.rows[rIdx]) return;
        const row = st.rows[rIdx];
        const availBatches = row.batches.filter(b => b.remainingQty > 0);
        if (availBatches.length === 0) return;
        const usedIds = new Set(row.allocs.map(a => String(a.supplyId)));
        const nextBatch = availBatches.find(b => !usedIds.has(String(b.supplyId))) || availBatches[0];
        const firstBatch = availBatches.find(b => String(b.supplyId) === String(row.allocs[0]?.supplyId));
        if (row.allocs.length === 1 && firstBatch && firstBatch.remainingQty < row.needQty) {
            const firstQty = firstBatch.remainingQty;
            row.allocs[0].qty = firstQty;
            const rem = Math.max(0, row.needQty - firstQty);
            row.allocs.push({ supplyId: String(nextBatch.supplyId), qty: Math.min(rem, nextBatch.remainingQty) });
        } else {
            const assigned = row.allocs.reduce((s, a) => s + (Number(a.qty) || 0), 0);
            const rem = Math.max(0, row.needQty - assigned);
            row.allocs.push({ supplyId: String(nextBatch.supplyId), qty: rem });
        }
        renderShipOrderModalBody();
    }

    function removeShipBatchLine(rIdx, aIdx) {
        const st = _shipOrderModalState;
        if (!st || !st.rows[rIdx] || rowLengthCheck(st.rows[rIdx].allocs) <= 1) return;
        st.rows[rIdx].allocs.splice(aIdx, 1);
        if (st.rows[rIdx].allocs.length === 1) {
            st.rows[rIdx].allocs[0].qty = st.rows[rIdx].needQty;
        }
        renderShipOrderModalBody();
    }

    function rowLengthCheck(arr) { return Array.isArray(arr) ? arr.length : 0; }

    function confirmShipOrderWithBatches() {
        const st = _shipOrderModalState;
        if (!st) return;
        const order = orders.find(o => o.id === st.orderId);
        if (!order || order.isShipped) { closeShipOrderModal(); return; }

        // Validate split allocations and batch remainders
        const usedPerSupplySku = {};
        for (const row of st.rows) {
            const availBatches = row.batches.filter(b => b.remainingQty > 0);
            const receivedAvail = availBatches.reduce((s, b) => s + (Number(b.remainingQty) || 0), 0);
            if (row.needQty > 0 && receivedAvail < row.needQty) {
                showNotice(`По артикулу ${row.sku} оприходовано только ${receivedAvail} из ${row.needQty} ${row.unit}. Сначала поставьте товар на приход в разделе «Поставки».`, 'Товар ещё не на приходе', '⛔');
                return;
            }
            if (availBatches.length === 0) continue;
            const sumAlloc = row.allocs.reduce((s, a) => s + (Number(a.qty) || 0), 0);
            if (sumAlloc !== row.needQty) {
                showNotice(`По артикулу ${row.sku} распределено ${sumAlloc} из ${row.needQty} ${row.unit}. Сумма по партиям должна точно совпадать с количеством отгрузки.`, 'Проверьте распределение', '⚠️');
                return;
            }
            for (const al of row.allocs) {
                const q = Number(al.qty) || 0;
                if (q <= 0) continue;
                const b = availBatches.find(x => String(x.supplyId) === String(al.supplyId));
                if (!b) continue;
                const uKey = `${String(b.supplyId)}::${row.sku.toLowerCase()}`;
                usedPerSupplySku[uKey] = (usedPerSupplySku[uKey] || 0) + q;
                if (usedPerSupplySku[uKey] > b.remainingQty) {
                    showNotice(`По артикулу ${row.sku} в приходе №${b.docNum}${b.gtdNum ? ' (ГТД: ' + b.gtdNum + ')' : ''} доступно только ${b.remainingQty} ${row.unit}, а указано ${usedPerSupplySku[uKey]}. Разбейте отгрузку по нескольким партиям.`, 'Недостаточно в партии', '⚠️');
                    return;
                }
            }
        }

        // Persist batchAllocations on each order item
        const gtdSet = new Set();
        st.rows.forEach(row => {
            const it = order.items[row.itemIdx];
            if (!it) return;
            const availBatches = row.batches.filter(b => b.remainingQty > 0);
            if (availBatches.length === 0) return;
            it.batchAllocations = row.allocs
                .filter(al => (Number(al.qty) || 0) > 0)
                .map(al => {
                    const b = availBatches.find(x => String(x.supplyId) === String(al.supplyId));
                    if (!b) return null;
                    if (b.gtdNum) gtdSet.add(b.gtdNum);
                    return {
                        supplyId: b.supplyId,
                        docNum: b.docNum,
                        gtdNum: b.gtdNum || '',
                        date: b.date || '',
                        supplierName: b.supplierName || '',
                        cost: b.cost || 0,
                        qty: Number(al.qty) || 0
                    };
                })
                .filter(Boolean);
        });
        order.gtdSummary = Array.from(gtdSet).join(', ');

        const ttnVal = String(document.getElementById('shipOrderTtnInput')?.value ?? st.ttn ?? '').trim();
        const shipDateIso = String(document.getElementById('shipOrderDateInput')?.value ?? st.shipDate ?? '').trim();
        const shipDateRu = _isoDateToRu(shipDateIso);
        if (!ttnVal || !shipDateRu) {
            showNotice('Чтобы подтвердить отгрузку и списать товар со склада, укажите «№ отгрузки / ТТН» и «Дата отгрузки».', 'Укажите номер и дату накладной', '⚠️');
            return;
        }
        const deductedNow = deductOrderStockOnce(order);
        order.isShipped = true;
        order.shippedAt = shipDateRu || new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        if (ttnVal) order.ttnNumber = ttnVal;

        safeStorageSet('b2b_orders', orders);
        closeShipOrderModal();
        renderOrdersTable();
        renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (window.crmUpdateStats) window.crmUpdateStats();

        const gtdNote = order.gtdSummary ? ` Списано по ГТД: ${order.gtdSummary}.` : '';
        const note = deductedNow ? ' Складские остатки списаны.' : '';
        showNotice(`Заказ № ${order.invoiceNum} переведен в статус «Отгружен».${note}${gtdNote}`, 'Отгрузка оформлена', '🚚');
    }

    async function shipOrder(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order || order.isShipped) return;

        // Запрещаем отгрузку, пока товар не поставлен на приход (status === 'received')
        const missingLines = [];
        (order.items || []).forEach(it => {
            const needQty = Number(it.qty) || 0;
            if (needQty <= 0) return;
            const skuKey = String(it.sku || '').trim().toLowerCase();
            const batches = getAvailableSupplyBatchesForSku(it.sku, order.id);
            const receivedAvail = batches.reduce((s, b) => s + (Number(b.remainingQty) || 0), 0);
            if (receivedAvail < needQty) {
                const inTransitQty = (supplies || [])
                    .filter(s => s && s.status === 'in_transit')
                    .reduce((sum, s) => {
                        const m = { qty: (s.items || []).filter(x => String(x.sku || '').trim().toLowerCase() === skuKey).reduce((ss, x) => ss + (Number(x.qty) || 0), 0) };
                        return sum + (m ? (Number(m.qty) || 0) : 0);
                    }, 0);
                const u = it.unit || 'шт.';
                missingLines.push(`• ${it.sku}: нужно ${needQty} ${u}, оприходовано свободно: ${receivedAvail} ${u}${inTransitQty > 0 ? ` (в пути: ${inTransitQty} ${u})` : ''}`);
            }
        });
        if (missingLines.length > 0) {
            showNotice(
                `Нельзя отгрузить накладную № ${order.invoiceNum}, пока товар не поставлен на приход:\n\n${missingLines.join('\n')}\n\nСначала оприходуйте поставку в разделе «Поставки».`,
                'Товар ещё не на приходе',
                '⛔'
            );
            return;
        }

        const rows = (order.items || []).map((it, itemIdx) => {
            const needQty = Number(it.qty) || 0;
            const batches = getAvailableSupplyBatchesForSku(it.sku, order.id);
            const availBatches = batches.filter(b => b.remainingQty > 0);
            let defaultBatch = availBatches.find(b => b.remainingQty >= needQty) || availBatches[0] || null;
            return {
                itemIdx,
                sku: String(it.sku || ''),
                name: String(it.name || ''),
                unit: String(it.unit || 'шт.'),
                needQty,
                batches,
                allocs: defaultBatch ? [{ supplyId: String(defaultBatch.supplyId), qty: needQty }] : []
            };
        });

        _shipOrderModalState = {
            orderId: order.id,
            ttn: order.ttnNumber || '',
            shipDate: _ruDateToIso(order.shippedAt || order.date || '') || _todayIsoDate(),
            rows
        };

        const modal = ensureShipOrderBatchModal();
        const title = document.getElementById('shipOrderModalTitle');
        if (title) title.textContent = `🚚 Отгрузка заказа № ${order.invoiceNum}`;
        renderShipOrderModalBody();
        modal.style.display = 'flex';
    }



    function applyBuyerSessionUI(found) {
        currentClient = found;
        const savedCart = safeStorageGet(`b2b_cart_${found.id}`, {});
        cart = (savedCart && typeof savedCart === 'object' && !Array.isArray(savedCart)) ? savedCart : {};
        document.getElementById('loginBox').classList.add('hidden');
        document.getElementById('catalogBox').classList.remove('hidden');
        document.getElementById('clientNameDisplay').textContent = currentClient.name;
        document.getElementById('clientDiscountDisplay').textContent = `Ваша скидка: ${currentClient.discount}%`;

        const delayOption = document.querySelector('#paymentTerm option[value="delay"]');
        if (delayOption) {
            delayOption.textContent = currentClient.delayDays > 0 ? `Отсрочка платежа (${currentClient.delayDays} дн.)` : `Отсрочка платежа (недоступна по договору)`;
            delayOption.disabled = currentClient.delayDays === 0;
        }
        document.getElementById('paymentTerm').value = 'prepay';

        populateCategories(); renderCatalog(true); updateCart(); renderBuyerOrders();
        const dashboard = document.getElementById('crmBuyerDashboard');
        if (dashboard) dashboard.style.display = 'flex';
        if (window.crmUpdateStats) window.crmUpdateStats();
        if (window.crmNavigate) window.crmNavigate('buyer-home');
    }

    function autoExpireReserves(silent) {
        if (!Array.isArray(orders) || orders.length === 0) return 0;
        const now = Date.now();
        let expiredCount = 0;
        let stockChanged = false;
        const stamp = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

        orders.forEach(o => {
            if (!o || o.status !== 'reserved' || o.isShipped) return;
            const itemsArr = Array.isArray(o.items) ? o.items : [];
            const totalSt = itemsArr.reduce((s, i) => s + (i.stockQty !== undefined ? Number(i.stockQty) : Number(i.qty || 0)), 0);
            if (o.hasPreorder && totalSt === 0) return;
            const expT = Number(o.expiresAt);
            if (isNaN(expT) || expT <= 0 || expT > now) return;
            if (typeof getOrderPaidInfo === 'function' && getOrderPaidInfo(o).paid > 0) return;

            if (o.stockDeducted) {
                itemsArr.forEach(item => {
                    const prod = products.find(p => p.sku === item.sku);
                    if (prod) {
                        const qtyToRestore = item.stockQty !== undefined ? Number(item.stockQty) : Number(item.qty || 0);
                        prod.stock = (Number(prod.stock) || 0) + qtyToRestore;
                        stockChanged = true;
                    }
                });
                o.stockDeducted = false;
            }

            o.status = 'cancelled';
            o.autoExpired = true;
            o.cancelReason = 'Автоснятие резерва';
            o.cancelledAt = stamp;
            expiredCount++;
        });

        if (expiredCount > 0) {
            if (stockChanged) safeStorageSet('b2b_products', products);
            safeStorageSet('b2b_orders', orders);
            if (!silent && typeof showNotice === 'function') {
                showNotice(`Срок истёк: автоматически снято ${expiredCount} резерв(ов). Товар возвращён на склад.`, 'Автоснятие резерва', '🔄');
            }
        }
        return expiredCount;
    }

    function init() {
        migrateDataIntegrity();
        const autoExpiredOnLoad = autoExpireReserves(true);
        migrateDataIntegrity();
        applySettingsToUI();
        renderClientsTable();
        renderOrdersTable();
        populateCategories();
        const savedBuyerId = sessionStorage.getItem('b2b_buyer_id');
        if (savedBuyerId) {
            const found = clients.find(c => String(c.id) === String(savedBuyerId));
            if (found) applyBuyerSessionUI(found);
        }
        fetchNbrbRate(false);
        if (autoExpiredOnLoad > 0 && typeof showNotice === 'function') {
            setTimeout(() => {
                showNotice(`Срок истёк: автоматически снято ${autoExpiredOnLoad} резерв(ов). Товар возвращён в свободную продажу.`, 'Автоснятие резерва', '🔄');
            }, 400);
        }
        if (!window._crmAutoExpireTimer) {
            window._crmAutoExpireTimer = setInterval(() => {
                const cnt = autoExpireReserves(false);
                if (cnt > 0) {
                    if (typeof renderOrdersTable === 'function') renderOrdersTable();
                    if (typeof renderBuyerOrders === 'function') renderBuyerOrders();
                    if (typeof renderBuyerReserves === 'function') renderBuyerReserves();
                    if (typeof renderCatalog === 'function') renderCatalog(false);
                    if (typeof renderAdminProducts === 'function') renderAdminProducts();
                    if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
                    if (typeof renderClientsTable === 'function') renderClientsTable();
                    if (window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined && typeof renderClientCard === 'function') renderClientCard();
                    if (window.crmUpdateStats) window.crmUpdateStats();
                }
            }, 60000);
        }
    }

    async function fetchJsonWithTimeout(url, timeoutMs = 6000) {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
        try {
            const resp = await fetch(url, { signal: ctrl ? ctrl.signal : undefined, cache: 'no-store' });
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            return await resp.json();
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    async function fetchNbrbRate(manualAlert) {
        const nbrbUrl = 'https://api.nbrb.by/exrates/rates/EUR?parammode=2';
        const nbrbAltUrl = 'https://api.nbrb.by/exrates/rates/451';
        const sources = [
            {
                name: 'НБРБ',
                run: async () => {
                    const d = await fetchJsonWithTimeout(nbrbUrl);
                    const val = Number(d && d.Cur_OfficialRate);
                    const scale = Number((d && d.Cur_Scale) || 1);
                    if (!(val > 0)) throw new Error('Некорректный ответ НБРБ');
                    return { rate: +(val / scale).toFixed(4), date: (d && d.Date ? String(d.Date).slice(0, 10) : '') };
                }
            },
            {
                name: 'НБРБ (ID 451)',
                run: async () => {
                    const d = await fetchJsonWithTimeout(nbrbAltUrl);
                    const val = Number(d && d.Cur_OfficialRate);
                    const scale = Number((d && d.Cur_Scale) || 1);
                    if (!(val > 0)) throw new Error('Некорректный ответ НБРБ (451)');
                    return { rate: +(val / scale).toFixed(4), date: (d && d.Date ? String(d.Date).slice(0, 10) : '') };
                }
            },
            {
                name: 'НБРБ (через CORS-прокси)',
                run: async () => {
                    const d = await fetchJsonWithTimeout('https://api.allorigins.win/raw?url=' + encodeURIComponent(nbrbUrl), 8000);
                    const val = Number(d && d.Cur_OfficialRate);
                    const scale = Number((d && d.Cur_Scale) || 1);
                    if (!(val > 0)) throw new Error('Прокси не вернул курс НБРБ');
                    return { rate: +(val / scale).toFixed(4), date: (d && d.Date ? String(d.Date).slice(0, 10) : '') };
                }
            },
            {
                name: 'open.er-api.com (резерв)',
                run: async () => {
                    const d = await fetchJsonWithTimeout('https://open.er-api.com/v6/latest/EUR', 7000);
                    const val = Number(d && d.rates && d.rates.BYN);
                    if (!(val > 0)) throw new Error('Нет курса BYN в ответе open.er-api.com');
                    return { rate: +val.toFixed(4), date: new Date().toISOString().slice(0, 10) };
                }
            }
        ];

        const btn = document.querySelector('button[onclick="fetchNbrbRate(true)"]');
        const prevBtnText = btn ? btn.textContent : '';
        if (manualAlert && btn) { btn.disabled = true; btn.textContent = '⏳ Обновление…'; }

        const errors = [];
        try {
            for (const s of sources) {
                try {
                    const res = await s.run();
                    settings.eurRate = res.rate;
                    settings.eurRateSource = s.name;
                    settings.eurRateDate = res.date || new Date().toISOString().slice(0, 10);
                    try {
                        const rubD = await fetchJsonWithTimeout('https://api.nbrb.by/exrates/rates/RUB?parammode=2', 5000);
                        const rubVal = Number(rubD && rubD.Cur_OfficialRate);
                        const rubScale = Number((rubD && rubD.Cur_Scale) || 100);
                        if (rubVal > 0) settings.rubRate = +(rubVal / rubScale).toFixed(4);
                    } catch (_e) {}
                    safeStorageSet('b2b_settings', settings);
                    applySettingsToUI();
                    if (currentClient) { renderCatalog(false); updateCart(); }
                    if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
                    if (window.crmUpdateStats) window.crmUpdateStats();
                    if (manualAlert) {
                        const dateNote = settings.eurRateDate ? ` (на ${settings.eurRateDate})` : '';
                        showNotice(`Курс обновлён из источника «${s.name}»: 1 EUR = ${settings.eurRate.toFixed(4)} BYN${dateNote}.`, 'Курс обновлён', '💱');
                    }
                    return true;
                } catch (err) {
                    errors.push(`${s.name}: ${err && err.message ? err.message : 'ошибка сети'}`);
                }
            }
            if (manualAlert) {
                showNotice(
                    'Не удалось автоматически получить курс (ни напрямую с НБРБ, ни через резервные источники). Проверьте интернет/VPN или введите курс вручную в поле EUR НБРБ.',
                    'Ошибка получения курса',
                    '🌐'
                );
                console.warn('fetchNbrbRate errors:', errors);
            }
            return false;
        } finally {
            if (manualAlert && btn) { btn.disabled = false; btn.textContent = prevBtnText || '↻ НБРБ'; }
        }
    }

    function applySettingsToUI() {
        document.getElementById('headerCompanyName').textContent = settings.companyName;
        const effectiveRate = (settings.eurRate * (1 + (settings.rateMarkup || 0) / 100)).toFixed(4);
        const rateInfo = ` | Курс расчета: ${effectiveRate} BYN/EUR`;
        document.getElementById('headerPhone').textContent = (settings.phone ? `Тел: ${settings.phone}` : '') + rateInfo;

        const logoImg = document.getElementById('headerLogo');
        if (settings.logo) { logoImg.src = settings.logo; logoImg.style.display = 'block'; }
        else { logoImg.style.display = 'none'; }

        const sideBrandMark = document.querySelector('.crm-brand-mark');
        const sideBrandTitle = document.querySelector('.crm-brand strong');
        if (sideBrandMark) {
            sideBrandMark.innerHTML = settings.logo ? `<img src="${escapeHtml(settings.logo)}" alt="Лого">` : escapeHtml((settings.companyName || 'C').charAt(0).toUpperCase());
        }
        if (sideBrandTitle && settings.companyName) sideBrandTitle.textContent = settings.companyName;
        const sideBrandSub = document.querySelector('.crm-brand small');
        if (sideBrandSub) {
            sideBrandSub.textContent = settings.companyName || 'FURNOVA';
        }

        document.getElementById('adminCompanyName').value = settings.companyName;
        document.getElementById('adminPhone').value = settings.phone;
        if (document.getElementById('adminLegalAddress')) document.getElementById('adminLegalAddress').value = settings.legalAddress || '';
        if (document.getElementById('adminPostalAddress')) document.getElementById('adminPostalAddress').value = settings.postalAddress || '';
        ensureExtraBankAccountFields();
        if (document.getElementById('adminBankAccount')) document.getElementById('adminBankAccount').value = settings.bankAccount || '';
        if (document.getElementById('adminBankAccountEUR')) document.getElementById('adminBankAccountEUR').value = settings.bankAccountEUR || '';
        if (document.getElementById('adminBankAccountRUB')) document.getElementById('adminBankAccountRUB').value = settings.bankAccountRUB || '';
        if (document.getElementById('adminUnp')) document.getElementById('adminUnp').value = settings.unp || '';
        if (document.getElementById('adminWebsite')) document.getElementById('adminWebsite').value = settings.website || '';
        document.getElementById('adminMinOrder').value = settings.minOrder;
        ensureRubRateSettingsField();
        if (document.getElementById('adminEurRate')) document.getElementById('adminEurRate').value = settings.eurRate || 3.50;
        if (document.getElementById('adminRubRate')) document.getElementById('adminRubRate').value = settings.rubRate || 0.0360;
        if (document.getElementById('adminRateMarkup')) document.getElementById('adminRateMarkup').value = settings.rateMarkup ?? 3;
        const resInput = document.getElementById('adminReserveHours');
        if (document.getElementById('adminPreorderTerm')) document.getElementById('adminPreorderTerm').value = settings.preorderTerm || '10–14 раб. дн.';
        if (resInput) resInput.value = settings.reserveHours ?? 48;
        if (document.getElementById('adminPromoTitle')) document.getElementById('adminPromoTitle').value = settings.promoTitle ?? 'Специальные предложения для вас';
        if (document.getElementById('adminPromoText')) document.getElementById('adminPromoText').value = settings.promoText ?? 'Получите дополнительную скидку 5% при заказе от 500 руб.';
        const clearPromoBtn = document.getElementById('clearPromoImgBtn');
        if (clearPromoBtn) clearPromoBtn.style.display = settings.promoImage ? 'inline-block' : 'none';
        ensureSquareLogoSettingsField();
        const clearLogoBtn = document.getElementById('clearLogoBtn');
        if (clearLogoBtn) clearLogoBtn.style.display = settings.logo ? 'inline-block' : 'none';
        const clearSqBtn = document.getElementById('clearLogoSquareBtn');
        if (clearSqBtn) clearSqBtn.style.display = settings.logoSquare ? 'inline-block' : 'none';
        const mainPrev = document.getElementById('adminLogoPreview');
        if (mainPrev) {
            if (settings.logo) { mainPrev.src = settings.logo; mainPrev.style.display = 'block'; }
            else { mainPrev.style.display = 'none'; }
        }
        const sqPrev = document.getElementById('adminLogoSquarePreview');
        if (sqPrev) {
            if (settings.logoSquare) { sqPrev.src = settings.logoSquare; sqPrev.style.display = 'block'; }
            else { sqPrev.style.display = 'none'; }
        }
        const promoPrev = document.getElementById('adminPromoImagePreview');
        if (promoPrev) {
            if (settings.promoImage) { promoPrev.src = settings.promoImage; promoPrev.style.display = 'block'; }
            else { promoPrev.style.display = 'none'; }
        }

        updateRatePreview();
        const hintEl = document.getElementById('settingsSummaryHint');
        if (hintEl) hintEl.textContent = `(${settings.companyName} • Курс: ${effectiveRate} BYN)`;
        updateLastBackupHint();
    }

    function updateLastBackupHint() {
        const exportBtn = document.querySelector('button[onclick="exportAllDataBackup()"]');
        if (!exportBtn || !exportBtn.parentElement) return;
        let badge = document.getElementById('lastBackupHint');
        if (!badge) {
            badge = document.createElement('span');
            badge.id = 'lastBackupHint';
            badge.style.cssText = 'font-size:12px; color:var(--text-muted); align-self:center; margin-left:4px;';
            exportBtn.parentElement.appendChild(badge);
        }
        if (settings && settings.lastBackupAt) {
            const d = new Date(settings.lastBackupAt);
            const fmt = isNaN(d.getTime()) ? '' : d.toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
            badge.textContent = fmt ? `Последний бэкап: ${fmt}` : '';
        } else {
            badge.textContent = 'Бэкап ещё не создавался';
        }
    }

    function updateRatePreview() {
        const rate = parseFloat(document.getElementById('adminEurRate')?.value) || 0;
        const markup = parseFloat(document.getElementById('adminRateMarkup')?.value) || 0;
        const effective = (rate * (1 + markup / 100)).toFixed(4);
        const previewEl = document.getElementById('effectiveRatePreview');
        if (previewEl) previewEl.textContent = rate > 0 ? `= ${effective}` : '';
    }

    let isAdminAuth = sessionStorage.getItem('b2b_admin_auth') === 'true';

    async function switchMode(mode, targetPage = null) {
        if (mode === 'admin' && !isAdminAuth) {
            const pass = await showPrompt('Введите пароль администратора для доступа к настройкам:');
            if (!(await isValidAdminPass(pass))) {
                if (pass !== null) showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
                return false;
            }
            isAdminAuth = true;
            sessionStorage.setItem('b2b_admin_auth', 'true');
        }
        sessionStorage.setItem('b2b_active_mode', mode);
        document.getElementById('btnModeBuyer').classList.toggle('active', mode === 'buyer');
        document.getElementById('btnModeAdmin').classList.toggle('active', mode === 'admin');
        if (mode === 'buyer') {
            document.getElementById('buyerView').classList.remove('hidden');
            document.getElementById('adminView').classList.add('hidden');
            if (currentClient) { populateCategories(); renderCatalog(false); renderBuyerOrders(); }
        } else {
            document.getElementById('buyerView').classList.add('hidden');
            document.getElementById('adminView').classList.remove('hidden');
            if (typeof maybeRemindBackup === 'function') maybeRemindBackup();
        }
        if (window.crmSetMode) window.crmSetMode(mode, targetPage);
        return true;
    }

    async function loginBuyer() {
        const code = document.getElementById('accessCodeInput').value.trim();
        if (!code) return;
        const codeHash = await hashCode(code);
        const found = clients.find(c => c.codeHash ? c.codeHash === codeHash : c.code === code);
        if (!found) { showNotice('Неверный код доступа! Проверьте правильность ввода.', 'Ошибка входа', '🔑'); return; }
        sessionStorage.setItem('b2b_buyer_id', String(found.id));
        applyBuyerSessionUI(found);
        showToast(`Добро пожаловать, ${found.name}`, 'success');
    }

    function openChangeCodeModal() { document.getElementById('newPersonalCode1').value = ''; document.getElementById('newPersonalCode2').value = ''; document.getElementById('changeCodeModal').style.display = 'flex'; setTimeout(() => document.getElementById('newPersonalCode1').focus(), 50); }
    function closeChangeCodeModal() { document.getElementById('changeCodeModal').style.display = 'none'; }
    async function savePersonalCode() {
        const c1 = document.getElementById('newPersonalCode1').value.trim(), c2 = document.getElementById('newPersonalCode2').value.trim();
        if (c1.length < 4) { showNotice('Новый код должен содержать минимум 4 символа.', 'Слишком короткий код', '⚠️'); return; }
        if (c1 !== c2) { showNotice('Введенные коды не совпадают!', 'Ошибка', '⚠️'); return; }
        const newHash = await hashCode(c1);
        if (clients.some(c => c.id !== currentClient.id && (c.codeHash === newHash || c.code === c1))) { showNotice('Этот код недоступен, придумайте другую комбинацию.', 'Выберите другой код', '⚠️'); return; }
        const idx = clients.findIndex(c => c.id === currentClient.id);
        if (idx >= 0) { if (!clients[idx].defaultCode && clients[idx].code) clients[idx].defaultCode = String(clients[idx].code).trim(); clients[idx].codeHash = newHash; clients[idx].code = ''; currentClient = clients[idx]; safeStorageSet('b2b_clients', clients); renderClientsTable(); if (typeof renderClientCard === 'function' && window.activeClientCardIdx === idx) renderClientCard(); }
        closeChangeCodeModal(); showNotice('Ваш личный код доступа успешно установлен и зашифрован!', 'Код изменен', '✅');
    }
    function logoutBuyer() {
        sessionStorage.removeItem('b2b_buyer_id');
        currentClient = null;
        cart = {};
        document.getElementById('loginBox').classList.remove('hidden');
        document.getElementById('catalogBox').classList.add('hidden');
        document.getElementById('accessCodeInput').value = '';
        if (window.crmUpdateStats) window.crmUpdateStats();
        showToast('Вы вышли из кабинета покупателя', 'info');
    }
    function downloadClientPriceExcel() {
        if (!currentClient) return;
        if (!requireXlsx()) return;
        const priceItems = (products || [])
            .filter(p => !isServiceProduct(p))
            .slice()
            .sort((a, b) => String(a.sku || '').localeCompare(String(b.sku || ''), 'ru', { numeric: true, sensitivity: 'base' }));
        if (priceItems.length === 0) { showNotice('Каталог товаров пока пуст.', 'Прайс-лист пуст', '📄'); return; }
        const discount = currentClient.discount || 0;
        const today = new Date().toLocaleDateString('ru-RU');
        const rows = [
            [settings.companyName || ""], [settings.legalAddress || ""],
            [settings.unp ? `УНП ${settings.unp}` : ""], [settings.website || ""], [],
            [`ПРАЙС-ЛИСТ ПОСТАВЩИКА: ${settings.companyName}`],
            [`Клиент: ${currentClient.name} | Персональная скидка: ${discount}% | Дата: ${today}`], [],
            ["№", "Артикул", "Наименование товара", "Ед. изм.", "Базовая цена, EUR (с НДС)", `Ваша цена (-${discount}%), EUR (с НДС)`]
        ];
        let idx = 1;
        priceItems.forEach(p => {
            const baseEur = +(parseFloat(p.price) || 0).toFixed(3);
            const personalEur = +(baseEur * (1 - discount / 100)).toFixed(3);
            rows.push([idx++, p.sku, p.name, p.unit || "шт.", baseEur, personalEur]);
        });
        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 4 }, { wch: 18 }, { wch: 40 }, { wch: 6 }, { wch: 10 }, { wch: 11 }];
        ws['!margins'] = { left: 0.25, right: 0.25, top: 0.3, bottom: 0.3, header: 0.1, footer: 0.1 };
        ws['!merges'] = [
            { s: { r: 0, c: 0 }, e: { r: 0, c: 5 } }, { s: { r: 1, c: 0 }, e: { r: 1, c: 5 } },
            { s: { r: 2, c: 0 }, e: { r: 2, c: 5 } }, { s: { r: 3, c: 0 }, e: { r: 3, c: 5 } },
            { s: { r: 5, c: 0 }, e: { r: 5, c: 5 } }, { s: { r: 6, c: 0 }, e: { r: 6, c: 5 } }
        ];
        const borderThin = { top: { style: "thin", color: { rgb: "000000" } }, bottom: { style: "thin", color: { rgb: "000000" } }, left: { style: "thin", color: { rgb: "000000" } }, right: { style: "thin", color: { rgb: "000000" } } };
        const styleReq = { font: { name: "Arial", sz: 10 } };
        const styleSite = { font: { name: "Arial", sz: 10, color: { rgb: "1E40AF" }, underline: true } };
        const styleTitle = { font: { name: "Arial", sz: 12, bold: true }, alignment: { horizontal: "center" } };
        const styleSub = { font: { name: "Arial", sz: 10, italic: true } };
        const styleHeader = { font: { name: "Arial", sz: 9, bold: true }, fill: { fgColor: { rgb: "F3F4F6" } }, border: borderThin, alignment: { horizontal: "center", vertical: "center", wrapText: true } };
        const styleCell = { font: { name: "Arial", sz: 10 }, border: borderThin, alignment: { vertical: "center", wrapText: true } };
        const stylePriceHighlight = { font: { name: "Arial", sz: 10, bold: true, color: { rgb: "1E40AF" } }, border: borderThin, alignment: { horizontal: "right", vertical: "center" } };

        if (ws['A1']) ws['A1'].s = styleReq; if (ws['A2']) ws['A2'].s = styleReq;
        if (ws['A3']) ws['A3'].s = styleReq; if (ws['A4']) ws['A4'].s = styleSite;
        if (ws['A6']) ws['A6'].s = styleTitle; if (ws['A7']) ws['A7'].s = styleSub;

        const headerRowIdx = 8;
        const lastRowIdx = headerRowIdx + priceItems.length;
        for (let r = headerRowIdx; r <= lastRowIdx; r++) {
            for (let c = 0; c <= 5; c++) {
                const cellRef = XLSX.utils.encode_cell({ r, c });
                if (!ws[cellRef]) ws[cellRef] = { v: "", t: "s" };
                if (r === headerRowIdx) ws[cellRef].s = styleHeader;
                else if (c === 5) ws[cellRef].s = stylePriceHighlight;
                else ws[cellRef].s = styleCell;
            }
        }
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Прайс-лист EUR");
        const safeClientName = currentClient.name.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_');
        XLSX.writeFile(wb, `Price_EUR_${safeClientName}_${today.replace(/\./g, '-')}.xlsx`);
    }

    function printClientPricePdf() {
        if (!currentClient) return;
        const priceItems = (products || [])
            .filter(p => !isServiceProduct(p))
            .slice()
            .sort((a, b) => String(a.sku || '').localeCompare(String(b.sku || ''), 'ru', { numeric: true, sensitivity: 'base' }));
        if (priceItems.length === 0) { showNotice('Каталог товаров пока пуст.', 'Прайс-лист пуст', '📄'); return; }
        const discount = currentClient.discount || 0;
        const today = new Date().toLocaleDateString('ru-RU');
        const rowsHtml = priceItems.map((p, idx) => {
            const pr = parseFloat(p.price) || 0;
            const baseEur = pr.toFixed(3);
            const personalEur = (pr * (1 - discount / 100)).toFixed(2);
            return `<tr><td class="crm-text-center">${idx + 1}</td><td style="white-space:nowrap;">${escapeHtml(p.sku)}</td><td>${escapeHtml(p.name)}</td><td class="crm-text-center">${escapeHtml(p.unit || 'шт.')}</td><td style="text-align:right;white-space:nowrap;">${baseEur}</td><td style="text-align:right;white-space:nowrap;font-weight:700;color:#2C2C2C;">${personalEur}</td></tr>`;
        }).join('');
        const logoHtml = settings.logo ? `<img src="${escapeHtml(settings.logo)}" style="max-height:60px;max-width:240px;margin-bottom:8px;display:block;">` : '';
        const printWin = window.open('', '_blank', 'width=900,height=700');
        if (!printWin) { showNotice('Браузер заблокировал всплывающее окно печати. Разрешите всплывающие окна для этого сайта.', 'Печать заблокирована', '🖨️'); return; }
        const siteHref = settings.website ? (settings.website.startsWith('http') ? settings.website : 'https://' + settings.website) : '';
        printWin.document.write('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>Прайс-лист</title>' +
            '<style>@page{size:A4 portrait;margin:0;}*{box-sizing:border-box;}body{font-family:Arial,sans-serif;font-size:11px;color:#000;margin:0;padding:0 14mm;}' +
            '.header-info{padding-top:12mm;margin-bottom:12px;line-height:1.4;font-size:11px;}.header-info a{color:#2C2C2C;}' +
            '.title{text-align:center;font-size:14px;font-weight:bold;margin:10px 0 4px;}.subtitle{font-style:italic;font-size:11px;margin-bottom:6px;}' +
            'table{width:100%;border-collapse:collapse;table-layout:fixed;}th,td{border:1px solid #000;padding:4px 6px;vertical-align:middle;word-wrap:break-word;}' +
            'th{background:#f3f4f6;font-weight:bold;text-align:center;font-size:10px;}thead{display:table-header-group;}tfoot{display:table-footer-group;}' +
            'tr{page-break-inside:avoid;}.page-spacer td{border:none!important;padding:0!important;height:10mm;background:transparent!important;}</style></head><body>' +
            `<div class="header-info">${logoHtml}<div><strong>${escapeHtml(settings.companyName || '')}</strong></div>` +
            (settings.legalAddress ? `<div>${escapeHtml(settings.legalAddress)}</div>` : '') +
            (settings.unp ? `<div>УНП ${escapeHtml(settings.unp)}</div>` : '') +
            (settings.phone ? `<div>Тел: ${escapeHtml(settings.phone)}</div>` : '') +
            (settings.website ? `<div><a href="${escapeHtml(siteHref)}">${escapeHtml(settings.website)}</a></div>` : '') +
            `</div><div class="title">ПРАЙС-ЛИСТ ПОСТАВЩИКА: ${escapeHtml(settings.companyName || '')}</div>` +
            `<div class="subtitle">Клиент: ${escapeHtml(currentClient.name)} | Персональная скидка: ${discount}% | Дата: ${today}</div>` +
            '<table><colgroup><col style="width:5%;"><col style="width:19%;"><col style="width:44%;"><col style="width:7%;"><col style="width:12%;"><col style="width:13%;"></colgroup>' +
            `<thead><tr class="page-spacer"><td colspan="6"></td></tr><tr><th>№</th><th>Артикул</th><th>Наименование товара</th><th>Ед. изм.</th><th>Базовая цена, EUR (с НДС)</th><th>Ваша цена (-${discount}%), EUR (с НДС)</th></tr></thead>` +
            `<tbody>${rowsHtml}</tbody><tfoot><tr class="page-spacer"><td colspan="6"></td></tr></tfoot></table>` +
            '<scr' + 'ipt>window.onload=function(){setTimeout(function(){window.print();},250);};</scr' + 'ipt></body></html>');
        printWin.document.close();
    }

    function populateCategories() {
        const select = document.getElementById('categoryFilter');
        if (!select) return;
        const previousValue = select.value;
        const cats = [...new Set((products || []).map(p => String(p.category || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
        select.innerHTML = '<option value="">Все категории</option>' + cats.map(c => {
            const safe = c.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            return `<option value="${safe}">${safe}</option>`;
        }).join('');
        if (cats.includes(previousValue)) select.value = previousValue;
    }

    function getBasePriceBynNoVat(basePriceEurWithVat) {
        const rate = (Number(settings.eurRate) || 1) * (1 + (Number(settings.rateMarkup) || 0) / 100);
        const eurNoVat = (Number(basePriceEurWithVat) || 0) / 1.2;
        return +(eurNoVat * rate).toFixed(2);
    }

        function calcClientPriceBynNoVat(basePriceEurWithVat, discountPercent, customRate = null) {
        const eurWithVat = Number(basePriceEurWithVat) || 0;
        const disc = Number(discountPercent) || 0;
        const clientEurWithVat = +(eurWithVat * (1 - disc / 100)).toFixed(2);
        const rate = customRate !== null
            ? Number(customRate)
            : (Number(settings.eurRate) || 1) * (1 + (Number(settings.rateMarkup) || 0) / 100);
        return +((clientEurWithVat / 1.2) * rate).toFixed(2);
    }

    function getClientPrice(basePriceEurWithVat) {
        const discount = currentClient ? (Number(currentClient.discount) || 0) : 0;
        return calcClientPriceBynNoVat(basePriceEurWithVat, discount);
    }


    let currentPage = 1;
    const ITEMS_PER_PAGE = 20;
    function changePage(page) { currentPage = page; renderCatalog(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }

        function renderCatalog(resetPage = false) {
        if (!resetPage && document.activeElement && document.activeElement.classList.contains('qty-input')) return;
        if (resetPage) currentPage = 1;

        const search = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
        const cat = (document.getElementById('categoryFilter')?.value || '').trim();
        const stockMode = document.getElementById('stockFilter')?.value || 'all';
        const sortMode = document.getElementById('priceSort')?.value || 'default';
        const tbody = document.getElementById('catalogTableBody');
        if (!tbody) return;

        let filtered = (products || []).filter(p => {
            if (isServiceProduct(p)) return false;
            const sku = String(p.sku || '').toLowerCase(), name = String(p.name || '').toLowerCase();
            const matchText = !search || sku.includes(search) || name.includes(search);
            const matchCat = !cat || String(p.category || '').trim() === cat;
            const avail = Number(getAvailableStock(p.sku)) || 0;
            let matchStock = true;
            if (stockMode === 'in_stock') matchStock = avail > 0;
            else if (stockMode === 'low') matchStock = avail > 0 && avail <= 10;
            else if (stockMode === 'out') matchStock = avail === 0;
            return matchText && matchCat && matchStock;
        });

        if (sortMode === 'asc') filtered.sort((a, b) => (parseFloat(a.price) || 0) - (parseFloat(b.price) || 0));
        else if (sortMode === 'desc') filtered.sort((a, b) => (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0));
        else filtered.sort((a, b) => String(a.sku || '').localeCompare(String(b.sku || ''), 'ru', { numeric: true, sensitivity: 'base' }));

        const catPageSize = (typeof getCrmPageSize === 'function') ? getCrmPageSize('catalog') : 50;
        const totalItems = filtered.length;
        const effectiveSize = catPageSize > 0 ? catPageSize : Math.max(1, totalItems);
        const totalPages = catPageSize > 0 ? (Math.ceil(totalItems / effectiveSize) || 1) : 1;
        if (currentPage > totalPages) currentPage = totalPages;
        const startIdx = (currentPage - 1) * effectiveSize;
        const paginatedItems = catPageSize > 0 ? filtered.slice(startIdx, startIdx + effectiveSize) : filtered;

        const catTbl = tbody.closest('table');
        const catHeadRow = catTbl ? catTbl.querySelector('thead tr') : null;
        if (catHeadRow && catHeadRow.children.length !== 9) {
            catHeadRow.innerHTML =
                '<th style="width:42px; text-align:center;">№</th>' +
                '<th>Артикул</th>' +
                '<th>Наименование</th>' +
                '<th style="width:48px; text-align:center;">Ед.</th>' +
                '<th style="width:68px; text-align:center;">Уп.</th>' +
                '<th style="width:92px; text-align:center;">Заяв.</th>' +
                '<th style="text-align:center;">Свободно</th>' +
                '<th style="text-align:right; line-height:1.25;">Базовая цена,<br>BYN (без НДС)</th>' +
                '<th style="text-align:right; line-height:1.25;">Ваша цена,<br>BYN (без НДС)</th>';
        }

        if (paginatedItems.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; color: var(--text-muted); padding: 24px;">По вашему запросу товары не найдены</td></tr>';
        } else {
            tbody.innerHTML = paginatedItems.map((p, idx) => {
                const basePrice = parseFloat(p.price) || 0, personalPrice = getClientPrice(basePrice), qty = cart[p.sku] || '', u = escapeHtml(p.unit || 'шт.');
                const avail = Number(getAvailableStock(p.sku)) || 0;
                let stockBadge = `<span class="badge badge-green">${avail} ${u}</span>`;
                if (avail === 0) stockBadge = `<span class="badge crm-badge-indigo" title="Поставка: ${escapeHtml(settings.preorderTerm || '10–14 раб. дн.')}">Под заказ</span>`;
                else if (avail <= 10) stockBadge = `<span class="badge badge-yellow">Мало (${avail} ${u})</span>`;
                const safeSkuJs = escapeJsStr(p.sku), baseByn = getBasePriceBynNoVat(basePrice).toFixed(2);
                return `<tr>` +
                    `<td style="text-align:center; color:var(--text-muted);">${startIdx + idx + 1}</td>` +
                    `<td><strong>${escapeHtml(p.sku)}</strong></td>` +
                    `<td>${escapeHtml(p.name)}<br><small style="color:var(--text-muted)">${escapeHtml(p.category || '')}</small></td>` +
                    `<td class="crm-text-center" style="color:var(--text-muted);">${u}</td>` +
                    `<td class="crm-text-center">${formatPackQtyBadge(p)}</td>` +
                    `<td class="crm-text-center"><input type="number" class="qty-input" min="0" value="${qty}" onclick="event.stopPropagation()" onfocus="event.stopPropagation()" onkeydown="handleQtyKey(event, '${safeSkuJs}', this)" onchange="setCartQty('${safeSkuJs}', this.value, this)" placeholder="0" style="width:76px;"></td>` +
                    `<td style="text-align: center;">${stockBadge}</td>` +
                    `<td class="price-cell" style="color: var(--text-muted); text-decoration: line-through;">${baseByn}${BYN_ICON}</td>` +
                    `<td class="price-cell" style="font-weight: 700; color: var(--primary);">${personalPrice.toFixed(3)}${BYN_ICON}</td>` +
                `</tr>`;
            }).join('');
        }

        const pagContainer = document.getElementById('paginationControls');
        if (pagContainer) {
            pagContainer.className = 'crm-pager-bar';
            const sizeOpts = [25, 50, 100, 0].map(sz => `<option value="${sz}" ${catPageSize === sz ? 'selected' : ''}>${sz === 0 ? 'Все' : sz}</option>`).join('');
            const endIdx = catPageSize > 0 ? Math.min(startIdx + effectiveSize, totalItems) : totalItems;
            const rangeText = totalItems === 0
                ? 'Товары не найдены'
                : `Показано <strong>${startIdx + 1}–${endIdx}</strong> из <strong>${totalItems}</strong>`;
            pagContainer.innerHTML =
                `<div class="crm-pager-left">` +
                    `<span>${rangeText}</span>` +
                    `<label class="crm-pager-size-wrap">Показывать: <select class="crm-pager-size" onchange="setCrmPageSize('catalog', this.value)">${sizeOpts}</select></label>` +
                `</div>` +
                `<div class="crm-pager-nav">` +
                    `<button type="button" class="btn btn-outline" ${currentPage <= 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">← Назад</button>` +
                    `<span class="crm-pager-page">Стр. ${currentPage} из ${totalPages}</span>` +
                    `<button type="button" class="btn btn-outline" ${currentPage >= totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Вперед →</button>` +
                `</div>`;
        }
    }

    function handleQtyKey(e, sku, inputEl) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = String(inputEl.value || '');
            const alreadyConfirmed = window._crmQtyConfirmedBuyer && window._crmQtyConfirmedBuyer.sku === sku && window._crmQtyConfirmedBuyer.val === val;
            if (alreadyConfirmed) {
                window._crmQtyConfirmedBuyer = null;
                const sInp = document.getElementById('searchInput');
                if (sInp) {
                    sInp.value = '';
                    renderCatalog(true);
                    setTimeout(() => { sInp.focus(); }, 20);
                } else {
                    inputEl.blur();
                }
                return;
            }
            setCartQty(sku, inputEl.value, inputEl);
            window._crmQtyConfirmedBuyer = { sku, val: String(inputEl.value || '') };
            flashQtyConfirmed(inputEl);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            window._crmQtyConfirmedBuyer = null;
            const sInp = document.getElementById('searchInput');
            if (sInp) sInp.focus();
        }
    }
            function setCartQty(sku, val, inputEl = null) {
        const prod = products.find(p => p.sku === sku), u = prod ? (prod.unit || 'шт.') : 'шт.', avail = Number(getAvailableStock(sku)) || 0;
        let qty = parseInt(val, 10) || 0;
        if (qty <= 0) { delete cart[sku]; if (inputEl) inputEl.value = ''; updateCart(); return; }

        const term = settings.preorderTerm || '10–14 раб. дн.';
        if (avail === 0) {
            showNotice(`Позиция ${sku} отсутствует на складе и добавлена в заказ ПОД ЗАКАЗ (${qty} ${u}, ориентировочный срок поставки: ${term}).`, 'Оформление под заказ', '⏳');
        } else if (qty > avail) {
            showNotice(`Товара в количестве ${qty} ${u} нет в наличии, есть только ${avail} ${u} — они будут добавлены в корзину.`, 'Недостаточно товара на складе', '⚠️');
            qty = avail;
            if (inputEl) inputEl.value = avail;
        }

        cart[sku] = qty;
        updateCart();
    }


    function removeCartItem(sku) { delete cart[sku]; renderCatalog(false); updateCart(); }

    function clearCart() {
        if (Object.keys(cart).length === 0) return;
        cart = {};
        renderCatalog(false);
        updateCart();
        showToast('Корзина очищена', 'info');
    }

    function stepCartQty(sku, delta) {
        const cur = Number(cart[sku]) || 0;
        const next = cur + delta;
        if (next <= 0) {
            delete cart[sku];
        } else {
            const avail = Number(getAvailableStock(sku)) || 0;
            if (avail > 0 && next > avail) {
                showToast(`Максимум на складе по ${sku}: ${avail} шт.`, 'warn');
                cart[sku] = avail;
            } else {
                cart[sku] = next;
            }
        }
        renderCatalog(false);
        updateCart();
    }

    function importCartFromExcel(e) {
        const file = e.target.files[0];
        e.target.value = '';
        if (!file || !currentClient) return;
        if (!requireXlsx()) return;
        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const wb = XLSX.read(new Uint8Array(evt.target.result), { type: 'array' });
                const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });
                if (!rows || rows.length === 0) { showNotice('Файл заявки пустой.', 'Пустой файл', '📄'); return; }
                let skuCol = 0, qtyCol = 1, startRow = 0;
                for (let r = 0; r < Math.min(rows.length, 5); r++) {
                    const row = rows[r] || [];
                    const idxS = row.findIndex(c => /артикул|sku|код/i.test(String(c || '')));
                    const idxQ = row.findIndex(c => /кол|заяв|накл|приход|qty|quant|заказ|шт/i.test(String(c || '')));
                    if (idxS >= 0 && idxQ >= 0) { skuCol = idxS; qtyCol = idxQ; startRow = r + 1; break; }
                }
                const prodBySku = new Map((products || []).map(p => [String(p.sku || '').trim().toLowerCase(), p]));
                let added = 0, adjusted = 0, notFound = [];
                for (let i = startRow; i < rows.length; i++) {
                    const row = rows[i];
                    if (!row) continue;
                    const rawSku = String(row[skuCol] || '').trim();
                    const qty = parseInt(String(row[qtyCol] || '').replace(/[^\d]/g, ''), 10) || 0;
                    if (!rawSku || qty <= 0) continue;
                    const prod = prodBySku.get(rawSku.toLowerCase());
                    if (!prod) { notFound.push(rawSku); continue; }
                    const avail = Number(getAvailableStock(prod.sku)) || 0;
                    let finalQty = qty;
                    if (avail > 0 && qty > avail) { finalQty = avail; adjusted++; }
                    cart[prod.sku] = (cart[prod.sku] || 0) + finalQty;
                    added++;
                }
                renderCatalog(false);
                updateCart();
                if (added === 0) {
                    showNotice('Не найдено совпадающих артикулов в файле. Убедитесь, что в 1-й колонке указан Артикул, во 2-й — Количество.', 'Импорт заявки', '⚠️');
                } else {
                    let msg = `Добавлено позиций из файла: ${added}.`;
                    if (adjusted > 0) msg += ` Скорректировано по наличию на складе: ${adjusted}.`;
                    if (notFound.length > 0) msg += ` Не найдены артикулы (${notFound.length}): ${notFound.slice(0, 6).join(', ')}${notFound.length > 6 ? '…' : ''}.`;
                    showNotice(msg, 'Заявка загружена в корзину', '📥');
                }
            } catch (err) {
                showNotice('Не удалось прочитать файл Excel/CSV.', 'Ошибка файла', '⚠️');
            }
        };
        reader.readAsArrayBuffer(file);
    }

    function updateCart() {
        if (currentClient && currentClient.id !== undefined) {
            safeStorageSet(`b2b_cart_${currentClient.id}`, cart);
        }
        let itemsCount = 0, totalQty = 0, totalWeight = 0, subtotal = 0, listHtml = '', hasPreorder = false;
        const term = settings.preorderTerm || '10–14 раб. дн.';

        for (const [sku, qty] of Object.entries(cart)) {
            const prod = products.find(p => p.sku === sku); if (!prod) continue;
            const unitPrice = getClientPrice(prod.price), rowSum = +(unitPrice * qty).toFixed(2), u = prod.unit || 'шт.';
            const avail = Number(getAvailableStock(sku)) || 0;
            const stockQty = Math.min(qty, avail);
            const preorderQty = Math.max(0, qty - avail);
            if (preorderQty > 0) hasPreorder = true;

            let splitBadge = '';
            if (preorderQty > 0 && stockQty > 0) {
                splitBadge = `<div style="margin-top:3px; font-size:11px; color:#2C2C2C; background:#eff6ff; padding:2px 6px; border-radius:4px; display:inline-block;">📦 ${stockQty} ${escapeHtml(u)} со склада + ⏳ ${preorderQty} ${escapeHtml(u)} под заказ</div>`;
            } else if (preorderQty > 0) {
                splitBadge = `<div style="margin-top:3px; font-size:11px; color:#2C2C2C; background:#eff6ff; padding:2px 6px; border-radius:4px; display:inline-block;">⏳ Под заказ: ${preorderQty} ${escapeHtml(u)} (${escapeHtml(term)})</div>`;
            }

            itemsCount++; totalQty += qty; totalWeight += (prod.weight || 0) * qty; subtotal += rowSum;
            const skuJs = escapeJsStr(prod.sku);
            listHtml += `<div style="display:flex;justify-content:space-between;align-items:start;gap:8px;padding:6px 0;border-bottom:1px dashed var(--border);">
                <div style="flex:1;line-height:1.3;"><strong>${escapeHtml(prod.sku)}</strong> — ${escapeHtml(prod.name)}<br><span class="crm-muted">${qty} ${escapeHtml(u)} × ${unitPrice.toFixed(2)} = </span><strong class="crm-primary">${rowSum.toFixed(2)}${BYN_ICON}</strong>
                <div class="cart-qty-stepper"><button type="button" class="cart-qty-btn" onclick="stepCartQty('${skuJs}', -1)">−</button><span style="font-size:12px;font-weight:700;min-width:22px;text-align:center;">${qty}</span><button type="button" class="cart-qty-btn" onclick="stepCartQty('${skuJs}', 1)">+</button></div>
                ${splitBadge}</div>
                <button type="button" onclick="removeCartItem('${skuJs}')" style="background:none;border:none;color:var(--danger);cursor:pointer;font-weight:bold;font-size:15px;padding:0 4px;">✕</button></div>`;
        }
        const clearBtn = document.getElementById('clearCartBtn');
        if (clearBtn) clearBtn.style.display = itemsCount > 0 ? 'inline-block' : 'none';
        const listContainer = document.getElementById('cartItemsList');
        if (listContainer) {
            const preorderNote = hasPreorder ? `<div style="background:#eff6ff; color:#1e3a8a; padding:7px 9px; border-radius:6px; font-size:11px; margin-top:8px;">⏳ В заказе есть позиции под заказ. Срок поставки: <strong>${escapeHtml(term)}</strong>.</div>` : '';
            listContainer.innerHTML = itemsCount > 0 ? (listHtml + preorderNote) : '<div style="color: var(--text-muted); text-align: center; padding: 10px 0;">Корзина пока пуста</div>';
        }
        const sumNoVat = +subtotal.toFixed(2), vatSum = +(sumNoVat * 0.20).toFixed(2), finalSumWithVat = +(sumNoVat + vatSum).toFixed(2);
        document.getElementById('cartItemsCount').textContent = itemsCount; document.getElementById('cartTotalQty').textContent = `${totalQty} шт.`;
        document.getElementById('cartTotalWeight').textContent = `${totalWeight.toFixed(1)} кг`;
        document.getElementById('cartSubTotal').innerHTML = `${sumNoVat.toFixed(2)}${BYN_ICON}`; document.getElementById('cartVatSum').innerHTML = `${vatSum.toFixed(2)}${BYN_ICON}`;
        document.getElementById('cartTotalPrice').innerHTML = `${finalSumWithVat.toFixed(2)}${BYN_ICON}`;
        const alertBox = document.getElementById('minOrderAlert'), checkoutBtn = document.getElementById('checkoutBtn');
        if (itemsCount === 0) { alertBox.classList.add('hidden'); checkoutBtn.disabled = true; }
        else if (finalSumWithVat < settings.minOrder) { alertBox.innerHTML = `Минимальная сумма заказа ${settings.minOrder}${BYN_ICON}. Добавьте товаров еще на ${(settings.minOrder - finalSumWithVat).toFixed(2)}${BYN_ICON}.`; alertBox.classList.remove('hidden'); checkoutBtn.disabled = true; }
        else { alertBox.classList.add('hidden'); checkoutBtn.disabled = false; }
    }


    let currentOrderId = null;

      function openOrderModal() {
        const isPrepay = document.getElementById('paymentTerm').value === 'prepay';
        const delivery = document.getElementById('deliveryTerm').value === 'pickup' ? 'Самовывоз' : 'Доставка поставщиком';
        const payText = isPrepay ? 'Предоплата 100%' : `Отсрочка ${currentClient.delayDays} дн.`;
        const _curYear = new Date().getFullYear();
        let invoiceNum = getNextInvoiceNumForDate(_todayIsoDate());
        safeStorageSetRaw('b2b_invoice_num', String(invoiceNum));
        safeStorageSetRaw('b2b_invoice_num_year', String(_curYear));

        const orderItems = [];
        let sumNoVat = 0, totalStockUnits = 0, totalPreorderUnits = 0;
        const term = settings.preorderTerm || '10–14 раб. дн.';

        for (const [sku, qty] of Object.entries(cart)) {
            const prod = products.find(p => p.sku === sku);
            if (!prod) continue;
            const avail = Number(getAvailableStock(sku)) || 0;
            const stockQty = Math.min(qty, avail);
            const preorderQty = Math.max(0, qty - avail);
            totalStockUnits += stockQty;
            totalPreorderUnits += preorderQty;

            const price = getClientPrice(prod.price);
            sumNoVat += price * qty;
            orderItems.push({
                sku: prod.sku, name: prod.name, qty,
                stockQty, preorderQty,
                unit: prod.unit || 'шт.', price
            });
        }
        const totalWithVat = +(sumNoVat * 1.20).toFixed(2);
        const hours = settings.reserveHours ?? 48;
        const hasPreorder = totalPreorderUnits > 0;
        const newOrder = {
            id: Date.now(), invoiceNum,
            date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            clientId: currentClient.id,
            clientName: currentClient.name, items: orderItems, totalWithVat,
            paymentTermText: payText, deliveryTermText: delivery,
            hasPreorder, preorderTerm: term,
            isShipped: false, stockDeducted: false,
            status: 'reserved', expiresAt: Date.now() + hours * 3600 * 1000
        };

        orders.unshift(newOrder);
        safeStorageSet('b2b_orders', orders);
        currentOrderId = newOrder.id;

        const preorderHtml = hasPreorder
            ? `<div style="background:#eff6ff; color:#2C2C2C; padding:8px 10px; border-radius:6px; margin-top:8px; font-size:13px;">⏳ <strong>Внимание:</strong> ${totalPreorderUnits} ед. оформлены <strong>под заказ</strong> (ориентировочный срок поставки: ${escapeHtml(term)}). Наличие со склада (${totalStockUnits} ед.) поставлено в резерв.</div>`
            : '';

        renderBuyerOrderCard(newOrder, `Счёт № ${invoiceNum} успешно сформирован`, false);
        cart = {}; renderCatalog(false); updateCart(); renderOrdersTable(); renderBuyerOrders(); renderBuyerReserves();
        showToast(`Счёт № ${invoiceNum} оформлен на ${totalWithVat.toFixed(2)} BYN`, 'success');
    }
    function closeOrderModal() { document.getElementById('orderModal').style.display = 'none'; }

    function sumToWordsByn(amount) {
        const rub = Math.floor(amount), kop = Math.round((amount - rub) * 100), kopStr = String(kop).padStart(2, '0');
        const units = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
        const unitsFem = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
        const teens = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
        const tens = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
        const hundreds = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];
        function morph(n, f1, f2, f5) { n = Math.abs(n) % 100; const n1 = n % 10; return (n > 10 && n < 20) ? f5 : (n1 > 1 && n1 < 5) ? f2 : (n1 === 1) ? f1 : f5; }
        function triplet(n, fem) {
            let r = [], h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), u = n % 10;
            if (h > 0) r.push(hundreds[h]);
            if (t === 1) r.push(teens[u]); else { if (t > 1) r.push(tens[t]); if (u > 0) r.push((fem ? unitsFem : units)[u]); }
            return r.join(' ');
        }
        let words = [];
        if (rub === 0) words.push('ноль');
        else {
            const mil = Math.floor(rub / 1000000), tho = Math.floor((rub % 1000000) / 1000), rem = rub % 1000;
            if (mil > 0) words.push(triplet(mil, false) + ' ' + morph(mil, 'миллион', 'миллиона', 'миллионов'));
            if (tho > 0) words.push(triplet(tho, true) + ' ' + morph(tho, 'тысяча', 'тысячи', 'тысяч'));
            if (rem > 0) words.push(triplet(rem, false));
        }
        const s = `${words.join(' ').trim()} ${morph(rub, 'рубль', 'рубля', 'рублей')} ${kopStr} ${morph(kop, 'копейка', 'копейки', 'копеек')}`;
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    function downloadOrderExcel(orderId = currentOrderId) {
        if (!requireXlsx()) return;
        const order = orders.find(o => o.id === orderId);
        if (!order) { showNotice('Заказ не найден!', 'Ошибка', '⚠️'); return; }
        const months = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];
        const now = new Date(), dateStr = `${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()]} ${now.getFullYear()} г.`;
        const buyerObj = findClientForOrder(order) || currentClient;
        const buyerInfo = buyerObj && buyerObj.requisites ? `Покупатель: ${order.clientName}, адрес: ${buyerObj.requisites}` : `Покупатель: ${order.clientName}`;
        const rows = [
            ["ПОСТАВЩИК:"], ["", "", "", settings.companyName], [],
            [`СЧЕТ № ${order.invoiceNum} от ${dateStr}`], [], [buyerInfo], [],
            ["№", "Наименование товара", "Единица измерения", "Количество", "Цена, BYN", "Сумма, BYN", "ставка НДС, %", "сумма НДС, BYN", "Всего с НДС, BYN"]
        ];
        let idx = 1, totalQty = 0, totalSumNoVat = 0, totalVat = 0, totalWithVat = 0;
        const term = order.preorderTerm || settings.preorderTerm || '10–14 раб. дн.';

        order.items.forEach(item => {
            const _vrXls = getOrderVatRate(order); const sumNoVat = +(item.price * item.qty).toFixed(2), vatSum = +(sumNoVat * _vrXls).toFixed(2), rowWithVat = +(sumNoVat + vatSum).toFixed(2);
            totalQty += item.qty; totalSumNoVat = +(totalSumNoVat + sumNoVat).toFixed(2); totalVat = +(totalVat + vatSum).toFixed(2); totalWithVat = +(totalWithVat + rowWithVat).toFixed(2);

            let itemNote = '';
            if (item.preorderQty > 0) {
                itemNote = item.stockQty > 0
                    ? ` [Со склада: ${item.stockQty} ${item.unit || 'шт.'}; Под заказ: ${item.preorderQty} ${item.unit || 'шт.'}, срок ~${term}]`
                    : ` [ПОД ЗАКАЗ, срок ~${term}]`;
            }
            rows.push([idx++, `${item.sku} ${item.name}${itemNote}`, item.unit || "шт.", item.qty, item.price, sumNoVat, Math.round(_vrXls * 100), vatSum, rowWithVat]);
        });
        rows.push(["Итого:", "", "", totalQty, "х", totalSumNoVat, "х", totalVat, totalWithVat]);
        rows.push([`Сумма НДС: ${sumToWordsByn(totalVat)}`], [], [`Всего к оплате на сумму с НДС: ${sumToWordsByn(totalWithVat)}`], []);
        rows.push([`ПОСТАВЩИК :  ${settings.companyName}`, "", "", "", "", `ПОКУПАТЕЛЬ :  ${order.clientName}`], []);
        rows.push(["/_____________________/__________________", "", "", "", "", "/_____________________/__________________"], ["М.П.", "", "", "", "", "М.П."]);

        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 5 }, { wch: 58 }, { wch: 14 }, { wch: 12 }, { wch: 12 }, { wch: 14 }, { wch: 12 }, { wch: 14 }, { wch: 16 }];
        ws['!merges'] = [{ s: { r: 3, c: 0 }, e: { r: 3, c: 8 } }, { s: { r: 5, c: 0 }, e: { r: 5, c: 8 } }];
        const borderThin = { top: { style: "thin", color: { rgb: "000000" } }, bottom: { style: "thin", color: { rgb: "000000" } }, left: { style: "thin", color: { rgb: "000000" } }, right: { style: "thin", color: { rgb: "000000" } } };
        const styleHeader = { font: { name: "Arial", sz: 10, bold: true }, fill: { fgColor: { rgb: "F3F4F6" } }, border: borderThin, alignment: { horizontal: "center", vertical: "center", wrapText: true } };
        const styleCell = { font: { name: "Arial", sz: 10 }, border: borderThin, alignment: { vertical: "center", wrapText: true } };
        const styleTotal = { font: { name: "Arial", sz: 10, bold: true }, border: borderThin, alignment: { vertical: "center" } };
        const headerRowIdx = 7, totalRowIdx = headerRowIdx + idx;
        if (ws['A4']) ws['A4'].s = { font: { name: "Arial", sz: 13, bold: true }, alignment: { horizontal: "center" } };
        if (ws['A6']) ws['A6'].s = { font: { name: "Arial", sz: 10, bold: true } };
        for (let r = headerRowIdx; r <= totalRowIdx; r++) {
            for (let c = 0; c <= 8; c++) {
                const cellRef = XLSX.utils.encode_cell({ r, c });
                if (!ws[cellRef]) ws[cellRef] = { v: "", t: "s" };
                ws[cellRef].s = r === headerRowIdx ? styleHeader : (r === totalRowIdx ? styleTotal : styleCell);
            }
        }
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Счет");
        XLSX.writeFile(wb, `Schet_${order.invoiceNum}_${order.clientName.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_')}.xlsx`);
        closeOrderModal();
    }


    function saveSidebarRate() {
        const rate = parseFloat(document.getElementById('adminEurRate')?.value);
        const markup = parseFloat(document.getElementById('adminRateMarkup')?.value);
        if (!isNaN(rate) && rate > 0) settings.eurRate = rate;
        if (!isNaN(markup)) settings.rateMarkup = markup;
        safeStorageSet('b2b_settings', settings);
        applySettingsToUI();
        if (currentClient) { renderCatalog(false); updateCart(); }
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showToast(`Курс сохранён: 1 EUR = ${(Number(settings.eurRate) || 0).toFixed(4)} BYN`, 'success');
    }

    async function saveSettings() {
        settings.companyName = document.getElementById('adminCompanyName').value;
        settings.phone = document.getElementById('adminPhone').value;
        settings.legalAddress = document.getElementById('adminLegalAddress').value.trim();
        settings.postalAddress = document.getElementById('adminPostalAddress').value.trim();
        settings.bankAccount = document.getElementById('adminBankAccount').value.trim();
        if (document.getElementById('adminBankAccountEUR')) settings.bankAccountEUR = document.getElementById('adminBankAccountEUR').value.trim();
        if (document.getElementById('adminBankAccountRUB')) settings.bankAccountRUB = document.getElementById('adminBankAccountRUB').value.trim();
        if (typeof ensureFinanceState === 'function' && typeof saveFinanceAccounts === 'function') {
            const _fsSync = ensureFinanceState();
            let _changed = false;
            _fsSync.accounts.forEach(a => {
                const c = String(a.currency || '').toUpperCase();
                if (c === 'BYN' && settings.bankAccount !== undefined) { a.accountNum = settings.bankAccount; _changed = true; }
                else if (c === 'EUR' && settings.bankAccountEUR !== undefined) { a.accountNum = settings.bankAccountEUR; _changed = true; }
                else if (c === 'RUB' && settings.bankAccountRUB !== undefined) { a.accountNum = settings.bankAccountRUB; _changed = true; }
            });
            if (_changed) saveFinanceAccounts(_fsSync.accounts);
        }
        settings.unp = document.getElementById('adminUnp').value.trim();
        settings.website = document.getElementById('adminWebsite').value.trim();
        settings.minOrder = parseFloat(document.getElementById('adminMinOrder').value) || 0;
        if (document.getElementById('adminEurRate')) settings.eurRate = parseFloat(document.getElementById('adminEurRate').value) || 3.50;
        if (document.getElementById('adminRubRate')) settings.rubRate = parseFloat(String(document.getElementById('adminRubRate').value).replace(',', '.')) || 0.0360;
        if (document.getElementById('adminRateMarkup')) settings.rateMarkup = parseFloat(document.getElementById('adminRateMarkup').value) || 0;
        settings.reserveHours = parseInt(document.getElementById('adminReserveHours').value) || 48;
        settings.preorderTerm = (document.getElementById('adminPreorderTerm')?.value || '10–14 раб. дн.').trim();
        settings.promoTitle = (document.getElementById('adminPromoTitle')?.value || '').trim();
        settings.promoText = (document.getElementById('adminPromoText')?.value || '').trim();
        const newPassEl = document.getElementById('adminNewPassword');
        if (newPassEl && newPassEl.value.trim()) {
            const np = newPassEl.value.trim();
            if (np.length < 4) {
                showNotice('Пароль администратора должен содержать минимум 4 символа.', 'Слишком короткий пароль', '⚠️');
                return;
            }
            settings.adminPassHash = await hashCode(np);
            newPassEl.value = '';
        }
        safeStorageSet('b2b_settings', settings);
        applySettingsToUI();
        const settingsDetails = document.getElementById('companySettingsDetails');
        if (settingsDetails) settingsDetails.open = false;
        showNotice('Настройки компании, реквизиты и курс валюты сохранены!', 'Сохранено', '✅');
    }

    function handlePromoImageUpload(e) {
        const file = e.target.files[0]; if (!file) return;
        compressImageFile(file, 1600, 320, function(compressed) {
            settings.promoImage = compressed;
            safeStorageSet('b2b_settings', settings);
            applySettingsToUI();
            if (window.crmUpdateStats) window.crmUpdateStats();
        });
    }
    function clearPromoImage() { settings.promoImage = ''; const inp = document.getElementById('adminPromoImageInput'); if (inp) inp.value = ''; safeStorageSet('b2b_settings', settings); applySettingsToUI(); if (window.crmUpdateStats) window.crmUpdateStats(); }

    function handleLogoUpload(e) {
        const file = e.target.files[0]; if (!file) return;
        compressImageFile(file, 420, 140, function(compressed) {
            settings.logo = compressed;
            safeStorageSet('b2b_settings', settings);
            applySettingsToUI();
        });
    }
    function clearLogoImage() { settings.logo = ''; const inp = document.getElementById('adminLogoInput'); if (inp) inp.value = ''; safeStorageSet('b2b_settings', settings); applySettingsToUI(); }
    function ensureRubRateSettingsField() {
        if (document.getElementById('adminRubRate')) return;
        const minOrderEl = document.getElementById('adminMinOrder');
        const anchorGroup = minOrderEl ? minOrderEl.closest('.form-group') : null;
        if (!anchorGroup || !anchorGroup.parentElement) return;
        const grp = document.createElement('div');
        grp.className = 'form-group';
        grp.innerHTML = '<label for="adminRubRate">Курс RUB НБРБ (за 1 RUB в BYN):</label><input type="number" step="0.0001" id="adminRubRate" placeholder="0.0360">';
        anchorGroup.after(grp);
    }

    function ensureExtraBankAccountFields() {
        const bynInput = document.getElementById('adminBankAccount');
        if (!bynInput) return;
        const bynGroup = bynInput.closest('.form-group');
        if (!bynGroup || !bynGroup.parentElement) return;
        const bynLabel = bynGroup.querySelector('label');
        if (bynLabel && bynLabel.textContent.trim() === 'Р/с:') {
            bynLabel.textContent = 'Р/с BYN:';
        }
        if (!document.getElementById('adminBankAccountEUR')) {
            const eurGroup = document.createElement('div');
            eurGroup.className = 'form-group';
            eurGroup.innerHTML = '<label for="adminBankAccountEUR">Р/с EUR:</label><input type="text" id="adminBankAccountEUR" placeholder="BY00 XXXX 0000 0000 0000 0000 0000">';
            const rubGroup = document.createElement('div');
            rubGroup.className = 'form-group';
            rubGroup.innerHTML = '<label for="adminBankAccountRUB">Р/с RUB:</label><input type="text" id="adminBankAccountRUB" placeholder="BY00 XXXX 0000 0000 0000 0000 0000">';
            bynGroup.after(eurGroup, rubGroup);
        }
    }

    function ensureSquareLogoSettingsField() {
        const logoInp = document.getElementById('adminLogoInput');
        if (!logoInp || document.getElementById('adminLogoSquareInput')) return;
        const mainGroup = logoInp.closest('.form-group');
        if (!mainGroup || !mainGroup.parentElement) return;
        const lbl = mainGroup.querySelector('label[for="adminLogoInput"]');
        if (lbl) lbl.textContent = 'Логотип в боковом меню (горизонтальный, SVG/PNG)';
        const wrap = document.createElement('div');
        wrap.className = 'form-group';
        wrap.id = 'adminLogoSquareGroup';
        wrap.innerHTML =
            '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
                '<label for="adminLogoSquareInput" style="margin:0;">Второй логотип для баннера (квадрат 200×200, SVG/PNG)</label>' +
                '<button type="button" id="clearLogoSquareBtn" onclick="clearSquareLogoImage()" style="display:none; background:none; border:0; color:var(--danger); font-size:11px; font-weight:600; cursor:pointer; padding:0 4px;">✕ удалить</button>' +
            '</div>' +
            '<div style="display:flex; align-items:center; gap:10px;">' +
                '<input type="file" id="adminLogoSquareInput" accept="image/*" onchange="handleSquareLogoUpload(event)" style="flex:1; padding:5px 8px; min-height:39px; font-size:13px;">' +
                '<img id="adminLogoSquarePreview" alt="Квадратный логотип" style="display:none; width:39px; height:39px; object-fit:contain; border:1px solid #dfe6f0; background:#f8fafc; padding:3px; flex-shrink:0;">' +
            '</div>';
        mainGroup.parentElement.insertBefore(wrap, mainGroup.nextSibling);

        if (!document.getElementById('adminLogoPreview')) {
            const row = document.createElement('div');
            row.style.cssText = 'display:flex; align-items:center; gap:10px;';
            logoInp.parentElement.insertBefore(row, logoInp);
            row.appendChild(logoInp);
            logoInp.style.flex = '1';
            const prev = document.createElement('img');
            prev.id = 'adminLogoPreview';
            prev.alt = 'Основной логотип';
            prev.style.cssText = 'display:none; width:112px; height:39px; object-fit:contain; border:1px solid #dfe6f0; background:#f8fafc; padding:3px; flex-shrink:0;';
            row.appendChild(prev);
        }

        const promoInp = document.getElementById('adminPromoImageInput');
        if (promoInp && !document.getElementById('adminPromoImagePreview')) {
            const pRow = document.createElement('div');
            pRow.style.cssText = 'display:flex; align-items:center; gap:10px;';
            promoInp.parentElement.insertBefore(pRow, promoInp);
            pRow.appendChild(promoInp);
            promoInp.style.flex = '1';
            const pPrev = document.createElement('img');
            pPrev.id = 'adminPromoImagePreview';
            pPrev.alt = 'Фото баннера';
            pPrev.style.cssText = 'display:none; width:112px; height:39px; object-fit:cover; border:1px solid #dfe6f0; background:#f8fafc; flex-shrink:0;';
            pRow.appendChild(pPrev);
        }
    }
    function handleSquareLogoUpload(e) {
        const file = e.target.files[0]; if (!file) return;
        compressImageFile(file, 200, 200, function(compressed) {
            settings.logoSquare = compressed;
            safeStorageSet('b2b_settings', settings);
            applySettingsToUI();
        });
    }
    function clearSquareLogoImage() {
        settings.logoSquare = '';
        const inp = document.getElementById('adminLogoSquareInput');
        if (inp) inp.value = '';
        safeStorageSet('b2b_settings', settings);
        applySettingsToUI();
    }

    let _clientSaldoFilter = 'all';
    function setClientSaldoFilter(mode) {
        _clientSaldoFilter = mode || 'all';
        renderClientsTable();
    }
    function ensureClientSaldoFilterBar() {
        const tbody = document.getElementById('clientsTableBody');
        if (!tbody) return;
        const tbl = tbody.closest('table');
        const tblWrap = tbl && tbl.parentElement ? tbl.parentElement : tbl;
        if (!tblWrap || !tblWrap.parentElement) return;
        let bar = document.getElementById('clientSaldoFilterBar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'clientSaldoFilterBar';
            bar.style.cssText = 'display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:10px;';
            bar.innerHTML =
                `<button type="button" class="btn btn-outline crm-btn-sm" data-csf="all" onclick="setClientSaldoFilter('all')">Все</button>` +
                `<button type="button" class="btn btn-outline crm-btn-sm" data-csf="debt" onclick="setClientSaldoFilter('debt')">С долгом</button>` +
                `<button type="button" class="btn btn-outline crm-btn-sm" data-csf="advance" onclick="setClientSaldoFilter('advance')">С авансом</button>` +
                `<span id="clientSaldoFilterCount" style="margin-left:auto; font-size:12px; color:var(--text-muted); font-weight:600;"></span>`;
            tblWrap.parentElement.insertBefore(bar, tblWrap);
        }
        bar.querySelectorAll('button[data-csf]').forEach(btn => {
            const act = btn.dataset.csf === _clientSaldoFilter;
            btn.className = act ? 'btn' : 'btn btn-outline';
        });
    }

    function renderClientsTable() {
        const tbody = document.getElementById('clientsTableBody');
        ensureClientSaldoFilterBar();
        const search = (document.getElementById('clientSearchInput')?.value || '').toLowerCase();
        const condFilter = document.getElementById('clientConditionFilter')?.value || 'all';
        const sortMode = document.getElementById('clientSort')?.value || 'default';
        let list = clients.map((c, idx) => ({ c, idx })).filter(({ c }) => {
            const matchText = c.name.toLowerCase().includes(search) || String(c.code || '').toLowerCase().includes(search);
            let matchCond = true;
            if (condFilter === 'has_discount') matchCond = c.discount > 0;
            else if (condFilter === 'has_delay') matchCond = c.delayDays > 0;
            const saldo = getClientRealSaldo(c);
            let matchSaldo = true;
            if (_clientSaldoFilter === 'debt') matchSaldo = saldo < -0.009;
            else if (_clientSaldoFilter === 'advance') matchSaldo = saldo > 0.009;
            return matchText && matchCond && matchSaldo;
        });
        const cntEl = document.getElementById('clientSaldoFilterCount');
        if (cntEl) cntEl.textContent = `Показано: ${list.length} из ${(clients || []).length}`;
        if (sortMode === 'name_asc') list.sort((a, b) => a.c.name.localeCompare(b.c.name));
        else if (sortMode === 'discount_desc') list.sort((a, b) => b.c.discount - a.c.discount);
        else if (sortMode === 'delay_desc') list.sort((a, b) => b.c.delayDays - a.c.delayDays);
        const clientsTh2 = tbody.closest('table')?.querySelector('thead th:nth-child(2)');
        if (clientsTh2 && clientsTh2.textContent.trim() !== 'Валюта') clientsTh2.textContent = 'Валюта';
                if (list.length === 0) { tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">Клиенты не найдены</td></tr>'; return; }
               tbody.innerHTML = list.map(({ c, idx }) => {
            const codeDisplay = c.codeHash ? `<span class="badge badge-green">🔒 Личный код (скрыт)</span>` : `<code>${c.code}</code>`;
                        const saldo = getClientRealSaldo(c);
            const cCurrRaw = (c.currency && ['BYN', 'RUB', 'EUR'].includes(c.currency)) ? c.currency : 'BYN';
            const cUnitHtml = cCurrRaw === 'BYN' ? BYN_ICON : ` ${escapeHtml(cCurrRaw)}`;
            let balanceHtml = `<span style="color: var(--text-muted); font-size: 12px;">0.00${cUnitHtml}</span>`;
            if (saldo > 0.009) {
                balanceHtml = `<span class="badge badge-green">+${saldo.toFixed(2)}${cUnitHtml}</span> <button type="button" class="btn btn-outline" style="padding:2px 8px; font-size:11px; margin-left:4px;" onclick="refundClientBalance(${idx}, ${saldo.toFixed(2)})" title="Оформить возврат предоплаты клиенту">Возврат</button>`;
            } else if (saldo < -0.009) {
                balanceHtml = `<span class="badge crm-badge-red">-${Math.abs(saldo).toFixed(2)}${cUnitHtml}</span>`;
            }

            const resetBtn = c.codeHash ? `<button class="btn btn-outline" style="padding:4px 10px; font-size:12px; color: var(--primary);" onclick="resetClientCode(${idx})">Сбросить код</button>` : '';
            const cCurr = escapeHtml((c.currency && ['BYN', 'RUB', 'EUR'].includes(c.currency)) ? c.currency : 'BYN');
            return `<tr><td><button type="button" class="crm-link-btn" onclick="openClientCard(${idx})" style="font-size:14px; text-align:left;" title="Открыть карточку операций и сверку">${escapeHtml(c.name)}</button></td><td><span class="badge badge-yellow">${cCurr}</span></td><td>${c.discount}%</td><td>${c.delayDays} дн.</td><td>${balanceHtml}</td>

                <td><div style="display: flex; gap: 6px; align-items: center;">${resetBtn}
                    <button class="btn btn-outline crm-btn-sm" onclick="editClient(${idx})">Изменить</button>
                </div></td></tr>`;
        }).join('');
    }


    function buildClientLedger(c) {
        if (!c) return { ops: [], prihod: 0, rashod: 0, saldo: 0 };
        const clientOrders = orders.filter(o => isOrderForClient(o, c));
        const ops = [];
        let prihod = 0, rashod = 0;
        clientOrders.forEach(o => {
            if (o.isShipped && o.status !== 'deleted') {
                const sum = +(Number(o.totalWithVat) || 0).toFixed(2);
                rashod = +(rashod + sum).toFixed(2);
                ops.push({ sortId: parseRuDateToTs(o.shippedAt || o.date, o.id + 0.5), kind: 'shipment', order: o, amount: sum });
            }
            if (Array.isArray(o.payments) && o.payments.length > 0) {
                o.payments.forEach((p, pIdx) => {
                    if (String(p.date || '').includes('зачёт')) return;
                    const pSum = +(Number(p.amount) || 0).toFixed(2);
                    if (pSum <= 0) return;
                    prihod = +(prihod + pSum).toFixed(2);
                    ops.push({ sortId: parseRuDateToTs(p.date, o.id + 0.1 + pIdx * 0.01), kind: 'order_pay', order: o, payment: p, paymentIdx: pIdx, amount: pSum });
                });
            } else if (o.status === 'paid') {
                const pSum = +(Number(o.totalWithVat) || 0).toFixed(2);
                prihod = +(prihod + pSum).toFixed(2);
                ops.push({ sortId: parseRuDateToTs(o.date, o.id + 0.1), kind: 'order_pay_legacy', order: o, paymentIdx: -1, amount: pSum });
            }
        });
        if (Array.isArray(c.directPayments)) {
            c.directPayments.forEach((dp, dpIdx) => {
                const dpSum = +(Number(dp.amount) || 0).toFixed(2);
                if (dpSum <= 0) return;
                prihod = +(prihod + dpSum).toFixed(2);
                ops.push({ sortId: dp.createdAt || parseRuDateToTs(dp.date, dpIdx), kind: 'direct_pay', payment: dp, directIdx: dpIdx, amount: dpSum });
            });
        }
        if (Array.isArray(c.refundHistory)) {
            c.refundHistory.forEach((r, rIdx) => {
                const rSum = +(Number(r.amount) || 0).toFixed(2);
                if (rSum <= 0) return;
                rashod = +(rashod + rSum).toFixed(2);
                ops.push({ sortId: r.createdAt || parseRuDateToTs(r.date, rIdx), kind: 'refund', refund: r, refundIdx: rIdx, amount: rSum });
            });
        }
        return { ops, prihod, rashod, saldo: +(prihod - rashod).toFixed(2) };
    }

    function getClientRealSaldo(c) {
        return buildClientLedger(c).saldo;
    }

        async function refundClientBalance(idx, maxOverride = null) {
        const c = clients[idx];
        if (!c) return;

        const realSaldo = Math.max(0, getClientRealSaldo(c));
        c.balance = realSaldo;
        safeStorageSet('b2b_clients', clients);

        const bal = realSaldo;
        if (bal <= 0.009) {
            showNotice('У клиента нет доступной переплаты для возврата.', 'Нет переплаты', 'ℹ️');
            return;
        }

        const _refCliCurr = (c.currency && ['BYN', 'RUB', 'EUR'].includes(c.currency)) ? c.currency : 'BYN';
        const rawVal = await showPrompt(
            `У клиента «${c.name}» числится переплата ${bal.toFixed(2)} ${_refCliCurr}. Укажите сумму возврата со счёта ${_refCliCurr} (или оставьте ${bal.toFixed(2)} для полного возврата):`,
            'Возврат переплаты клиенту',
            'number',
            `Сумма возврата в ${_refCliCurr}`,
            bal.toFixed(2)
        );
        if (rawVal === null) return;

        const refSum = parseFloat(String(rawVal).replace(',', '.'));
        if (isNaN(refSum) || refSum <= 0 || refSum > bal + 0.01) {
            showNotice(`Укажите корректную сумму от 0.01 до ${bal.toFixed(2)} ${_refCliCurr}.`, 'Ошибка суммы', '⚠️');
            return;
        }

        // Отвязываем возвращаемую сумму от оплаченных заказов/накладных (если они не закрыты свободным авансом)
        let toUnpay = +refSum.toFixed(2);
        const freeAdvance = Array.isArray(c.directPayments)
            ? c.directPayments.reduce((s, dp) => s + (Number(dp.amount) || 0), 0)
            : 0;
        const alreadyRefunded = Array.isArray(c.refundHistory)
            ? c.refundHistory.reduce((s, r) => s + (Number(r.amount) || 0), 0)
            : 0;
        const netFreeAdvance = Math.max(0, +(freeAdvance - alreadyRefunded).toFixed(2));
        toUnpay = Math.max(0, +(toUnpay - netFreeAdvance).toFixed(2));

        if (toUnpay > 0.009) {
            if (!Array.isArray(c.directPayments)) c.directPayments = [];
            const clientOrders = orders
                .filter(o => isOrderForClient(o, c))
                .sort((a, b) => b.id - a.id);

            clientOrders.forEach(o => {
                if (toUnpay <= 0.009) return;
                if (!Array.isArray(o.payments) || o.payments.length === 0) return;

                const keptPayments = [];
                o.payments.forEach(p => {
                    const pAmt = +(Number(p.amount) || 0).toFixed(2);
                    if (toUnpay > 0.009 && pAmt > 0 && !String(p.date || '').includes('зачёт')) {
                        const detachAmt = Math.min(pAmt, toUnpay);
                        c.directPayments.push({
                            createdAt: parseRuDateToTs(p.date, Date.now()),
                            date: p.date,
                            amount: detachAmt,
                            docNum: p.docNum || 'п/п',
                            note: `${p.note || 'Оплата'} (по сч. № ${o.invoiceNum})`
                        });
                        const leftOnOrder = +(pAmt - detachAmt).toFixed(2);
                        if (leftOnOrder > 0.009) {
                            keptPayments.push({ ...p, amount: leftOnOrder });
                        }
                        toUnpay = +(toUnpay - detachAmt).toFixed(2);
                    } else {
                        keptPayments.push(p);
                    }
                });

                o.payments = keptPayments;
                o.paidAmount = +(keptPayments.reduce((s, p) => s + (Number(p.amount) || 0), 0)).toFixed(2);
                if (o.status === 'paid' && o.paidAmount < (Number(o.totalWithVat) || 0) - 0.009) {
                    o.status = 'reserved';
                }
            });
            safeStorageSet('b2b_orders', orders);
        }

        if (!Array.isArray(c.refundHistory)) c.refundHistory = [];
        c.refundHistory.push({
            createdAt: Date.now(),
            date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            amount: +refSum.toFixed(2),
            note: 'возврат на счет'
        });
        syncClientBalance(c);
        safeStorageSet('b2b_clients', clients);
        if (typeof renderClientCard === 'function' && window.activeClientCardIdx === idx) renderClientCard();

        if (currentClient && String(currentClient.id) === String(c.id)) {
            currentClient.balance = c.balance;
        }
        renderClientsTable();
        renderOrdersTable();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice(`Возврат ${refSum.toFixed(2)} BYN зафиксирован. Остаток аванса клиента «${c.name}»: ${c.balance.toFixed(2)} BYN.`, 'Возврат выполнен', '✅');
    }

       function editClient(idx) {
        const c = clients[idx];
        document.getElementById('editClientId').value = c.id;
        document.getElementById('newClientName').value = c.name || '';
        document.getElementById('newClientUnp').value = c.unp || '';
        document.getElementById('newClientBank').value = c.bankAccount || '';
        document.getElementById('newClientLegalAddr').value = c.legalAddress || c.requisites || '';
        document.getElementById('newClientPostalAddr').value = c.postalAddress || '';
        document.getElementById('newClientPhone').value = c.phone || '';
        const codeInput = document.getElementById('newClientCode');
        if (c.codeHash) { codeInput.value = ''; codeInput.placeholder = '🔒 Защищен (только сброс)'; codeInput.disabled = true; codeInput.style.backgroundColor = '#f3f4f6'; }
        else { codeInput.value = c.code || ''; codeInput.placeholder = '1001'; codeInput.disabled = false; codeInput.style.backgroundColor = ''; }
        ensureClientCurrencyField();
        document.getElementById('newClientDiscount').value = c.discount;
        document.getElementById('newClientDelay').value = c.delayDays;
        const currEl = document.getElementById('newClientCurrency');
        if (currEl) currEl.value = (c.currency && ['BYN', 'RUB', 'EUR'].includes(c.currency)) ? c.currency : 'BYN';
        const noVatEl = document.getElementById('newClientNoVat');
        if (noVatEl) noVatEl.checked = c.noVat === true || (c.currency === 'RUB' && c.noVat !== false);
        document.getElementById('saveClientBtn').textContent = 'Сохранить';

                      const titleEl = document.getElementById('clientFormModalTitle');
        if (titleEl) titleEl.textContent = `👤 Редактирование клиента: ${c.name}`;
        const delBtn = document.getElementById('modalDeleteClientBtn');
        if (delBtn) delBtn.style.display = 'inline-flex';
        const resetCodeBtn = document.getElementById('modalResetClientCodeBtn');
        if (resetCodeBtn) resetCodeBtn.style.display = 'inline-flex';
        document.getElementById('clientFormModal').style.display = 'flex';
    }


    function stripUsdFromSupplierCurrencySelect() {
        const sel = document.getElementById('newSupplierCurrency');
        if (!sel) return;
        const opt = sel.querySelector('option[value="USD"]');
        if (opt) opt.remove();
        if (String(sel.value || '').toUpperCase() === 'USD') sel.value = 'EUR';
    }
    function importAdminNewOrderFromExcel(e) {
        const file = e && e.target && e.target.files ? e.target.files[0] : null;
        if (!file) return;
        const c = getAdminOrderSelectedClient();
        if (!c) {
            showNotice('Сначала выберите покупателя.', 'Не выбран клиент', '⚠️');
            e.target.value = '';
            return;
        }
        if (!requireXlsx()) { e.target.value = ''; return; }
        _readExcelWorkbookFromFile(file, (rows) => {
            try {
                if (!rows || rows.length === 0) {
                    showNotice('Файл Excel пуст.', 'Нет данных', '⚠️');
                    return;
                }
                let priceIsEur = false;
                for (let r = 0; r < Math.min(15, rows.length); r++) {
                    const row = rows[r] || [];
                    if (row.some(cell => /артикул|sku|код|part\s*(no|num)?|item\s*code/i.test(String(cell || '').trim()))) {
                        const priceCell = row.find(cell => /цена|cost|price|стоим|прайс/i.test(String(cell || '').trim()));
                        if (priceCell && /eur|евро|€/i.test(String(priceCell))) priceIsEur = true;
                        break;
                    }
                }
                const parsed = _parseSupplyExcelRows(rows);
                if (parsed.length === 0) {
                    showNotice('Не найдено строк с количеством > 0. Проверьте колонки: Артикул, Кол-во, Цена.', 'Пустая загрузка', '⚠️');
                    return;
                }

                const rate = getAdminOrderCustomRate() || ((Number(settings.eurRate) || 1) * (1 + (Number(settings.rateMarkup) || 0) / 100));
                const discFactor = 1 - (Number(c.discount) || 0) / 100;
                if (!window._adminNewOrderCustomPrices) window._adminNewOrderCustomPrices = {};
                const importOrder = Array.isArray(window._lastAdminOrderImportOrder) ? window._lastAdminOrderImportOrder.slice() : [];
                const seen = new Set(importOrder);
                const missingRows = [];
                let foundCount = 0;

                const addProdRowToNewOrder = (prod, { qty, cost }) => {
                    adminOrderCart[prod.sku] = (Number(adminOrderCart[prod.sku]) || 0) + qty;
                    if (cost > 0) {
                        if (priceIsEur) {
                            const eurWithVat = +cost.toFixed(3);
                            const priceByn = +((eurWithVat / 1.2) * rate).toFixed(3);
                            const baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
                            window._adminNewOrderCustomPrices[prod.sku] = { eurWithVat, priceByn, baseEur };
                        } else {
                            const priceByn = +cost.toFixed(3);
                            const eurWithVat = +((priceByn * 1.2) / rate).toFixed(3);
                            const baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
                            window._adminNewOrderCustomPrices[prod.sku] = { eurWithVat, priceByn, baseEur };
                        }
                    }
                    if (!seen.has(prod.sku)) {
                        seen.add(prod.sku);
                        importOrder.push(prod.sku);
                    }
                };

                parsed.forEach((row) => {
                    const skuKey = row.sku.toLowerCase();
                    const prod = products.find(p => String(p.sku || '').trim().toLowerCase() === skuKey);
                    if (prod) {
                        addProdRowToNewOrder(prod, row);
                        foundCount++;
                    } else {
                        missingRows.push(row);
                    }
                });

                window._lastAdminOrderImportOrder = importOrder;
                renderAdminNewOrderProducts();
                updateAdminNewOrderTotals();

                const missingQueue = _groupMissingRows(missingRows);
                if (missingQueue.length === 0) {
                    showNotice(`Загружено позиций из Excel: ${foundCount} (цены: ${priceIsEur ? 'EUR с НДС' : 'BYN без НДС / из прайса'}).`, 'Excel загружен', '✅');
                } else {
                    _openMissingSkuQueueModal(missingQueue, foundCount, (prod, row) => {
                        addProdRowToNewOrder(prod, row);
                    }, (summary) => {
                        window._lastAdminOrderImportOrder = importOrder;
                        renderAdminNewOrderProducts();
                        updateAdminNewOrderTotals();
                        showNotice(
                            `Загружено из каталога: ${summary.found}.${summary.added > 0 ? ` Создано и добавлено вручную: ${summary.added}.` : ''}${summary.skipped > 0 ? ` Пропущено: ${summary.skipped}.` : ''}`,
                            'Excel загружен',
                            summary.skipped > 0 ? 'ℹ️' : '✅'
                        );
                    });
                }
            } catch (err) {
                console.error(err);
                showNotice('Не удалось обработать файл Excel.', 'Ошибка файла', '⚠️');
            } finally {
                e.target.value = '';
            }
        }, (err) => {
            console.error(err);
            showNotice('Не удалось прочитать файл Excel. Проверьте формат (.xlsx / .xls / .csv).', 'Ошибка файла', '⚠️');
            e.target.value = '';
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', stripUsdFromSupplierCurrencySelect);
    } else {
        setTimeout(stripUsdFromSupplierCurrencySelect, 0);
    }

    function getDefaultEurRubRate() {
        const eur = Number(settings.eurRate) || 3.5;
        const rub = Number(settings.rubRate) || 0.036;
        return rub > 0 ? +(eur / rub).toFixed(4) : 95;
    }

    function getOrderCurrency(orderOrDraftOrClient) {
        if (!orderOrDraftOrClient) return 'BYN';
        if (orderOrDraftOrClient.currency && ['BYN', 'RUB', 'EUR'].includes(orderOrDraftOrClient.currency)) {
            return orderOrDraftOrClient.currency;
        }
        const cl = (clients || []).find(c =>
            (orderOrDraftOrClient.clientId !== undefined && orderOrDraftOrClient.clientId !== null && String(c.id) === String(orderOrDraftOrClient.clientId)) ||
            (orderOrDraftOrClient.clientName && String(c.name || '').trim() === String(orderOrDraftOrClient.clientName || '').trim())
        );
        return (cl && ['BYN', 'RUB', 'EUR'].includes(cl.currency)) ? cl.currency : 'BYN';
    }

    function getOrderCurrIcon(curr) {
        if (curr === 'RUB') return ' ₽';
        if (curr === 'EUR') return ' €';
        return BYN_ICON;
    }

    function getOrderVatRate(orderOrDraft) {
        if (!orderOrDraft) return 0.20;
        if (orderOrDraft.vatRate !== undefined && orderOrDraft.vatRate !== null) {
            return Number(orderOrDraft.vatRate) === 0 ? 0 : 0.20;
        }
        if (orderOrDraft.noVat === true) return 0;
        const cl = (clients || []).find(c =>
            (orderOrDraft.clientId !== undefined && String(c.id) === String(orderOrDraft.clientId)) ||
            (orderOrDraft.clientName && String(c.name || '').trim() === String(orderOrDraft.clientName || '').trim())
        );
        if (cl && (cl.noVat === true || (cl.currency === 'RUB' && cl.noVat !== false))) return 0;
        return 0.20;
    }

    function ensureClientCurrencyField() {
        const codeEl = document.getElementById('newClientCode');
        const codeGroup = codeEl ? (codeEl.closest('.form-group') || codeEl.parentElement) : null;
        const origCodeParent = codeGroup ? codeGroup.parentElement : null;
        if (codeGroup) {
            codeGroup.style.display = '';
            const lbl = codeGroup.querySelector('label[for="newClientCode"]') || codeGroup.querySelector('label');
            if (lbl) {
                lbl.textContent = '🔑 Пароль (код) для входа покупателя';
                lbl.style.whiteSpace = 'nowrap';
            }
            if (codeEl && !document.getElementById('modalResetClientCodeBtn')) {
                const row = document.createElement('div');
                row.style.cssText = 'display:flex; gap:6px; align-items:center;';
                codeEl.parentNode.insertBefore(row, codeEl);
                codeEl.style.flex = '1 1 auto';
                codeEl.style.minWidth = '0';
                row.appendChild(codeEl);
                const rBtn = document.createElement('button');
                rBtn.type = 'button';
                rBtn.id = 'modalResetClientCodeBtn';
                rBtn.className = 'btn btn-outline crm-btn-xs';
                rBtn.style.cssText = 'white-space:nowrap; height:38px; padding:0 10px;';
                rBtn.title = 'Сбросить пароль клиента на дефолтный временный код';
                rBtn.textContent = '↺ Сбросить';
                rBtn.onclick = async () => {
                    const editId = document.getElementById('editClientId')?.value;
                    if (!editId) return;
                    const idx = clients.findIndex(cl => String(cl.id) === String(editId));
                    if (idx < 0) return;
                    await resetClientCodeToDefault(idx);
                    const updated = clients[idx];
                    if (updated && !updated.codeHash) {
                        codeEl.value = updated.code || '';
                        codeEl.placeholder = '1001';
                        codeEl.disabled = false;
                        codeEl.style.backgroundColor = '';
                    }
                };
                row.appendChild(rBtn);
            }
        }
        if (!document.getElementById('newClientCurrency')) {
            const wrap = document.createElement('div');
            wrap.id = 'newClientCurrencyGroup';
            wrap.innerHTML =
                '<label for="newClientCurrency">Валюта клиента</label>' +
                '<select id="newClientCurrency" onchange="if(this.value===\'RUB\'){const nv=document.getElementById(\'newClientNoVat\');if(nv)nv.checked=true;}">' +
                    '<option value="BYN">BYN (руб.)</option>' +
                    '<option value="RUB">RUB (рос. руб.)</option>' +
                    '<option value="EUR">EUR (€)</option>' +
                '</select>' +
                '<label style="display:flex; align-items:center; gap:8px; margin-top:8px; font-size:12.5px; font-weight:600; color:#334155; cursor:pointer; user-select:none;">' +
                    '<input type="checkbox" id="newClientNoVat" style="width:16px; height:16px; min-width:16px; min-height:16px; max-width:16px; max-height:16px; flex:0 0 16px; accent-color:#9b6f5c; margin:0; cursor:pointer;">' +
                    '<span>Без НДС (ставка 0% — для РФ / RUB)</span>' +
                '</label>';
            if (origCodeParent) {
                origCodeParent.insertBefore(wrap, codeGroup);
            } else {
                const delayEl = document.getElementById('newClientDelay');
                const delayGroup = delayEl ? (delayEl.closest('.form-group') || delayEl.parentElement) : null;
                if (delayGroup && delayGroup.parentElement) delayGroup.parentElement.appendChild(wrap);
            }
        }
        // Переносим блок пароля в правый нижний угол, прямо над кнопками «Отмена» и «Сохранить»
        const saveBtn = document.getElementById('saveClientBtn');
        const footerRow = saveBtn ? (saveBtn.closest('.modal-actions') || saveBtn.parentElement?.parentElement || saveBtn.parentElement) : null;
        if (codeGroup && footerRow && footerRow.parentElement && codeGroup.dataset.movedAboveFooter !== '1') {
            const pwHolder = document.createElement('div');
            pwHolder.id = 'clientModalPasswordHolder';
            pwHolder.style.cssText = 'display:flex; justify-content:flex-end; margin-top:10px; margin-bottom:6px;';
            codeGroup.style.cssText = 'display:block; width:100%; max-width:340px; margin:0;';
            pwHolder.appendChild(codeGroup);
            footerRow.parentElement.insertBefore(pwHolder, footerRow);
            codeGroup.dataset.movedAboveFooter = '1';
        }
        return;

    }

    function generateUniqueClientCode() {
        let maxNum = 1000;
        (clients || []).forEach(cl => {
            const n = parseInt(String(cl.code || '').trim(), 10);
            if (Number.isFinite(n) && n >= maxNum) maxNum = n;
        });
        let candidate = String(maxNum + 1);
        while ((clients || []).some(cl => String(cl.code || '').trim() === candidate)) {
            maxNum += 1;
            candidate = String(maxNum + 1);
        }
        return candidate;
    }

    function openNewClientModal() {
        document.getElementById('editClientId').value = '';
        ['newClientName', 'newClientUnp', 'newClientBank', 'newClientLegalAddr', 'newClientPostalAddr', 'newClientPhone'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        const codeInput = document.getElementById('newClientCode');
        codeInput.value = '';
        codeInput.placeholder = '1001';
        codeInput.disabled = false;
        codeInput.style.backgroundColor = '';
        ensureClientCurrencyField();
        document.getElementById('newClientDiscount').value = 0;
        document.getElementById('newClientDelay').value = 0;
        const currEl = document.getElementById('newClientCurrency');
        if (currEl) currEl.value = 'BYN';
        const noVatEl = document.getElementById('newClientNoVat');
        if (noVatEl) noVatEl.checked = false;
        document.getElementById('saveClientBtn').textContent = 'Добавить';
        const titleEl = document.getElementById('clientFormModalTitle');
        if (titleEl) titleEl.textContent = '👤 Новый оптовый клиент';
        const delBtn = document.getElementById('modalDeleteClientBtn');
        if (delBtn) delBtn.style.display = 'none';
        document.getElementById('clientFormModal').style.display = 'flex';
    }

    function closeClientFormModal() {
        document.getElementById('clientFormModal').style.display = 'none';
    }

    async function deleteClientFromEditModal() {
        const editId = document.getElementById('editClientId').value;
        const idx = clients.findIndex(c => String(c.id) === String(editId));
        if (idx < 0) return;
        closeClientFormModal();
        await deleteClient(idx);
    }

        async function addClient() {
        const editId = document.getElementById('editClientId').value, name = document.getElementById('newClientName').value.trim();
        const unp = document.getElementById('newClientUnp').value.trim(), bankAccount = document.getElementById('newClientBank').value.trim();
        const legalAddress = document.getElementById('newClientLegalAddr').value.trim(), postalAddress = document.getElementById('newClientPostalAddr').value.trim();
        const phone = document.getElementById('newClientPhone').value.trim();
        const requisites = [legalAddress, unp ? `УНП ${unp}` : '', phone].filter(Boolean).join(', ');
        const codeInput = document.getElementById('newClientCode'), code = codeInput.value.trim();
        const discount = Math.min(100, Math.max(0, parseFloat(document.getElementById('newClientDiscount').value) || 0));
        const delayDays = Math.max(0, parseInt(document.getElementById('newClientDelay').value) || 0);
        const currEl = document.getElementById('newClientCurrency');
        const currency = (currEl && ['BYN', 'RUB', 'EUR'].includes(currEl.value)) ? currEl.value : 'BYN';
        if (!name) { showNotice('Укажите название клиента!', 'Заполните поля', '⚠️'); return; }
        const noVatEl = document.getElementById('newClientNoVat');
        const noVat = Boolean(noVatEl && noVatEl.checked);
        const extraFields = { name, unp, bankAccount, legalAddress, postalAddress, phone, requisites, discount, delayDays, currency, noVat };
        if (editId) {
            const idx = clients.findIndex(c => String(c.id) === String(editId));
            if (idx >= 0) {
                const existing = clients[idx];
                const finalCode = code || existing.code || generateUniqueClientCode();
                if (!existing.codeHash && code && code !== String(existing.code || '').trim()) {
                    const codeHash = await hashCode(finalCode);
                    if (clients.some(cl => String(cl.id) !== String(existing.id) && (cl.codeHash ? cl.codeHash === codeHash : String(cl.code || '').trim() === finalCode))) {
                        showNotice(`Код доступа «${finalCode}» уже используется другим клиентом. Укажите уникальный код.`, 'Дубликат кода', '⚠️');
                        return;
                    }
                }
                const oldName = String(existing.name || '').trim();
                clients[idx] = { ...existing, ...extraFields, code: existing.codeHash ? '' : finalCode, codeHash: existing.codeHash || '' };
                if (oldName !== name) {
                    let ordersUpdated = false;
                    orders.forEach(o => {
                        if ((o.clientId !== undefined && String(o.clientId) === String(existing.id)) || String(o.clientName || '').trim() === oldName) {
                            o.clientId = existing.id;
                            o.clientName = name;
                            ordersUpdated = true;
                        }
                    });
                    if (ordersUpdated) safeStorageSet('b2b_orders', orders);
                }
                if (currentClient && String(currentClient.id) === String(existing.id)) {
                    currentClient = clients[idx];
                }
            }
        } else {
            const newCode = code || generateUniqueClientCode();
            const codeHash = await hashCode(newCode);
            if (clients.some(cl => cl.codeHash ? cl.codeHash === codeHash : String(cl.code || '').trim() === newCode)) {
                showNotice(`Код доступа «${newCode}» уже используется другим клиентом. Укажите уникальный код.`, 'Дубликат кода', '⚠️');
                return;
            }
            clients.push({ id: Date.now(), ...extraFields, code: newCode, codeHash: '' });
        }
        safeStorageSet('b2b_clients', clients);
        renderClientsTable();
        renderOrdersTable();
        if (typeof renderClientCard === 'function' && window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined) {
            renderClientCard();
        }
        document.getElementById('editClientId').value = '';

        ['newClientName', 'newClientUnp', 'newClientBank', 'newClientLegalAddr', 'newClientPostalAddr', 'newClientPhone'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        codeInput.value = ''; codeInput.placeholder = '1001'; codeInput.disabled = false; codeInput.style.backgroundColor = '';
        document.getElementById('saveClientBtn').textContent = 'Добавить';
                closeClientFormModal();
    }

    async function resetClientCode(idx) {
        const c = clients[idx];
        if (!c) return;
        const newCode = await showPrompt(`Введите новый временный код/пароль для входа клиента «${c.name}»:`, 'Задать пароль клиента', 'text', 'Например: 1001 или Vist2025', c.code || c.defaultCode || '');
        if (!newCode || !newCode.trim()) return;
        const trimmed = newCode.trim();
        const newHash = await hashCode(trimmed);
        if (clients.some((cl, i) => i !== idx && (cl.codeHash ? cl.codeHash === newHash : String(cl.code || '').trim() === trimmed))) {
            showNotice(`Код/пароль «${trimmed}» уже используется другим клиентом. Укажите уникальный.`, 'Дубликат пароля', '⚠️');
            return;
        }
        if (!clients[idx].defaultCode && !clients[idx].codeHash && clients[idx].code) {
            clients[idx].defaultCode = String(clients[idx].code).trim();
        }
        clients[idx].code = trimmed;
        clients[idx].codeHash = '';
        safeStorageSet('b2b_clients', clients);
        renderClientsTable();
        if (typeof renderClientCard === 'function' && window.activeClientCardIdx === idx) renderClientCard();
        showNotice(`Временный пароль клиента «${c.name}» установлен: ${trimmed}\n\nКлиент может войти по нему и затем сменить пароль на свой в личном кабинете.`, 'Пароль сохранён', '✅');
    }
    async function resetClientCodeToDefault(idx) {
        const c = clients[idx];
        if (!c) return;
        const defCandidate = String(c.defaultCode || '').trim();
        let targetCode = defCandidate;
        if (!targetCode) {
            targetCode = generateUniqueClientCode();
        } else {
            const defHash = await hashCode(targetCode);
            const conflict = clients.some((cl, i) => i !== idx && (cl.codeHash ? cl.codeHash === defHash : String(cl.code || '').trim() === targetCode));
            if (conflict) targetCode = generateUniqueClientCode();
        }
        const ok = await showConfirm(
            `Сбросить пароль клиента «${c.name}» на дефолтный временный код «${targetCode}»?\n\nСтарый пароль клиента перестанет работать.`,
            'Сброс пароля на дефолтный',
            '↺'
        );
        if (!ok) return;
        clients[idx].defaultCode = targetCode;
        clients[idx].code = targetCode;
        clients[idx].codeHash = '';
        safeStorageSet('b2b_clients', clients);
        renderClientsTable();
        if (typeof renderClientCard === 'function' && window.activeClientCardIdx === idx) renderClientCard();
        showNotice(`Пароль клиента «${c.name}» сброшен на дефолтный: ${targetCode}`, 'Пароль сброшен', '✅');
    }
    async function deleteClient(idx) {
        const c = clients[idx];
        if (!c) return;
        const linkedCount = orders.filter(o => isOrderForClient(o, c) && o.status !== 'deleted').length;
        const warnExtra = linkedCount > 0 ? ` У клиента есть ${linkedCount} зак./счетов (они останутся в журнале).` : '';
        const pass = await showPrompt(
            `Для безвозвратного удаления клиента «${c.name}» введите пароль администратора:${warnExtra}`,
            'Удаление клиента',
            'password',
            'Введите пароль администратора'
        );
        if (pass === null) return;
        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }
        clients.splice(idx, 1);
        safeStorageSet('b2b_clients', clients);
        if (window.crmNavigate) window.crmNavigate('admin-clients');
        else renderClientsTable();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice(`Клиент «${c.name}» удалён.`, 'Удалено', '🗑️');
    }

    function handleExcelSelect(e) {
        if (!requireXlsx()) return;
        const file = e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const workbook = XLSX.read(new Uint8Array(evt.target.result), { type: 'array' });
                rawExcelRows = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 1 });
                if (rawExcelRows.length < 2) { showNotice('Файл пустой или не содержит данных!', 'Ошибка чтения файла', '📄'); return; }
                showMappingUI(rawExcelRows);
            } catch (err) {
                showNotice('Не удалось прочитать файл Excel. Проверьте формат файла (.xlsx, .xls, .csv).', 'Ошибка файла', '⚠️');
            }
        };
        reader.readAsArrayBuffer(file);
    }

    function showMappingUI(rows) {
        let colCount = 0, headerRowIdx = 0;
        for (let r = 0; r < Math.min(rows.length, 15); r++) if (rows[r] && rows[r].length > colCount) { colCount = rows[r].length; headerRowIdx = r; }
        const fields = [
            { key: 'sku', label: 'Артикул *' }, { key: 'name', label: 'Наименование *' }, { key: 'price', label: 'Базовая цена *' },
            { key: 'stock', label: 'Остаток' }, { key: 'unit', label: 'Ед. изм. (шт, компл)' }, { key: 'category', label: 'Категория' }, { key: 'weight', label: 'Вес 1 шт (кг)' }, { key: 'packQty', label: 'Норма упаковки' }
        ];
        let optionsHtml = '<option value="-1">-- Не использовать --</option>';
        for (let i = 0; i < colCount; i++) optionsHtml += `<option value="${i}">Колонка ${i + 1} (${escapeHtml(rows[headerRowIdx][i] || `Колонка ${i + 1}`)})</option>`;
        document.getElementById('mappingSelectors').innerHTML = fields.map(f => `<div><label>${f.label}</label><select id="map_${f.key}">${optionsHtml}</select></div>`).join('');
        fields.forEach((f, idx) => { if (f.key !== 'packQty' && idx < colCount) document.getElementById(`map_${f.key}`).value = idx; });
        const _hdrLower = (rows[headerRowIdx] || []).map(h => String(h || '').toLowerCase());
        const _packAutoIdx = _hdrLower.findIndex(h => h.includes('упак') || h.includes('норма') || h.includes('кратн') || h.includes('pack'));
        if (_packAutoIdx >= 0 && document.getElementById('map_packQty')) document.getElementById('map_packQty').value = _packAutoIdx;
        document.getElementById('previewTable').innerHTML = rows.slice(0, 5).map((r, rIdx) => `<tr>${r.map(cell => `<${rIdx===0?'th':'td'}>${escapeHtml(cell ?? '')}</${rIdx===0?'th':'td'}>`).join('')}</tr>`).join('');
        document.getElementById('mappingArea').classList.remove('hidden');
    }

        function openPriceManageModal() {
        document.getElementById('priceManageModal').style.display = 'flex';
    }

    function closePriceManageModal() {
        window._editingProductSku = null;
        document.getElementById('priceManageModal').style.display = 'none';
    }

    function applyImportedPrice() {
        const idxSku = parseInt(document.getElementById('map_sku').value), idxName = parseInt(document.getElementById('map_name').value), idxPrice = parseInt(document.getElementById('map_price').value);
        const idxStock = parseInt(document.getElementById('map_stock').value), idxUnit = parseInt(document.getElementById('map_unit').value), idxCat = parseInt(document.getElementById('map_category').value), idxWeight = parseInt(document.getElementById('map_weight').value), idxPackQty = parseInt(document.getElementById('map_packQty')?.value ?? '-1', 10);
        const importMode = document.getElementById('importModeSelect')?.value || 'merge';
        if (idxSku < 0 || idxName < 0 || idxPrice < 0) { showNotice('Обязательно укажите колонки для Артикула, Наименования и Цены!', 'Не выбраны колонки', '⚠️'); return; }
        const imported = [];
        for (let i = 1; i < rawExcelRows.length; i++) {
            const r = rawExcelRows[i]; if (!r || !r[idxName] || r[idxPrice] === undefined) continue;
            const skuText = String(r[idxSku] || '').trim().toLowerCase(), nameText = String(r[idxName] || '').trim().toLowerCase();
            if (skuText === 'артикул' || nameText === 'наименование') continue;
            const cleanPrice = parseFloat(String(r[idxPrice]).replace(/[^\d.,]/g, '').replace(',', '.'));
            if (isNaN(cleanPrice)) continue;
            const skuStr = String(r[idxSku] || `ART-${i}`).trim();
            imported.push({
                sku: skuStr, name: String(r[idxName]).trim(), price: cleanPrice,
                stock: idxStock >= 0 ? (parseInt(r[idxStock]) || 0) : null,
                unit: idxUnit >= 0 ? String(r[idxUnit] || 'шт.').trim() : null,
                category: idxCat >= 0 ? String(r[idxCat] || 'Общий каталог').trim() : null,
                weight: idxWeight >= 0 ? (parseFloat(String(r[idxWeight]).replace(',', '.')) || 0) : null,
                packQty: idxPackQty >= 0 ? Math.max(0, parseInt(String(r[idxPackQty] || '').replace(/[^\d]/g, ''), 10) || 0) : null
            });
        }
        if (imported.length === 0) { showNotice('Не удалось распознать товары. Проверьте колонку с ценой.', 'Ошибка импорта', '⚠️'); return; }

        let addedCount = 0, updatedCount = 0;
        if (importMode === 'replace') {
            const prevBySku = new Map((products || []).map(p => [String(p.sku).toLowerCase(), p]));
            products = imported.map(item => {
                const prev = prevBySku.get(item.sku.toLowerCase());
                return {
                    ...(prev || {}),
                    sku: item.sku,
                    name: item.name,
                    price: item.price,
                    stock: item.stock !== null ? item.stock : (prev ? prev.stock : 0),
                    unit: item.unit || (prev && prev.unit) || 'шт.',
                    category: item.category || (prev && prev.category) || 'Общий каталог',
                    weight: item.weight !== null ? item.weight : ((prev && prev.weight) || 0),
                    packQty: item.packQty !== null ? item.packQty : ((prev && prev.packQty) || 0)
                };
            });
            addedCount = products.length;
        } else {
            const bySku = new Map((products || []).map((p, idx) => [String(p.sku).toLowerCase(), idx]));
            imported.forEach(item => {
                const key = item.sku.toLowerCase();
                if (bySku.has(key)) {
                    const idx = bySku.get(key);
                    const prev = products[idx];
                    products[idx] = {
                        ...prev,
                        sku: item.sku,
                        name: item.name,
                        price: item.price,
                        stock: item.stock !== null ? item.stock : (prev.stock || 0),
                        unit: item.unit || prev.unit || 'шт.',
                        category: item.category || prev.category || 'Общий каталог',
                        weight: item.weight !== null ? item.weight : (prev.weight || 0),
                        packQty: item.packQty !== null ? item.packQty : (prev.packQty || 0)
                    };
                    updatedCount++;
                } else {
                    products.push({
                        sku: item.sku,
                        name: item.name,
                        price: item.price,
                        stock: item.stock !== null ? item.stock : 0,
                        unit: item.unit || 'шт.',
                        category: item.category || 'Общий каталог',
                        weight: item.weight !== null ? item.weight : 0,
                        packQty: item.packQty !== null ? item.packQty : 0
                    });
                    bySku.set(key, products.length - 1);
                    addedCount++;
                }
            });
        }
        safeStorageSet('b2b_products', products); populateCategories(); renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (currentClient) renderCatalog(true);
        if (window.crmUpdateStats) window.crmUpdateStats();
        closePriceManageModal();
        const msg = importMode === 'replace'
            ? `Прайс-лист заменён, загружено товаров: ${addedCount} шт.!`
            : `Импорт завершён: обновлено ${updatedCount} поз., добавлено ${addedCount} новых (всего в прайсе: ${products.length}).`;
        showNotice(msg, 'Прайс загружен', '📊');
    }

    function exportAllDataBackup() {
        const backup = {
            version: 1,
            exportedAt: new Date().toISOString(),
            settings,
            clients,
            products,
            orders,
            suppliers,
            supplies,
            invoiceNum: parseInt(localStorage.getItem('b2b_invoice_num')) || 32,
            invoiceNumYear: parseInt(localStorage.getItem('b2b_invoice_num_year')) || new Date().getFullYear(),
            bankAccounts: JSON.parse(localStorage.getItem('b2b_bank_accounts') || 'null'),
            expenses: JSON.parse(localStorage.getItem('b2b_expenses') || 'null'),
            accountTransfers: JSON.parse(localStorage.getItem('b2b_account_transfers') || 'null'),
            expenseCategories: JSON.parse(localStorage.getItem('b2b_expense_categories') || 'null'),
            hiddenExpenseCategories: JSON.parse(localStorage.getItem('b2b_hidden_expense_categories') || 'null'),
            costPriceCategories: JSON.parse(localStorage.getItem('b2b_cost_price_categories') || 'null')
        };
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `B2B_CRM_Backup_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        settings.lastBackupAt = backup.exportedAt;
        safeStorageSet('b2b_settings', settings);
        updateLastBackupHint();
        showToast('Резервная копия базы сохранена', 'success');
    }

    function maybeRemindBackup() {
        if (sessionStorage.getItem('b2b_backup_reminded') === '1') return;
        const last = settings && settings.lastBackupAt ? Date.parse(settings.lastBackupAt) : 0;
        const daysAgo = last ? Math.floor((Date.now() - last) / 86400000) : 999;
        if (daysAgo >= 7) {
            sessionStorage.setItem('b2b_backup_reminded', '1');
            const msg = last
                ? `Последний бэкап базы был ${daysAgo} дн. назад. Рекомендуем сохранить копию в Настройках.`
                : 'Вы ещё не делали резервную копию базы (.json). Сделайте это в разделе «Настройки».';
            setTimeout(() => showToast(msg, 'warn'), 800);
        }
    }

    function importAllDataBackup(e) {
        const file = e.target.files[0];
        e.target.value = '';
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async function(evt) {
            try {
                const data = JSON.parse(evt.target.result);
                if (!data || typeof data !== 'object' || (!Array.isArray(data.products) && !Array.isArray(data.clients))) {
                    showNotice('Файл не похож на резервную копию этой CRM.', 'Ошибка бэкапа', '⚠️');
                    return;
                }
                const ok = await showConfirm('Текущие данные будут заменены данными из резервной копии. Продолжить?', 'Восстановление из бэкапа', '📥', 'Восстановить', true);
                if (!ok) return;
                if (data.settings) safeStorageSet('b2b_settings', data.settings);
                if (Array.isArray(data.clients)) safeStorageSet('b2b_clients', data.clients);
                if (Array.isArray(data.products)) safeStorageSet('b2b_products', data.products);
                if (Array.isArray(data.orders)) safeStorageSet('b2b_orders', data.orders);
                if (Array.isArray(data.suppliers)) safeStorageSet('b2b_suppliers', data.suppliers);
                if (Array.isArray(data.supplies)) safeStorageSet('b2b_supplies', data.supplies);
                const maxInv = Array.isArray(data.orders)
                    ? data.orders.reduce((m, o) => Math.max(m, parseInt(o && o.invoiceNum, 10) || 0), 0)
                    : 0;
                const nextInv = Math.max(parseInt(data.invoiceNum, 10) || 0, maxInv);
                if (nextInv > 0) safeStorageSetRaw('b2b_invoice_num', String(nextInv));
                if (data.invoiceNumYear) safeStorageSetRaw('b2b_invoice_num_year', String(data.invoiceNumYear));
                if (Array.isArray(data.bankAccounts)) safeStorageSet('b2b_bank_accounts', data.bankAccounts);
                if (Array.isArray(data.expenses)) safeStorageSet('b2b_expenses', data.expenses);
                if (Array.isArray(data.accountTransfers)) safeStorageSet('b2b_account_transfers', data.accountTransfers);
                if (Array.isArray(data.expenseCategories)) safeStorageSet('b2b_expense_categories', data.expenseCategories);
                if (Array.isArray(data.hiddenExpenseCategories)) safeStorageSet('b2b_hidden_expense_categories', data.hiddenExpenseCategories);
                if (Array.isArray(data.costPriceCategories)) safeStorageSet('b2b_cost_price_categories', data.costPriceCategories);
                location.reload();
            } catch (err) {
                showNotice('Не удалось прочитать JSON-файл резервной копии.', 'Ошибка чтения', '⚠️');
            }
        };
        reader.readAsText(file);
    }

    async function resetDemoData() {
        const ok = await showConfirm('Сбросить все настройки, клиентов, поставщиков, поставки, заказы, прайс, счета, расходы и переводы к исходным значениям?', 'Полный сброс данных', '⚠️', 'Сбросить всё', true);
        if (!ok) return; ['b2b_settings', 'b2b_clients', 'b2b_products', 'b2b_orders', 'b2b_invoice_num', 'b2b_invoice_num_year', 'b2b_suppliers', 'b2b_supplies', 'b2b_bank_accounts', 'b2b_expenses', 'b2b_expense_categories', 'b2b_hidden_expense_categories', 'b2b_cost_price_categories', 'b2b_account_transfers', 'b2b_table_page_sizes'].forEach(k => localStorage.removeItem(k)); location.reload();
    }

    async function clearPriceList() {
        const ok = await showConfirm('Удалить все загруженные товары из каталога?', 'Очистка прайс-листа', '🗑️', 'Очистить', true);
        if (!ok) return; products = []; safeStorageSet('b2b_products', products); populateCategories(); renderAdminProducts(); if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView(); if (currentClient) renderCatalog(true);
        closePriceManageModal();
        showNotice('Прайс-лист полностью очищен!', 'Готово', '✅');
    }

    function formatPackQtyBadge(p) {
        const pq = Number(p && p.packQty) || 0;
        return pq > 0
            ? `<span style="font-size:12px; font-weight:600; color:#334155;">${pq}</span>`
            : `<span style="color:#94a3b8;">—</span>`;
    }

    function getProductPackQty(sku) {
        const prod = (products || []).find(x => String(x.sku).trim() === String(sku).trim());
        return prod ? (Number(prod.packQty) || 0) : 0;
    }

    function addSingleProduct() {
        const sku = document.getElementById('singleSku').value.trim(), name = document.getElementById('singleName').value.trim();
        const price = parseFloat(document.getElementById('singlePrice').value), stock = parseInt(document.getElementById('singleStock').value) || 0;
        const unit = (document.getElementById('singleUnit')?.value || 'шт.').trim() || 'шт.';
        const weight = Math.max(0, parseFloat(document.getElementById('singleWeight')?.value) || 0);
        const packQty = Math.max(0, parseInt(document.getElementById('singlePackQty')?.value, 10) || 0);
        const category = document.getElementById('singleCat').value.trim() || 'Общий каталог';
        if (!sku || !name || isNaN(price)) { showNotice('Заполните Артикул, Наименование и Цену в EUR!', 'Заполните поля', '⚠️'); return; }
        const editingSku = window._editingProductSku ? String(window._editingProductSku).trim() : null;
        const dupIdx = products.findIndex(p => String(p.sku || '').trim().toLowerCase() === sku.toLowerCase());
        if (!editingSku) {
            if (dupIdx >= 0) {
                showNotice(`Артикул «${sku}» уже существует в прайс-листе («${products[dupIdx].name}»). Дублирование артикулов запрещено — введите уникальный код или отредактируйте существующий товар.`, 'Дубликат артикула', '⚠️');
                return;
            }
            products.unshift({ sku, name, price, stock, category, unit, weight, packQty });
        } else {
            const editingIdx = products.findIndex(p => String(p.sku || '').trim().toLowerCase() === editingSku.toLowerCase());
            if (dupIdx >= 0 && dupIdx !== editingIdx) {
                showNotice(`Артикул «${sku}» уже занят другим товаром («${products[dupIdx].name}»). Дублирование артикулов запрещено.`, 'Дубликат артикула', '⚠️');
                return;
            }
            if (editingIdx >= 0) {
                const prev = products[editingIdx];
                products[editingIdx] = { ...prev, sku, name, price, stock, unit, weight, packQty, category };
            } else {
                products.unshift({ sku, name, price, stock, category, unit, weight, packQty });
            }
        }
        const existingIdx = editingSku ? 0 : -1;
        window._editingProductSku = null;
        safeStorageSet('b2b_products', products); populateCategories(); renderAdminProducts(); if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView(); if (currentClient) renderCatalog(true);
        document.getElementById('singleSku').value = ''; document.getElementById('singleName').value = ''; document.getElementById('singlePrice').value = '';
        if (document.getElementById('singleUnit')) document.getElementById('singleUnit').value = 'шт.';
        if (document.getElementById('singleWeight')) document.getElementById('singleWeight').value = '';
        if (document.getElementById('singlePackQty')) document.getElementById('singlePackQty').value = '';
        closePriceManageModal();
        showToast(existingIdx >= 0 ? `Артикул ${sku} обновлён` : `Товар ${sku} добавлен`, 'success');
    }

    var _selectedAdminSkus = window._selectedAdminSkus || (window._selectedAdminSkus = new Set());
    var _lastAdminSkuCheckIdx = -1;
    var _lastAdminVisibleSkus = [];

    function getSkuMovementLockInfo(sku) {
        const key = String(sku || '').trim().toLowerCase();
        if (!key) return { locked: false, orderCount: 0, supplyCount: 0, shippedCount: 0, reason: '' };
        let orderCount = 0, shippedCount = 0, supplyCount = 0;
        (orders || []).forEach(o => {
            if (!o || o.status === 'deleted') return;
            const has = Array.isArray(o.items) && o.items.some(it => String(it.sku || '').trim().toLowerCase() === key);
            if (has) {
                orderCount++;
                if (o.isShipped || o.status === 'paid') shippedCount++;
            }
        });
        (supplies || []).forEach(s => {
            if (!s || s.status === 'deleted') return;
            const has = Array.isArray(s.items) && s.items.some(it => String(it.sku || '').trim().toLowerCase() === key);
            if (has) supplyCount++;
        });
        const locked = orderCount > 0 || supplyCount > 0;
        const parts = [];
        if (orderCount > 0) parts.push(`заказов: ${orderCount}${shippedCount > 0 ? ` (отгруж.: ${shippedCount})` : ''}`);
        if (supplyCount > 0) parts.push(`поставок: ${supplyCount}`);
        const reason = locked ? `Нельзя удалить — есть движения (${parts.join(', ')})` : '';
        return { locked, orderCount, supplyCount, shippedCount, reason };
    }

    function ensureAdminProdBulkBar() {
        const tbody = document.getElementById('adminProductsTableBody');
        if (!tbody) return null;
        const tblWrap = tbody.closest('table')?.parentElement;
        if (!tblWrap || !tblWrap.parentNode) return null;
        let bar = document.getElementById('adminProdBulkBar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'adminProdBulkBar';
            bar.style.cssText = 'display:none; align-items:center; gap:10px; flex-wrap:wrap; padding:8px 12px; margin-bottom:8px; background:#fef2f2; border:1px solid #fecaca; border-radius:8px; font-size:13px;';
            tblWrap.parentNode.insertBefore(bar, tblWrap);
        }
        return bar;
    }

    function updateAdminProdBulkBar() {
        const bar = ensureAdminProdBulkBar();
        if (!bar) return;
        const count = _selectedAdminSkus.size;
        if (count === 0) {
            bar.style.display = 'none';
            bar.innerHTML = '';
        } else {
            bar.style.display = 'flex';
            bar.innerHTML =
                `<span style="color:#991b1b; font-weight:600;">Выбрано позиций: ${count}</span>` +
                `<button type="button" class="btn btn-danger crm-btn-sm" onclick="deleteSelectedProducts()">🗑 Удалить выбранные (${count})</button>` +
                `<button type="button" class="btn btn-outline crm-btn-sm" onclick="clearAdminProductSelection()">Снять выделение</button>`;
        }
        const checkAll = document.getElementById('adminProdCheckAll');
        if (checkAll) {
            const deletable = _lastAdminVisibleSkus.filter(sk => !getSkuMovementLockInfo(sk).locked);
            checkAll.disabled = deletable.length === 0;
            checkAll.checked = deletable.length > 0 && deletable.every(sk => _selectedAdminSkus.has(sk));
        }
    }

    function toggleAdminProductCheck(sku, idx, event) {
        const lock = getSkuMovementLockInfo(sku);
        if (lock.locked) return;
        const checked = event && event.target ? Boolean(event.target.checked) : !_selectedAdminSkus.has(sku);
        if (event && event.shiftKey && _lastAdminSkuCheckIdx >= 0 && _lastAdminSkuCheckIdx !== idx) {
            const start = Math.min(_lastAdminSkuCheckIdx, idx);
            const end = Math.max(_lastAdminSkuCheckIdx, idx);
            for (let i = start; i <= end; i++) {
                const s = _lastAdminVisibleSkus[i];
                if (!s || getSkuMovementLockInfo(s).locked) continue;
                if (checked) _selectedAdminSkus.add(s);
                else _selectedAdminSkus.delete(s);
            }
            renderAdminProducts();
        } else {
            if (checked) _selectedAdminSkus.add(sku);
            else _selectedAdminSkus.delete(sku);
            updateAdminProdBulkBar();
        }
        _lastAdminSkuCheckIdx = idx;
    }

    function toggleAllAdminProducts(checked) {
        _lastAdminVisibleSkus.forEach(sk => {
            if (getSkuMovementLockInfo(sk).locked) return;
            if (checked) _selectedAdminSkus.add(sk);
            else _selectedAdminSkus.delete(sk);
        });
        renderAdminProducts();
    }

    function clearAdminProductSelection() {
        _selectedAdminSkus.clear();
        _lastAdminSkuCheckIdx = -1;
        renderAdminProducts();
    }

    async function deleteSelectedProducts() {
        const selected = Array.from(_selectedAdminSkus);
        if (selected.length === 0) return;
        const canDelete = [];
        let protectedCount = 0;
        selected.forEach(sk => {
            if (getSkuMovementLockInfo(sk).locked) protectedCount++;
            else canDelete.push(sk);
        });
        if (canDelete.length === 0) {
            showNotice(`Все выбранные артикулы (${protectedCount}) защищены от удаления, так как по ним уже были движения в заказах или поставках.`, 'Удаление невозможно', '🔒');
            _selectedAdminSkus.clear();
            renderAdminProducts();
            return;
        }
        const warnExtra = protectedCount > 0 ? ` Пропущено (есть движения): ${protectedCount}.` : '';
        const ok = await showConfirm(`Удалить выбранные артикулы (${canDelete.length} шт.) из прайс-листа?${warnExtra}`, 'Массовое удаление', '🗑️', 'Удалить', true);
        if (!ok) return;
        const delSet = new Set(canDelete.map(s => String(s)));
        products = products.filter(p => !delSet.has(String(p.sku)));
        _selectedAdminSkus.clear();
        _lastAdminSkuCheckIdx = -1;
        safeStorageSet('b2b_products', products);
        populateCategories();
        renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (currentClient) renderCatalog(true);
        showNotice(`Удалено артикулов: ${canDelete.length}.${protectedCount > 0 ? ` Защищено (есть движения): ${protectedCount}.` : ''}`, 'Готово', '✅');
    }

    function renderAdminProducts() {
        const tbody = document.getElementById('adminProductsTableBody'); if (!tbody) return;
        const pTbl = tbody.closest('table');
        const pScrollWrap = pTbl ? pTbl.parentElement : null;
        if (pScrollWrap && pScrollWrap.style) {
            pScrollWrap.style.maxHeight = 'none';
            pScrollWrap.style.overflowY = 'visible';
            pScrollWrap.style.overflowX = 'auto';
        }
        const pHeadRow = pTbl ? pTbl.querySelector('thead tr') : null;
        if (pHeadRow && pHeadRow.children.length !== 7) {
            pHeadRow.innerHTML =
                '<th style="width:36px; text-align:center;"><input type="checkbox" id="adminProdCheckAll" title="Выбрать все доступные для удаления" onchange="toggleAllAdminProducts(this.checked)" style="cursor:pointer;"></th>' +
                '<th>Артикул</th><th>Наименование</th><th style="text-align:center;">Уп. норма</th><th>Цена (EUR)</th><th>Остаток</th><th>Действие</th>';
        }
        const search = (document.getElementById('adminProductSearch')?.value || '').toLowerCase();
        const matches = products.filter(p => String(p.sku || '').toLowerCase().includes(search) || String(p.name || '').toLowerCase().includes(search));
        const filtered = matches.slice().sort((a, b) => {
            const imp = Array.isArray(window._lastAdminOrderImportOrder) ? window._lastAdminOrderImportOrder : [];
            if (imp.length > 0) {
                const ia = imp.indexOf(a.sku);
                const ib = imp.indexOf(b.sku);
                if (ia >= 0 && ib >= 0) return ia - ib;
                if (ia >= 0) return -1;
                if (ib >= 0) return 1;
            }
            return String(a.sku || '').localeCompare(String(b.sku || ''), 'ru', { numeric: true, sensitivity: 'base' });
        });
        _lastAdminVisibleSkus = filtered.map(p => p.sku);

        tbody.innerHTML = filtered.map((p, idx) => {
            const safeSku = escapeJsStr(p.sku);
            const lock = getSkuMovementLockInfo(p.sku);
            if (lock.locked && _selectedAdminSkus.has(p.sku)) _selectedAdminSkus.delete(p.sku);
            const isChecked = !lock.locked && _selectedAdminSkus.has(p.sku);
            const checkHtml = lock.locked
                ? `<input type="checkbox" disabled title="${escapeHtml(lock.reason)}" style="opacity:0.35; cursor:not-allowed;">`
                : `<input type="checkbox" ${isChecked ? 'checked' : ''} onclick="toggleAdminProductCheck('${safeSku}', ${idx}, event)" style="cursor:pointer;">`;
            const delBtn = lock.locked
                ? `<button type="button" class="btn btn-outline crm-btn-sm" onclick="deleteSingleProduct('${safeSku}')" title="${escapeHtml(lock.reason)}" style="opacity:0.65;">🔒 В базе</button>`
                : `<button type="button" class="btn btn-danger crm-btn-sm" onclick="deleteSingleProduct('${safeSku}')">Удалить</button>`;
            return `<tr>` +
                `<td style="text-align:center;">${checkHtml}</td>` +
                `<td><strong>${escapeHtml(p.sku)}</strong></td>` +
                `<td>${escapeHtml(p.name)}</td>` +
                `<td style="text-align:center;">${formatPackQtyBadge(p)}</td>` +
                `<td>${(parseFloat(p.price) || 0).toFixed(3)} €</td>` +
                `<td style="cursor:pointer; user-select:none;" title="Двойной клик — движение по артикулу" ondblclick="openSkuMovementModal('${safeSku}')">${p.stock} ${escapeHtml(p.unit || 'шт.')}</td>` +
                `<td><div style="display: flex; gap: 6px; align-items: center;">` +
                    `<button type="button" class="btn btn-outline crm-btn-sm" onclick="editSingleProduct('${safeSku}')">Изменить</button>` +
                    delBtn +
                `</div></td>` +
            `</tr>`;
        }).join('');
        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--text-muted);">Товары не найдены</td></tr>';
        }
        updateAdminProdBulkBar();
        const priceHint = document.getElementById('priceListSummaryHint');
        if (priceHint) {
            priceHint.textContent = search
                ? `(Найдено: ${matches.length} из ${products.length} поз.)`
                : `(В каталоге: ${products.length} поз.)`;
        }
        if (typeof ensureResetUnreceivedStocksBtn === 'function') ensureResetUnreceivedStocksBtn();
        if (typeof applyTablePagination === 'function') {
            applyTablePagination('adminProductsTableBody', 'adminProducts');
        }
    }


    function ensureResetUnreceivedStocksBtn() {
        const hint = document.getElementById('priceListSummaryHint');
        if (!hint || !hint.parentNode) return;
        let btn = document.getElementById('resetUnreceivedStocksBtn');
        if (!btn) {
            btn = document.createElement('button');
            btn.id = 'resetUnreceivedStocksBtn';
            btn.type = 'button';
            btn.className = 'btn btn-outline crm-btn-sm';
            btn.style.cssText = 'margin-left:10px; font-size:12px; padding:4px 10px; border-color:#f59e0b; color:#92400e; background:#fffbeb;';
            btn.textContent = 'Обнулить неоприходованные остатки';
            btn.title = 'Обнулит складской остаток (до 0) только у товаров, по которым нет проведённых приходов (received). Норма упаковки и заказы «В пути» сохранятся.';
            btn.onclick = resetUnreceivedProductStocks;
            hint.parentNode.appendChild(btn);
        }
    }

    async function resetUnreceivedProductStocks() {
        const receivedSkus = new Set();
        (supplies || []).forEach(s => {
            if (!s || s.status !== 'received') return;
            (s.items || []).forEach(it => {
                const k = String(it.sku || '').trim().toLowerCase();
                if (k && (Number(it.qty) || 0) > 0) receivedSkus.add(k);
            });
        });

        const targets = (products || []).filter(p => {
            const k = String(p.sku || '').trim().toLowerCase();
            return (Number(p.stock) || 0) > 0 && !receivedSkus.has(k);
        });

        if (targets.length === 0) {
            showNotice('Нет товаров с остатком без оприходованных приходов — всё уже чисто.', 'Проверка остатков', '✅');
            return;
        }

        const totalUnits = targets.reduce((s, p) => s + (Number(p.stock) || 0), 0);
        const ok = await showConfirm(
            `Найдено товаров с остатком без оприходованных приходов: ${targets.length} поз. (всего ${totalUnits} ед.).

Обнулить им складской остаток до 0?

Норма упаковки («Уп. норма»), цены и заказы «В пути» не изменятся.`,
            'Обнуление неоприходованных остатков',
            '🔄',
            'Обнулить до 0',
            true
        );
        if (!ok) return;

        targets.forEach(p => { p.stock = 0; });
        safeStorageSet('b2b_products', products);
        renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (currentClient && typeof renderCatalog === 'function') renderCatalog(false);
        if (window.crmUpdateStats) window.crmUpdateStats();
        showToast(`Обнулены остатки у ${targets.length} поз. (${totalUnits} ед.)`, 'success');
    }

    function editSingleProduct(sku) {
        const p = products.find(item => item.sku === sku); if (!p) return;
        window._editingProductSku = p.sku;
        document.getElementById('singleSku').value = p.sku; document.getElementById('singleName').value = p.name;
        document.getElementById('singlePrice').value = p.price; document.getElementById('singleStock').value = p.stock; document.getElementById('singleCat').value = p.category || '';
        if (document.getElementById('singleUnit')) document.getElementById('singleUnit').value = p.unit || 'шт.';
        if (document.getElementById('singleWeight')) document.getElementById('singleWeight').value = p.weight || '';
        if (document.getElementById('singlePackQty')) document.getElementById('singlePackQty').value = p.packQty || '';
        openPriceManageModal();
    }



    async function deleteSingleProduct(sku) {
        const lock = getSkuMovementLockInfo(sku);
        if (lock.locked) {
            showNotice(`${lock.reason}. Чтобы не нарушить историю учёта, этот артикул нельзя удалить — можно обнулить остаток или изменить название.`, 'Защита от удаления', '🔒');
            return;
        }
        const ok = await showConfirm(`Удалить товар ${sku} из прайс-листа?`, 'Удаление товара', '🗑️', 'Удалить', true);
        if (!ok) return; _selectedAdminSkus.delete(sku); products = products.filter(p => p.sku !== sku); safeStorageSet('b2b_products', products); populateCategories(); renderAdminProducts(); if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView(); if (currentClient) renderCatalog(true);
    }

    function populateOrderClients() {
        const select = document.getElementById('orderClientFilter'); if (!select) return;
        const prevVal = select.value;
        const names = [...new Set([...(clients || []).map(c => String(c.name || '').trim()), ...(orders || []).map(o => String(o.clientName || '').trim())].filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
        select.innerHTML = '<option value="">Все покупатели</option>' + names.map(name => {
            const safe = name.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            return `<option value="${safe}">${safe}</option>`;
        }).join('');
        if (names.includes(prevVal)) select.value = prevVal;
    }

    function getOrderKindBadge(o) {
        const oid = Number(o && o.id);
        const clickAttr = !isNaN(oid) ? ` onclick="viewOrderDetails(${oid})" role="button" tabindex="0" style="cursor:pointer;"` : '';
        if (o.status === 'deleted') return `<span class="badge crm-badge-red"${clickAttr} title="Открыть документ">Удал</span>`;
        if (o.status === 'cancelled') return o.autoExpired
            ? `<span class="badge crm-badge-gray"${clickAttr} title="Резерв снят автоматически по истечении срока — открыть документ">Авто</span>`
            : `<span class="badge crm-badge-gray"${clickAttr} title="Открыть документ">Отмен</span>`;
        if (o.isShipped) return `<span class="badge crm-badge-blue"${clickAttr} title="Открыть документ">Накл</span>`;
        return `<span class="badge badge-yellow"${clickAttr} title="Открыть документ">Счет</span>`;
    }

        let activeJournalStatus = 'all';
    function setJournalStatusFilter(st) {
        activeJournalStatus = String(st || 'all').trim();
        document.querySelectorAll('#journalStatusTabs [data-st]').forEach(btn => {
            const isAct = btn.getAttribute('data-st') === activeJournalStatus;
            btn.className = isAct ? 'btn' : 'btn btn-outline';
        });
        renderOrdersTable();
    }

    document.addEventListener('click', function(e) {
        const tabBtn = e.target.closest('#journalStatusTabs [data-st]');
        if (!tabBtn) return;
        e.preventDefault();
        e.stopPropagation();
        setJournalStatusFilter(tabBtn.getAttribute('data-st'));
    }, true);


    function renderOrdersTable() {
        const tbody = document.getElementById('ordersTableBody'); if (!tbody) return;
        const ordTable = tbody.closest('table');
        if (ordTable) {
            const ths = ordTable.querySelectorAll('thead th');
            if (ths[4] && ths[4].textContent.trim() === 'Позиции') {
                ths[4].textContent = 'Сумма, EUR';
            if (ths[5] && ths[5].textContent.trim().startsWith('Сумма')) ths[5].textContent = 'Сумма с НДС, BYN';
            }
        }
        populateOrderClients();
        const now = Date.now();
        const search = (document.getElementById('orderSearchInput')?.value || '').trim().toLowerCase();
        const clientFilter = (document.getElementById('orderClientFilter')?.value || '').trim();
        const statusFilter = activeJournalStatus;
        const sortMode = document.getElementById('orderSort')?.value || 'newest';


                let filtered = (orders || []).filter(o => {
            const itemsArr = Array.isArray(o.items) ? o.items : [];
            const itemsText = itemsArr.map(i => `${i.sku || ''} ${i.name || ''}`).join(' ').toLowerCase();
            const matchText = !search ||
                String(o.invoiceNum || '').toLowerCase().includes(search) ||
                String(o.clientName || '').toLowerCase().includes(search) ||
                itemsText.includes(search) ||
                String(o.ttnNumber || '').toLowerCase().includes(search);
            const matchClient = !clientFilter || String(o.clientName || '').trim() === clientFilter;

            const st = String(o.status || '').trim();
            const isDeleted = st === 'deleted';
            const isCancelled = st === 'cancelled';
            const isShipped = !isDeleted && !isCancelled && (o.isShipped === true || o.isShipped === 'true' || o.isShipped === 1);

            const hasPreItems = o.hasPreorder === true || o.hasPreorder === 'true' || itemsArr.some(i => Number(i.preorderQty) > 0);
            const totalStockInOrder = itemsArr.reduce((s, i) => s + (i.stockQty !== undefined ? Number(i.stockQty) : Number(i.qty || 0)), 0);
            const isPurePre = hasPreItems && totalStockInOrder === 0;

            const expTime = Number(o.expiresAt);
            const hasValidExp = !isNaN(expTime) && expTime > 0;
            const isExpired = !isDeleted && !isCancelled && !isShipped && !isPurePre && hasValidExp && expTime <= now;
            const isActiveBill = !isDeleted && !isCancelled && !isShipped && !isExpired;

            let matchStatus = true;
            if (statusFilter === 'all' || !statusFilter) matchStatus = true;
            else if (statusFilter === 'reserved') matchStatus = isActiveBill;
            else if (statusFilter === 'preorder') matchStatus = !isDeleted && !isCancelled && !isShipped && hasPreItems;
            else if (statusFilter === 'shipped') matchStatus = isShipped;
            else if (statusFilter === 'expired') matchStatus = isExpired;
            else if (statusFilter === 'cancelled') matchStatus = isCancelled;
            else if (statusFilter === 'deleted') matchStatus = isDeleted;

            const matchDate = isDateStrInRange(o.date, document.getElementById('orderDateFrom')?.value || '', document.getElementById('orderDateTo')?.value || '');
            return matchText && matchClient && matchStatus && matchDate;
        });

        const _ordDateKey = (o) => {
            const ts = (typeof parseRuDateToTs === 'function') ? parseRuDateToTs(o.date, 0) : 0;
            if (ts > 0) return ts;
            return Number(o.id) || 0;
        };
        const _ordCmpNewest = (a, b) => {
            const dDiff = _ordDateKey(b) - _ordDateKey(a);
            if (dDiff !== 0) return dDiff;
            const nA = parseInt(String(a.invoiceNum || '').replace(/\D+/g, ''), 10) || 0;
            const nB = parseInt(String(b.invoiceNum || '').replace(/\D+/g, ''), 10) || 0;
            if (nB !== nA) return nB - nA;
            return (Number(b.id) || 0) - (Number(a.id) || 0);
        };
        if (sortMode === 'oldest') filtered.sort((a, b) => _ordCmpNewest(b, a));
        else if (sortMode === 'sum_desc') filtered.sort((a, b) => (Number(b.totalWithVat) || 0) - (Number(a.totalWithVat) || 0));
        else if (sortMode === 'sum_asc') filtered.sort((a, b) => (Number(a.totalWithVat) || 0) - (Number(b.totalWithVat) || 0));
        else filtered.sort(_ordCmpNewest);
        let countBadge = document.getElementById('journalFilterCount');
        const tabsBox = document.getElementById('journalStatusTabs');
        if (tabsBox && !countBadge) {
            countBadge = document.createElement('span');
            countBadge.id = 'journalFilterCount';
            countBadge.style.cssText = 'margin-left:auto; font-size:12px; color:var(--text-muted); font-weight:600;';
            tabsBox.appendChild(countBadge);
        }
        if (countBadge) {
            countBadge.textContent = `Показано: ${filtered.length} из ${(orders || []).length}`;
        }

        const expiredBanner = document.getElementById('expiredReservesBanner');
        const expiredText = document.getElementById('expiredReservesBannerText');
        if (expiredBanner && expiredText) {
            const expiredFreeable = (orders || []).filter(o => {
                if (o.status !== 'reserved' || o.isShipped) return false;
                const itemsArr = Array.isArray(o.items) ? o.items : [];
                const totalSt = itemsArr.reduce((s, i) => s + (i.stockQty !== undefined ? Number(i.stockQty) : Number(i.qty || 0)), 0);
                if (o.hasPreorder && totalSt === 0) return false;
                const expT = Number(o.expiresAt);
                return !isNaN(expT) && expT > 0 && expT <= now && getOrderPaidInfo(o).paid === 0;
            });
            if (expiredFreeable.length > 0) {
                expiredBanner.classList.remove('hidden');
                expiredBanner.style.display = 'flex';
                expiredText.innerHTML = `⏳ Найдено <strong>${expiredFreeable.length}</strong> неоплаченных счетов с истёкшим сроком резерва.`;
                if (!expiredBanner.querySelector('button[data-bulk-release]')) {
                    const relBtn = document.createElement('button');
                    relBtn.type = 'button';
                    relBtn.setAttribute('data-bulk-release', '1');
                    relBtn.className = 'btn btn-danger';
                    relBtn.style.cssText = 'padding:6px 12px; font-size:12px; white-space:nowrap;';
                    relBtn.textContent = '🧹 Снять все просроченные';
                    relBtn.onclick = releaseAllExpiredReserves;
                    expiredBanner.appendChild(relBtn);
                }
            } else {
                expiredBanner.classList.add('hidden');
                expiredBanner.style.display = 'none';
            }
        }

        window._lastFilteredOrders = filtered;
        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: var(--text-muted);">Заказы не найдены</td></tr>';
            return;
        }


        tbody.innerHTML = filtered.map(o => {
            const itemsSummary = o.items.map(i => {
                if (i.preorderQty > 0) {
                    return i.stockQty > 0
                        ? `${i.sku} (${i.stockQty} склад + <strong>${i.preorderQty} под заказ</strong> ${i.unit})`
                        : `${i.sku} (<strong>${i.qty} ${i.unit} под заказ</strong>)`;
                }
                return `${i.sku} (${i.qty} ${i.unit})`;
            }).join(', ');

                     const termsHint = o.paymentTermText ? `<div style="font-size:11px; color:var(--text-muted); margin-top:3px;">${escapeHtml(o.paymentTermText)} • ${escapeHtml(o.deliveryTermText || '')}</div>` : '';
            const totalStockInOrder = o.items.reduce((sum, i) => sum + (i.stockQty !== undefined ? Number(i.stockQty) : Number(i.qty)), 0);
            const isPurePreorder = o.hasPreorder && totalStockInOrder === 0;
            const shipMeta = o.isShipped ? `<div style="font-size:11px; color:#2C2C2C; margin-top:3px;">🚚 Отгружен ${escapeHtml(o.shippedAt || '')}${o.ttnNumber ? ` (ТТН: ${escapeHtml(o.ttnNumber)})` : ''}</div>` : '';

            const { paid, left, isFull, isPartial } = getOrderPaidInfo(o);
            const payBadgeHtml = isPartial
                ? `<span class="badge" style="background:#fef3c7; color:#92400e;">Аванс ${paid.toFixed(2)}${BYN_ICON}</span>`
                : '';
            const payLeftHint = isPartial
                ? `<div style="font-size:11px; color:#b45309; margin-top:3px;">Остаток к оплате: <strong>${left.toFixed(2)}${BYN_ICON}</strong></div>`
                : '';
            const payBtnLabel = isPartial ? 'Доплата' : 'Оплата';
            const payActionBtn = !isFull ? `<button type="button" class="btn btn-success crm-btn-xs" onclick="confirmOrderPaid(${o.id})">${payBtnLabel}</button>` : '';
            const expTime = Number(o.expiresAt);
            const hasValidExp = !isNaN(expTime) && expTime > 0;

            let statusHtml = '', actionsHtml = '';
            if (o.status === 'deleted') {
                const refHint = o.refundedToBalance > 0
                    ? `<div style="font-size: 11px; color: #065f46; margin-top: 2px;">💰 В переплату клиента: ${Number(o.refundedToBalance).toFixed(2)}${BYN_ICON}</div>`
                    : '';
                statusHtml = `<span class="badge crm-badge-red">Аннулирован</span>` +
                    `<div style="font-size: 11px; color: #b91c1c; margin-top: 3px;">Причина: ${escapeHtml(o.deleteReason || 'Не указана')}</div>${refHint}`;
                actionsHtml = `<span style="color: var(--text-muted); font-size: 11px;">Удален ${escapeHtml(o.deletedAt || '')}</span>`;
            } else if (o.isShipped) {
                const paidBadge = isFull
                    ? '<span class="badge badge-green">Оплачен</span>'
                    : (isPartial ? payBadgeHtml : '<span class="badge crm-badge-red">Не оплачен</span>');
                statusHtml = `<div class="crm-flex-badges"><span class="badge crm-badge-blue">Отгружен</span>${paidBadge}</div>${payLeftHint}${shipMeta}`;
                actionsHtml = payActionBtn;
            } else if (o.status === 'paid' || isFull) {
                statusHtml = `<span class="badge badge-green">Оплачен</span><div style="font-size:11px; color:var(--text-muted); margin-top:3px;">Ожидает отгрузки</div>`;
                actionsHtml = `<button type="button" class="btn crm-btn-xs" onclick="shipOrder(${o.id})">Отгрузить</button>`;
            } else if (o.status === 'cancelled') {
                if (o.autoExpired) {
                    statusHtml = `<span class="badge crm-badge-gray" title="Срок резерва истёк, товар возвращён на склад">Автоснятие</span>` +
                        `<div style="font-size: 11px; color: var(--text-muted); margin-top: 3px;">Срок истёк • в продаже</div>`;
                    actionsHtml = `<span style="color: var(--text-muted); font-size: 11px;">${escapeHtml(o.cancelledAt || 'Автоснятие')}</span>`;
                } else {
                    statusHtml = '<span class="badge crm-badge-gray">Отменен</span>';
                    actionsHtml = '<span style="color: var(--text-muted); font-size: 12px;">Возвращен</span>';
                }
            } else if (isPurePreorder) {
                statusHtml = `<div class="crm-flex-badges"><span class="badge crm-badge-indigo">Под заказ</span>${payBadgeHtml}</div>${payLeftHint}`;
                actionsHtml = payActionBtn + `<button type="button" class="btn crm-btn-xs" onclick="shipOrder(${o.id})">Отгрузить</button>`;
            } else if (hasValidExp && expTime <= now) {
                statusHtml = `<div class="crm-flex-badges"><span class="badge crm-badge-red">Резерв истек</span>${payBadgeHtml}</div>${payLeftHint}`;
                actionsHtml = payActionBtn + `<button type="button" class="btn crm-btn-xs" onclick="shipOrder(${o.id})">Отгрузить</button>`;
            } else {
                const resLabel = hasValidExp ? `Резерв (ост. ~${Math.max(1, Math.round((expTime - now) / 3600000))} ч.)` : 'Резерв';
                const expStr = hasValidExp ? new Date(expTime).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
                const resMeta = expStr ? `<div style="font-size:11px; color:#b45309; margin-top:3px;"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1.5px; margin-right:3px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Снимется ${escapeHtml(expStr)}</div>` : '';
                statusHtml = `<div class="crm-flex-badges"><span class="badge badge-yellow">${resLabel}</span>${payBadgeHtml}</div>${payLeftHint}${resMeta}`;
                actionsHtml = payActionBtn + `<button type="button" class="btn crm-btn-xs" onclick="shipOrder(${o.id})">Отгрузить</button>`;
            }

            const cIdx = findClientIdxForOrder(o);
            const clientCell = cIdx >= 0
                ? `<button type="button" class="crm-link-btn" onclick="openClientCard(${cIdx})" style="font-size:13px; text-align:left;" title="Открыть карточку клиента">${escapeHtml(o.clientName)}</button>`
                : escapeHtml(o.clientName);


            const rowStyle = (o.status === 'deleted' || (o.status === 'cancelled' && o.autoExpired)) ? 'style="opacity: 0.74; background: #fafafa;"' : '';
            return `<tr ${rowStyle}>
                <td>${getOrderKindBadge(o)}</td>
                <td><a class="crm-doc-link" href="javascript:void(0)" onclick="viewOrderDetails(${o.id})" title="Открыть документ">№ ${escapeHtml(o.invoiceNum)}</a></td>
                <td style="font-size: 12px;">${escapeHtml(o.date)}</td>
                <td>${clientCell}</td>

                <td style="font-size: 12px; white-space: nowrap;" title="${escapeHtml((o.items || []).map(it => `${it.sku} (${it.qty} ${it.unit || 'шт.'})`).join(', '))}">${(() => {
                    const rate = Number(o.rate) || Number(settings.eurRate) || 0;
                    const eurVal = rate > 0 ? (Number(o.totalWithVat || 0) / rate) : 0;
                    const cntText = `${(o.items || []).length} поз.`;
                    const metaLine = o.paymentTermText
                        ? `${cntText} • ${escapeHtml(o.paymentTermText)}${o.deliveryTermText ? ' • ' + escapeHtml(o.deliveryTermText) : ''}`
                        : cntText;
                    return (rate > 0 ? `<strong>${eurVal.toFixed(2)} €</strong>` : '<span class="crm-muted">—</span>') +
                        `<div style="font-size:11px; color:var(--text-muted); margin-top:2px;">${metaLine}</div>`;
                })()}</td>
                <td class="price-cell"><strong>${Number(o.totalWithVat || 0).toFixed(2)}${getOrderCurrIcon(getOrderCurrency(o))}</strong></td>
                <td>${statusHtml}${buildPreorderReadyBadgeHtml(o)}</td>
                <td><div style="display: flex; gap: 6px; align-items: center; justify-content: flex-end; flex-wrap: wrap;">${actionsHtml}</div></td>
            </tr>`;
        }).join('');
    }

           function getOrderPaidInfo(order) {
        const total = +(Number(order.totalWithVat) || 0).toFixed(2);
        let rawPaid = 0;
        if (Array.isArray(order.payments) && order.payments.length > 0) {
            rawPaid = order.payments.reduce((sum, p) => {
                if (String(p.date || '').includes('зачёт')) return sum;
                return sum + (Number(p.amount) || 0);
            }, 0);
        } else if (order.status === 'paid') {
            rawPaid = total;
        } else {
            rawPaid = Number(order.paidAmount) || 0;
        }
        const paid = Math.min(total, +rawPaid.toFixed(2));
        const left = Math.max(0, +(total - paid).toFixed(2));
        const isFull = left <= 0.009 && total > 0;
        const isPartial = paid > 0 && !isFull;
        return { total, paid, left, isFull, isPartial };
    }


       var _orderPayModalOrderId = null;

    function ensureOrderPayModal() {
        let modal = document.getElementById('orderPayModal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'orderPayModal';
        modal.className = 'modal';
        modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:10040; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
        modal.innerHTML =
            '<div class="modal-content" style="background:#fff; border-radius:16px; box-shadow:0 25px 50px -12px rgba(15,23,42,0.28);">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:12px; border-bottom:1px solid #e2e8f0;">' +
                    '<h3 id="orderPayModalTitle" style="margin:0; font-size:18px; color:#0f172a;">💳 Внесение оплаты</h3>' +
                    '<button type="button" class="btn btn-outline crm-btn-sm" onclick="closeOrderPayModal()" style="padding:4px 10px;">✕</button>' +
                '</div>' +
                '<div id="orderPayInfoStrip" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; background:#f8fafd; border:1px solid #e2e8f0; border-radius:10px; padding:12px 14px; margin-bottom:16px; font-size:12.5px;"></div>' +
                '<div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px;">' +
                    '<div>' +
                        '<label style="display:block; font-size:12.5px; font-weight:600; color:#334155; margin-bottom:5px;">Сумма оплаты (BYN) *</label>' +
                        '<input type="number" step="0.01" min="0.01" id="orderPayAmountInput" style="width:100%; padding:9px 12px; font-size:15px; font-weight:700; color:#0f172a; border:1.5px solid #cbd5e1; border-radius:9px;" onkeydown="if(event.key===\'Enter\'){event.preventDefault();submitOrderPayModal();}">' +
                        '<div style="display:flex; gap:6px; margin-top:6px;">' +
                            '<button type="button" class="btn btn-outline crm-btn-sm" id="orderPayQuickFullBtn" style="font-size:11px; padding:2px 8px;">Весь остаток</button>' +
                        '</div>' +
                    '</div>' +
                    '<div>' +
                        '<label style="display:block; font-size:12.5px; font-weight:600; color:#334155; margin-bottom:5px;">Дата и время платежа *</label>' +
                        '<input type="date" id="orderPayDateInput" style="width:100%; padding:9px 12px; font-size:13.5px; border:1px solid #cbd5e1; border-radius:9px;">' +
                    '</div>' +
                '</div>' +
                '<div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px;">' +
                    '<div>' +
                        '<label style="display:block; font-size:12.5px; font-weight:600; color:#334155; margin-bottom:5px;">№ платёжного поручения / чека</label>' +
                        '<input type="text" id="orderPayDocInput" value="п/п" style="width:100%; padding:8px 12px; font-size:13.5px; border:1px solid #cbd5e1; border-radius:9px;">' +
                    '</div>' +
                    '<div>' +
                        '<label style="display:block; font-size:12.5px; font-weight:600; color:#334155; margin-bottom:5px;">Способ оплаты</label>' +
                        '<select id="orderPayMethodSelect" style="width:100%; padding:8px 12px; font-size:13.5px; border:1px solid #cbd5e1; border-radius:9px; background:#fff;">' +
                            '<option value="Безнал (р/с)">Безнал (р/с)</option>' +
                        '</select>' +
                    '</div>' +
                '</div>' +
                '<div style="margin-bottom:18px;">' +
                    '<label style="display:block; font-size:12.5px; font-weight:600; color:#334155; margin-bottom:5px;">Примечание</label>' +
                    '<input type="text" id="orderPayNoteInput" placeholder="Оплата по счёту" style="width:100%; padding:8px 12px; font-size:13.5px; border:1px solid #cbd5e1; border-radius:9px;">' +
                '</div>' +
                '<div style="display:flex; justify-content:flex-end; gap:10px; padding-top:14px; border-top:1px solid #e2e8f0;">' +
                    '<button type="button" class="btn btn-outline" onclick="closeOrderPayModal()">Отмена</button>' +
                    '<button type="button" class="btn btn-success" onclick="submitOrderPayModal()" style="padding:8px 18px; font-weight:600;">✓ Подтвердить оплату</button>' +
                '</div>' +
            '</div>';
        document.body.appendChild(modal);
        return modal;
    }

    function closeOrderPayModal() {
        const modal = document.getElementById('orderPayModal');
        if (modal) modal.style.display = 'none';
        _orderPayModalOrderId = null;
    }

    function submitOrderPayModal() {
        const order = orders.find(o => o.id === _orderPayModalOrderId);
        if (!order) { closeOrderPayModal(); return; }
        let { total, paid, left } = getOrderPaidInfo(order);
        const rawVal = document.getElementById('orderPayAmountInput')?.value || '';
        const addSum = parseFloat(String(rawVal).replace(',', '.'));
        if (isNaN(addSum) || addSum <= 0) {
            showNotice('Укажите корректную сумму оплаты больше 0.', 'Ошибка суммы', '⚠️');
            return;
        }
        if (addSum > left + 0.01) {
            showNotice(`Сумма оплаты (${addSum.toFixed(2)} BYN) превышает остаток долга (${left.toFixed(2)} BYN).`, 'Слишком большая сумма', '⚠️');
            return;
        }

        const dateVal = _anyDateToRu(document.getElementById('orderPayDateInput')?.value || '') ||
            new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        const docVal = (document.getElementById('orderPayDocInput')?.value || '').trim() || 'п/п';
        const _opClientSub = findClientForOrder(order);
        const _opCurrSub = order.currency || (_opClientSub && ['BYN', 'RUB', 'EUR'].includes(_opClientSub.currency) ? _opClientSub.currency : 'BYN');
        const methodRaw = document.getElementById('orderPayMethodSelect')?.value || 'Взаимозачёт';
        const _fsSub = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
        const _selAcc = (_fsSub.accounts || []).find(a => a.id === methodRaw) || null;
        const methodVal = _selAcc ? `${_selAcc.name} (${_selAcc.currency})` : methodRaw;
        const selectedAccountId = _selAcc ? _selAcc.id : '';
        const payCurr = _selAcc ? _selAcc.currency : _opCurrSub;
        const noteRaw = (document.getElementById('orderPayNoteInput')?.value || '').trim();
        const noteVal = noteRaw ? `${methodVal}: ${noteRaw}` : `${methodVal}: Оплата`;

        const newPaid = Math.min(total, +(paid + addSum).toFixed(2));
        const newLeft = Math.max(0, +(total - newPaid).toFixed(2));
        const isNowFull = newLeft <= 0.009;

        order.paidAmount = newPaid;
        if (!Array.isArray(order.payments)) order.payments = [];
        order.payments.push({
            date: dateVal,
            amount: +addSum.toFixed(2),
            docNum: docVal,
            method: methodVal,
            accountId: selectedAccountId,
            currency: payCurr,
            note: noteVal
        });

        let deductedNow = false;
        if (isNowFull) {
            if (order.isShipped) deductedNow = deductOrderStockOnce(order);
            order.status = 'paid';
        }

        safeStorageSet('b2b_orders', orders);
        const payClient = findClientForOrder(order);
        if (payClient) { syncClientBalance(payClient); safeStorageSet('b2b_clients', clients); }
        closeOrderPayModal();
        renderOrdersTable();
        renderAdminProducts();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (typeof renderClientCard === 'function') renderClientCard();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (window.crmUpdateStats) window.crmUpdateStats();

        if (isNowFull) {
            showNotice(`Счёт № ${order.invoiceNum} полностью оплачен (${newPaid.toFixed(2)} BYN)${deductedNow ? ', остатки списаны со склада' : ''}.`, 'Оплата завершена', '✅');
        } else {
            showNotice(`Внесён платёж ${addSum.toFixed(2)} BYN по счёту № ${order.invoiceNum}. Оплачено: ${newPaid.toFixed(2)} из ${total.toFixed(2)} BYN (остаток: ${newLeft.toFixed(2)} BYN).`, 'Частичная оплата учтена', '💳');
        }
    }

    async function confirmOrderPaid(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order) return;

        let { total, paid, left } = getOrderPaidInfo(order);
        if (left <= 0) {
            showNotice(`Счёт № ${order.invoiceNum} уже полностью оплачен.`, 'Оплата не требуется', 'ℹ️');
            return;
        }

        _orderPayModalOrderId = order.id;
        const modal = ensureOrderPayModal();
        document.getElementById('orderPayModalTitle').innerHTML = `💳 ${paid > 0 ? 'Доплата' : 'Внесение оплаты'} — <span style="color:#2C2C2C;">счёт № ${escapeHtml(order.invoiceNum)}</span>`;
        const _opClient = findClientForOrder(order);
        const _opCurr = order.currency || (_opClient && ['BYN', 'RUB', 'EUR'].includes(_opClient.currency) ? _opClient.currency : 'BYN');
        const _opUnitHtml = _opCurr === 'BYN' ? BYN_ICON : ` ${escapeHtml(_opCurr)}`;
        document.getElementById('orderPayInfoStrip').innerHTML =
            `<div><div style="color:#64748b; font-size:11px;">Покупатель</div><strong style="color:#0f172a;">${escapeHtml(order.clientName || '—')}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Всего по счёту</div><strong>${total.toFixed(2)}${_opUnitHtml}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Уже оплачено</div><strong style="color:#059669;">${paid.toFixed(2)}${_opUnitHtml}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Остаток долга</div><strong style="color:#dc2626;">${left.toFixed(2)}${_opUnitHtml}</strong></div>`;

        const _opMethodSel = document.getElementById('orderPayMethodSelect');
        if (_opMethodSel) {
            const _fs = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
            const _accs = Array.isArray(_fs.accounts) ? _fs.accounts : [];
            const _defId = (typeof _finFindAccountIdByCurrency === 'function' && _accs.length) ? _finFindAccountIdByCurrency(_accs, _opCurr) : '';
            _opMethodSel.innerHTML = _accs.map(a =>
                `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${escapeHtml(a.currency)})</option>`
            ).join('') + '<option value="Взаимозачёт">Взаимозачёт</option>';
            _opMethodSel.value = _defId || (_accs[0] ? _accs[0].id : 'Взаимозачёт');
        }

        const amtInp = document.getElementById('orderPayAmountInput');
        amtInp.value = left.toFixed(2);
        document.getElementById('orderPayDateInput').value = _todayIsoDate();
        document.getElementById('orderPayDocInput').value = 'п/п';
        document.getElementById('orderPayNoteInput').value = '';
        document.getElementById('orderPayQuickFullBtn').onclick = () => { amtInp.value = left.toFixed(2); amtInp.focus(); };

        modal.style.display = 'flex';
        setTimeout(() => { amtInp.focus(); amtInp.select(); }, 60);
    }

    function isPurePreorderOrder(o) {
        if (!o || !Array.isArray(o.items) || o.items.length === 0) return false;
        const totalStock = o.items.reduce((sum, i) => sum + (i.stockQty !== undefined ? Number(i.stockQty) : Number(i.qty)), 0);
        return Boolean(o.hasPreorder) && totalStock === 0;
    }

    function getPreorderReadyInfo(o) {
        if (!o || !Array.isArray(o.items) || o.isShipped || o.status === 'deleted' || o.status === 'cancelled') {
            return { hasPreorder: false, allReady: false, readyCount: 0, totalPreorderCount: 0 };
        }
        const preItems = o.items.filter(it => Number(it.preorderQty) > 0);
        if (preItems.length === 0 && !o.hasPreorder) {
            return { hasPreorder: false, allReady: false, readyCount: 0, totalPreorderCount: 0 };
        }
        const targetItems = preItems.length > 0 ? preItems : o.items;
        let readyCount = 0;
        targetItems.forEach(it => {
            const prod = (products || []).find(p => String(p.sku || '').trim().toLowerCase() === String(it.sku || '').trim().toLowerCase());
            const needQty = Number(it.qty) || 0;
            const stockQty = prod ? (Number(prod.stock) || 0) : 0;
            if (stockQty >= needQty && needQty > 0) readyCount++;
        });
        return {
            hasPreorder: true,
            allReady: targetItems.length > 0 && readyCount === targetItems.length,
            readyCount,
            totalPreorderCount: targetItems.length
        };
    }

    function buildPreorderReadyBadgeHtml(o) {
        const info = getPreorderReadyInfo(o);
        if (!info.hasPreorder) return '';
        if (info.allReady) {
            return ' <span class="badge badge-green" title="Все позиции из предзаказа уже на складе — можно отгружать">✓ Готов к отгрузке</span>';
        }
        if (info.readyCount > 0) {
            return ` <span class="badge crm-badge-blue" title="Часть позиций из предзаказа уже поступила на склад">На складе ${info.readyCount}/${info.totalPreorderCount}</span>`;
        }
        return '';
    }

    function syncBuyerSharedTableCols(tbody) {
        if (!tbody) return;
        const tbl = tbody.closest('table');
        if (!tbl) return;
        const isMob = window.innerWidth <= 768;
        tbl.style.tableLayout = isMob ? 'auto' : 'fixed';
        tbl.style.width = '100%';
        tbl.style.minWidth = isMob ? '0' : '1080px';
        const widths = ['74px', '96px', '148px', '', '152px', '265px', '240px'];
        const labels = ['Сост.', '№ Счета', 'Дата', 'Состав заказа', 'Сумма с НДС, BYN', 'Статус / Оплата', 'Документ'];
        let colgroup = tbl.querySelector('colgroup[data-buyer-sync="1"]');
        if (!colgroup) {
            colgroup = document.createElement('colgroup');
            colgroup.setAttribute('data-buyer-sync', '1');
            widths.forEach(w => {
                const col = document.createElement('col');
                if (w) col.style.width = w;
                colgroup.appendChild(col);
            });
            tbl.insertBefore(colgroup, tbl.firstChild);
        }
        const ths = tbl.querySelectorAll('thead th');
        if (ths.length === labels.length) {
            ths.forEach((th, i) => {
                th.textContent = labels[i];
                th.style.width = widths[i] || 'auto';
            });
        }
    }

             function renderBuyerOrders() {
        const tbody = document.getElementById('buyerOrdersTableBody');
        if (!tbody || !currentClient) return;
        syncBuyerSharedTableCols(tbody);
        const now = Date.now();
        const clientOrders = orders
            .filter(o => isOrderForClient(o, currentClient))
            .sort((a, b) => {
                const ta = (typeof parseRuDateToTs === 'function') ? parseRuDateToTs(a.date, Number(a.id) || 0) : (Number(a.id) || 0);
                const tb = (typeof parseRuDateToTs === 'function') ? parseRuDateToTs(b.date, Number(b.id) || 0) : (Number(b.id) || 0);
                if (tb !== ta) return tb - ta;
                return (Number(b.invoiceNum) || Number(b.id) || 0) - (Number(a.invoiceNum) || Number(a.id) || 0);
            });

        if (clientOrders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">У вас пока нет заказов</td></tr>';
            return;
        }

        tbody.innerHTML = clientOrders.map(o => {
                        const itemsSummary = o.items.map(i => {
                if (i.preorderQty > 0) {
                    return i.stockQty > 0
                        ? `${i.sku} (${i.stockQty} склад + <strong>${i.preorderQty} под заказ</strong> ${i.unit})`
                        : `${i.sku} (<strong>${i.qty} ${i.unit} под заказ</strong>)`;
                }
                return `${i.sku} (${i.qty} ${i.unit})`;
            }).join(', ');

            const { paid, left, isFull, isPartial } = getOrderPaidInfo(o);
            const payBadgeHtml = isPartial
                ? `<span class="badge" style="background:#fef3c7; color:#92400e;">Аванс ${paid.toFixed(2)}${BYN_ICON}</span>`
                : '';
            const payLeftHint = isPartial
                ? `<div style="font-size:11px; color:#b45309; margin-top:3px;">Остаток к оплате: <strong>${left.toFixed(2)}${BYN_ICON}</strong></div>`
                : '';
            const shipNote = o.isShipped ? `<div style="font-size:11px; color:#2C2C2C; margin-top:3px;">🚚 Отгружен ${escapeHtml(o.shippedAt || '')}${o.ttnNumber ? ` (ТТН: ${escapeHtml(o.ttnNumber)})` : ''}</div>` : '';

            const expTime = Number(o.expiresAt);
            const hasValidExp = !isNaN(expTime) && expTime > 0;
            let statusHtml = '';
            if (o.status === 'deleted') {
                const delReason = String(o.deleteReason || '').trim();
                const delNote = delReason ? `удалён поставщиком (${delReason})` : 'удалён поставщиком';
                statusHtml = `<div class="crm-flex-badges"><span class="badge crm-badge-red">Удалён</span></div><div style="font-size:11px; color:#991b1b; margin-top:3px;">${escapeHtml(delNote)}</div>`;
            } else if (o.isShipped && !isFull) {
                const unpaidBadge = isPartial ? payBadgeHtml : `<span class="badge crm-badge-red">Не оплачен</span>`;
                statusHtml = `<div class="crm-flex-badges"><span class="badge crm-badge-blue">Отгружен</span>${unpaidBadge}</div>${payLeftHint}${shipNote}`;
            } else if (o.status === 'paid' || isFull) {
                statusHtml = o.isShipped
                    ? `<div class="crm-flex-badges"><span class="badge badge-green">Оплачен</span><span class="badge crm-badge-blue">Отгружен</span></div>${shipNote}`
                    : '<span class="badge badge-green">Оплачен</span>';
            } else if (o.status === 'cancelled') statusHtml = o.autoExpired ? '<span class="badge crm-badge-gray" title="Срок резерва истёк, товар возвращён в продажу">Автоснятие</span>' : '<span class="badge crm-badge-gray">Отменен</span>';
                       else if (isPurePreorderOrder(o)) statusHtml = `<div class="crm-flex-badges"><span class="badge crm-badge-indigo">Под заказ</span>${payBadgeHtml}</div>${payLeftHint}`;
            else if (hasValidExp && expTime <= now) statusHtml = `<div class="crm-flex-badges"><span class="badge crm-badge-red">Срок резерва истек</span>${payBadgeHtml}</div>${payLeftHint}`;
            else {
                const resLabel = hasValidExp ? `Резерв (~${Math.max(1, Math.round((expTime - now) / 3600000))} ч.)` : 'Резерв';
                const expStr = hasValidExp ? new Date(expTime).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
                const resMeta = expStr ? `<div style="font-size:11px; color:#b45309; margin-top:3px;"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1.5px; margin-right:3px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Снимется ${escapeHtml(expStr)}</div>` : '';
                const extBtn = !o.extended ? ` <button type="button" class="btn btn-outline" style="padding:2px 7px; font-size:11px; margin-left:4px;" onclick="extendBuyerReserve(${o.id})">↻ +1 дн.</button>` : '';
                statusHtml = `<div style="display:flex; gap:4px; flex-wrap:wrap; align-items:center;"><span class="badge badge-yellow">${resLabel}</span>${payBadgeHtml}${extBtn}</div>${payLeftHint}${resMeta}`;
            }

            const rowStyle = o.status === 'deleted' ? ' style="background:#fff9f9; opacity:0.8;"' : '';
            return `<tr${rowStyle}>
                <td>${getOrderKindBadge(o)}</td>
                <td><a class="crm-doc-link" href="javascript:void(0)" onclick="viewOrderDetails(${o.id})" title="Открыть состав заказа">№ ${escapeHtml(o.invoiceNum)}</a></td>
                <td style="font-size: 13px;">${escapeHtml(o.date)}</td>

                <td style="font-size: 13px; max-width: 340px; white-space: nowrap;">${(() => {
                    const itemsList = Array.isArray(o.items) ? o.items : [];
                    const tooltipText = itemsList.map(i => {
                        const u = i.unit || 'шт.';
                        if (i.preorderQty > 0) {
                            return i.stockQty > 0
                                ? `${i.sku} — ${i.stockQty} склад + ${i.preorderQty} под заказ ${u}`
                                : `${i.sku} — ${i.qty} ${u} под заказ`;
                        }
                        return `${i.sku} — ${i.qty} ${u}`;
                    }).join('\n');
                    const parts = [`<span title="${escapeHtml(tooltipText)}" style="cursor:help; border-bottom:1px dashed #94a3b8; font-weight:600; color:#0f172a;">${itemsList.length} поз.</span>`];
                    if (o.paymentTermText) parts.push(escapeHtml(o.paymentTermText));
                    if (o.deliveryTermText) parts.push(escapeHtml(o.deliveryTermText));
                    return parts.join(' <span style="color:#94a3b8;">•</span> ');
                })()}</td>
                <td class="price-cell"><strong>${o.totalWithVat.toFixed(2)}${BYN_ICON}</strong></td>
                <td>${statusHtml}${buildPreorderReadyBadgeHtml(o)}</td>
                <td><div style="display:flex; gap:5px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-outline" style="padding: 5px 9px; font-size: 12px;" onclick="downloadOrderExcel(${o.id})" title="Скачать счёт в Excel">Excel</button>
                    <button type="button" class="btn btn-outline" style="padding: 5px 9px; font-size: 12px;" onclick="printOrderPdf(${o.id})" title="Печать / PDF счёта">PDF</button>
                    <button type="button" class="btn btn-outline" style="padding: 5px 9px; font-size: 12px;" onclick="repeatOrder(${o.id})" title="Повторить этот заказ в корзину">↻ Повтор</button>
                </div></td>
            </tr>`;
        }).join('');
    }

    function renderBuyerReserves() {
        const tbody = document.getElementById('buyerReservesTableBody');
        if (!tbody || !currentClient) return;
        syncBuyerSharedTableCols(tbody);
        const now = Date.now();
        const activeReserves = orders.filter(
            o => isOrderForClient(o, currentClient) &&
                 o.status === 'reserved' &&
                 o.expiresAt > now &&
                 !isPurePreorderOrder(o)
        );
        if (activeReserves.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">У вас сейчас нет активных резервов</td></tr>';
            return;
        }
        tbody.innerHTML = activeReserves.map(o => {
            const itemsSummary = o.items.map(i => `${escapeHtml(i.sku)} (${i.qty} ${escapeHtml(i.unit || 'шт.')})`).join(', ');
            const hoursLeft = Math.max(1, Math.round((o.expiresAt - now) / 3600000));
            const expDate = new Date(o.expiresAt).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
            const statusHtml = `<span class="badge badge-yellow">Резерв до ${escapeHtml(expDate)} (~${hoursLeft} ч.)</span>`;
            const extendBtnHtml = o.extended
                ? `<button type="button" class="btn btn-outline" style="padding: 5px 10px; font-size: 12px; opacity: 0.6;" disabled>✓ Продлено</button>`
                : `<button type="button" class="btn" style="padding: 5px 10px; font-size: 12px;" onclick="extendBuyerReserve(${o.id})">↻ Продлить (+1 дн.)</button>`;

            return `<tr>
                <td><span class="badge badge-yellow" role="button" tabindex="0" style="cursor:pointer;" onclick="viewOrderDetails(${o.id})" title="Открыть счёт">Счет</span></td>
                <td><a class="crm-doc-link" href="javascript:void(0)" onclick="viewOrderDetails(${o.id})" title="Открыть состав заказа">№ ${escapeHtml(o.invoiceNum)}</a></td>
                <td style="font-size: 13px;">${escapeHtml(o.date)}</td>
                <td style="font-size: 13px; max-width: 320px;">${(() => {
                    const itemsList = Array.isArray(o.items) ? o.items : [];
                    const tooltipText = itemsList.map(i => {
                        const u = i.unit || 'шт.';
                        if (i.preorderQty > 0) {
                            return i.stockQty > 0
                                ? `${i.sku} — ${i.stockQty} склад + ${i.preorderQty} под заказ ${u}`
                                : `${i.sku} — ${i.qty} ${u} под заказ`;
                        }
                        return `${i.sku} — ${i.qty} ${u}`;
                    }).join('\n');
                    const parts = [`<span title="${escapeHtml(tooltipText)}" style="cursor:help; border-bottom:1px dashed #94a3b8; font-weight:600; color:#0f172a;">${itemsList.length} поз.</span>`];
                    if (o.paymentTermText) parts.push(escapeHtml(o.paymentTermText));
                    if (o.deliveryTermText) parts.push(escapeHtml(o.deliveryTermText));
                    return parts.join(' <span style="color:#94a3b8;">•</span> ');
                })()}</td>
                <td class="price-cell"><strong>${o.totalWithVat.toFixed(2)}${BYN_ICON}</strong></td>
                <td>${statusHtml}</td>
                <td><div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">${extendBtnHtml}` +
                `<button type="button" class="btn btn-outline" style="padding: 5px 10px; font-size: 12px;" onclick="downloadOrderExcel(${o.id})">Скачать Excel</button></div></td>
            </tr>`;
        }).join('');
    }

    async function extendBuyerReserve(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order || order.status !== 'reserved') return;
        if (order.extended) {
            showNotice('Срок резерва по этому счету уже был продлен ранее.', 'Продление недоступно', 'ℹ️');
            return;
        }
        const ok = await showConfirm(`Продлить резерв по счету № ${order.invoiceNum} еще на 24 часа?`, 'Продление резерва', '⏱️', 'Продлить на 24 ч.');
        if (!ok) return;

        order.expiresAt = Math.max(order.expiresAt, Date.now()) + 24 * 3600 * 1000;
        order.extended = true;
        safeStorageSet('b2b_orders', orders);
        renderOrdersTable();
        renderBuyerOrders();
        renderBuyerReserves();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice(`Резерв по счету № ${order.invoiceNum} продлен на 24 часа!`, 'Резерв продлен', '✅');
    }

    async function cancelBuyerReserve(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order) return;
        const paidInfo = getOrderPaidInfo(order);
        const paidWarn = paidInfo.paid > 0
            ? ` Внимание: по счёту уже учтена оплата ${paidInfo.paid.toFixed(2)} BYN — после отмены обратитесь к поставщику для зачёта или возврата.`
            : '';
        const ok = await showConfirm(`Вы уверены, что хотите отменить резерв по счету № ${order.invoiceNum}? Товары вернутся в свободную продажу.${paidWarn}`, 'Отмена резерва', '🔄', 'Отменить резерв', true);
        if (!ok) return;

        order.status = 'cancelled';
        safeStorageSet('b2b_orders', orders);
        renderOrdersTable();
        renderBuyerOrders();
        renderBuyerReserves();
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice(`Резерв по счету № ${order.invoiceNum} отменен.`, 'Резерв отменен', '🔄');
    }

            let editingOrderDraft = null;


    function renderBuyerOrderCard(order, modalTitle, showRepeatBtn) {
        if (!order) return;
        const titleEl = document.querySelector('#orderModal h3');
        const modalBox = document.getElementById('orderModalBox');
        const footerEl = document.getElementById('orderModalFooter');
        if (modalBox) modalBox.style.maxWidth = '1240px';
        if (titleEl) titleEl.textContent = modalTitle || `Счёт на оплату № ${order.invoiceNum}`;

        const buyerObj = findClientForOrder(order) || currentClient || {};
        const sellerUnp = settings.unp ? escapeHtml(settings.unp) : '—';
        const buyerUnp = buyerObj && buyerObj.unp ? escapeHtml(buyerObj.unp) : '—';
        const defaultEffRate = +((Number(settings.eurRate) || 3.5) * (1 + (Number(settings.rateMarkup) || 0) / 100)).toFixed(4);
        const docRate = order.docRate ? Number(order.docRate) : defaultEffRate;
        const docDiscount = order.docDiscount !== undefined ? Number(order.docDiscount) : (buyerObj ? Number(buyerObj.discount) || 0 : 0);
        const delayDays = buyerObj ? (Number(buyerObj.delayDays) || 0) : 0;
        const term = order.preorderTerm || settings.preorderTerm || '10–14 раб. дн.';
        const { paid, left, isFull } = getOrderPaidInfo(order);
        const now = Date.now();
        const expTime = Number(order.expiresAt);
        const hasValidExp = !isNaN(expTime) && expTime > 0;

        let statusBadge = '<span class="badge badge-yellow">Резерв</span>';
        let canCancel = false;
        if (order.status === 'deleted') {
            statusBadge = '<span class="badge crm-badge-red">Аннулирован</span>';
        } else if (order.status === 'cancelled') {
            statusBadge = order.autoExpired
                ? '<span class="badge crm-badge-gray">Автоснятие</span>'
                : '<span class="badge crm-badge-gray">Отменён</span>';
        } else if (order.isShipped) {
            statusBadge = isFull
                ? '<span class="badge badge-green">Оплачен • Отгружен</span>'
                : '<span class="badge crm-badge-blue">Отгружен</span>';
        } else if (order.status === 'paid' || isFull) {
            statusBadge = '<span class="badge badge-green">Оплачен</span>';
        } else if (hasValidExp && expTime <= now) {
            statusBadge = '<span class="badge crm-badge-red">Резерв истёк</span>';
            canCancel = true;
        } else {
            const hrs = hasValidExp ? Math.max(1, Math.round((expTime - now) / 3600000)) : null;
            statusBadge = hrs ? `<span class="badge badge-yellow">Резерв (~${hrs} ч.)</span>` : '<span class="badge badge-yellow">Резерв</span>';
            canCancel = true;
        }

        const cancelBtnHtml = (canCancel && order.status === 'reserved' && !order.isShipped)
            ? `<button type="button" class="btn btn-outline crm-btn-xs" style="border-color:#fecaca; color:#b91c1c; background:#fff; padding:4px 10px; font-size:12px;" onclick="cancelBuyerOrderFromModal(${order.id})">Отменить заказ</button>`
            : '';

        let sumBynNoVat = 0, totalWeight = 0, sumEurWithVat = 0;
        const itemsArr = Array.isArray(order.items) ? order.items : [];
        const rowsHtml = itemsArr.map((it, idx) => {
            const qty = Number(it.qty) || 0;
            const priceByn = Number(it.priceByn ?? it.price ?? 0);
            const rowSum = +(priceByn * qty).toFixed(2);
            const _roVatRate = getOrderVatRate(order);
            const rowVat = +(rowSum * _roVatRate).toFixed(2);
            const rowWithVat = +(rowSum + rowVat).toFixed(2);
            const baseEur = it.baseEur !== undefined
                ? Number(it.baseEur)
                : (docRate > 0 ? +((priceByn * 1.20) / docRate / (1 - docDiscount / 100 || 1)).toFixed(3) : 0);
            const discEur = +(baseEur * (1 - docDiscount / 100)).toFixed(3);
            const prod = (products || []).find(p => String(p.sku) === String(it.sku));
            const wt = Number(it.weight ?? (prod ? prod.weight : 0)) || 0;

            sumBynNoVat += rowSum;
            totalWeight += wt * qty;
            sumEurWithVat += discEur * qty;

            let noteBadge = '';
            if (it.preorderQty > 0) {
                noteBadge = it.stockQty > 0
                    ? `<div style="margin-top:3px;"><span class="badge" style="background:#eff6ff; color:#2C2C2C; font-size:11px;">📦 ${it.stockQty} склад + ${it.preorderQty} под заказ (${escapeHtml(term)})</span></div>`
                    : `<div style="margin-top:3px;"><span class="badge" style="background:#e0e7ff; color:#2C2C2C; font-size:11px;">Под заказ (${escapeHtml(term)})</span></div>`;
            }

            return `<tr>` +
                `<td class="mob-hide" style="text-align:center; color:var(--text-muted);">${idx + 1}</td>` +
                `<td><strong>${escapeHtml(it.sku)}</strong><div class="mob-only" style="font-size:11.5px; color:#475569; margin-top:2px; line-height:1.25;">${escapeHtml(it.name)}${noteBadge}</div><div class="mob-only" style="font-size:11px; color:#64748b; margin-top:2px;">${priceByn.toFixed(2)}${BYN_ICON} × ${qty} ${escapeHtml(it.unit || 'шт.')}</div></td>` +
                `<td class="mob-hide" style="max-width:280px;">${escapeHtml(it.name)}${noteBadge}</td>` +
                `<td class="crm-text-center mob-hide" style="color:var(--text-muted);">${escapeHtml(it.unit || 'шт.')}</td>` +
                `<td class="crm-text-center"><strong>${qty}</strong></td>` +
                `<td class="mob-hide" style="text-align:right; color:var(--text-muted); white-space:nowrap;">${discEur.toFixed(3)} €</td>` +
                `<td class="mob-hide" style="text-align:right; white-space:nowrap;">${priceByn.toFixed(3)}${BYN_ICON}</td>` +
                `<td class="mob-hide" style="text-align:right; font-weight:700; white-space:nowrap;">${rowSum.toFixed(2)}${BYN_ICON}</td>` +
                `<td class="mob-hide" style="text-align:center; color:var(--text-muted); white-space:nowrap;">${Math.round(getOrderVatRate(order) * 100)}%</td>` +
                `<td class="mob-hide" style="text-align:right; color:var(--text-muted); white-space:nowrap;">${rowVat.toFixed(2)}${BYN_ICON}</td>` +
                `<td style="text-align:right; font-weight:700; color:var(--primary); white-space:nowrap;">${rowWithVat.toFixed(2)}${BYN_ICON}</td>` +
            `</tr>`;
        }).join('');

        sumBynNoVat = +sumBynNoVat.toFixed(2);
        const _roTotVr = getOrderVatRate(order);
        const vatByn = +(sumBynNoVat * _roTotVr).toFixed(2);
        const totalBynVat = order.totalWithVat !== undefined ? Number(order.totalWithVat) : +(sumBynNoVat + vatByn).toFixed(2);

        const shipLine = order.isShipped
            ? `<div style="grid-column:1 / -1; color:#2C2C2C; font-size:12px;">Отгружен: <strong>${escapeHtml(order.shippedAt || '')}</strong>${order.ttnNumber ? ` • ТТН: <strong>${escapeHtml(order.ttnNumber)}</strong>` : ''}</div>`
            : '';
        const payRow = paid > 0
            ? `<div style="display:flex; justify-content:space-between; margin-top:4px; padding-top:4px; border-top:1px dashed var(--border); font-size:12px;"><span class="crm-muted">Оплачено / Остаток:</span><span><strong style="color:var(--success);">${paid.toFixed(2)}${BYN_ICON}</strong> / <strong>${left.toFixed(2)}${BYN_ICON}</strong></span></div>`
            : '';

        if (titleEl) {
            const _bTitle = modalTitle || `Счёт на оплату № ${order.invoiceNum}`;
            titleEl.innerHTML = escapeHtml(_bTitle) + ' ' + statusBadge.replace('class="badge ', 'style="vertical-align:middle; margin-left:8px; font-size:12px;" class="badge ');
        }

        document.getElementById('orderSummaryText').innerHTML =
            `<div style="background:#f8fafd; border:1px solid var(--border); border-radius:10px; padding:12px 16px; margin-bottom:12px;">` +
                `<div style="display:grid; grid-template-columns: 1.4fr 1fr; gap:16px; align-items:stretch;">` +
                    `<div style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">` +
                        `<div>` +
                            (cancelBtnHtml ? `<div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:10px;">${cancelBtnHtml}</div>` : '') +
                            `<div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px 14px; font-size:13.5px; line-height:1.45;">` +
                                `<div><span class="crm-muted">Продавец:</span> <strong>${escapeHtml(settings.companyName || '')}</strong><div style="margin-top:2px;"><span class="crm-muted">УНП:</span> <strong>${sellerUnp}</strong></div></div>` +
                                `<div><span class="crm-muted">Покупатель:</span> <strong>${escapeHtml(order.clientName)}</strong><div style="margin-top:2px;"><span class="crm-muted">УНП:</span> <strong>${buyerUnp}</strong></div></div>` +
                                `<div><span class="crm-muted">Дата док.:</span> <strong>${escapeHtml(order.date)}</strong></div>` +
                                `<div><span class="crm-muted">Отсрочка / Скидка:</span> <strong>${delayDays} дн. / ${docDiscount}%</strong></div>` +
                                shipLine +
                            `</div>` +
                        `</div>` +
                        `<div style="display:inline-flex; width:fit-content; max-width:100%; align-items:center; gap:8px; background:#fff; border:1px solid #dbeafe; padding:6px 12px; border-radius:8px; font-size:12px;">` +
                            `<span style="color:#2C2C2C; font-weight:600;">Курс на момент заказа:</span>` +
                            `<strong style="color:#0f172a;">${docRate.toFixed(4)} BYN/EUR</strong>` +
                        `</div>` +
                    `</div>` +
                    `<div style="background:#fff; border:1px solid var(--border); border-radius:8px; padding:10px 14px; font-size:13px;">` +
                        `<div class="crm-summary-row"><span class="crm-muted">Сумма EUR (с НДС):</span><strong>${sumEurWithVat.toFixed(2)} EUR</strong></div>` +
                        `<div class="crm-summary-row"><span class="crm-muted">Сумма BYN (без НДС):</span><strong>${sumBynNoVat.toFixed(2)}${BYN_ICON}</strong></div>` +
                        `<div class="crm-summary-row"><span class="crm-muted">НДС (${Math.round(_roTotVr * 100)}%):</span><strong>${vatByn.toFixed(2)}${BYN_ICON}</strong></div>` +
                        `<div style="display:flex; justify-content:space-between; padding-top:6px; border-top:1px dashed var(--border); font-size:15px;"><span><strong>Всего с НДС:</strong></span><strong class="crm-primary">${totalBynVat.toFixed(2)}${BYN_ICON}</strong></div>` +
                        `<div style="display:flex; justify-content:space-between; margin-top:4px; font-size:12px; color:var(--text-muted);"><span>Общий вес:</span><span>${totalWeight.toFixed(2)} кг</span></div>` +
                        payRow +
                    `</div>` +
                `</div>` +
            `</div>` +
            `<div style="max-height: 36vh; overflow-y: auto; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 4px;">` +
                `<table class="crm-fs-12">` +
                    `<thead><tr><th class="mob-hide" style="width:36px; text-align:center;">№</th><th>Артикул</th><th class="mob-hide">Наименование</th><th class="crm-text-center mob-hide">Ед.</th><th class="crm-text-center">Кол-во</th><th class="crm-text-right mob-hide">Цена EUR</th><th class="crm-text-right mob-hide">Цена BYN</th><th class="crm-text-right mob-hide">Сумма BYN</th><th class="crm-text-center mob-hide">НДС, %</th><th class="crm-text-right mob-hide">Сумма НДС</th><th class="crm-text-right">Всего с НДС</th></tr></thead>` +
                    `<tbody>${rowsHtml || '<tr><td colspan="11" style="text-align:center; padding:14px; color:var(--text-muted);">Нет позиций</td></tr>'}</tbody>` +
                `</table>` +
            `</div>`;

        if (footerEl) {
            const repeatHtml = showRepeatBtn
                ? `<button type="button" class="btn btn-outline" onclick="repeatOrder(${order.id}); closeOrderModal();">↻ Повторить заказ</button>`
                : '';
            footerEl.innerHTML =
                `<button type="button" class="btn btn-success" onclick="downloadOrderExcel(${order.id})">📊 Скачать Excel (.xlsx)</button>` +
                `<button type="button" class="btn" onclick="printOrderPdf(${order.id})">🖨️ Печать / PDF</button>` +
                repeatHtml +
                `<button type="button" class="btn btn-outline" onclick="closeOrderModal()">Закрыть</button>`;
        }
        document.getElementById('orderModal').style.display = 'flex';
    }

    async function cancelBuyerOrderFromModal(orderId) {
        await cancelBuyerReserve(orderId);
        const ord = orders.find(o => o.id === orderId);
        if (ord && ord.status === 'cancelled') {
            closeOrderModal();
        }
    }

    function viewOrderDetails(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order) return;
        currentOrderId = order.id;

        const isAdminMode = !document.getElementById('adminView').classList.contains('hidden');
        const titleEl = document.querySelector('#orderModal h3');
        const modalBox = document.getElementById('orderModalBox');
        const footerEl = document.getElementById('orderModalFooter');

        if (!isAdminMode) {
            renderBuyerOrderCard(order, `Счёт на оплату № ${order.invoiceNum}`, true);
            return;
        }

        if (modalBox) modalBox.style.maxWidth = '1280px';
        const clientObj = findClientForOrder(order);
        const defaultEffRate = +((Number(settings.eurRate) || 3.5) * (1 + (Number(settings.rateMarkup) || 0) / 100)).toFixed(4);
        const docRate = order.docRate ? Number(order.docRate) : defaultEffRate;
        const docDiscount = order.docDiscount !== undefined ? Number(order.docDiscount) : (clientObj ? Number(clientObj.discount) || 0 : 0);

        editingOrderDraft = {
            orderId: order.id,
            invoiceNum: order.invoiceNum,
            date: order.date,
            clientId: clientObj ? clientObj.id : (order.clientId ?? null),
            clientName: order.clientName,
            delayDays: clientObj ? (Number(clientObj.delayDays) || 0) : 0,
            discount: docDiscount,
            rate: docRate,
            ttnNumber: order.ttnNumber || '',
            shippedAt: order.shippedAt || '',
            note: order.adminNote || '',
            isShipped: Boolean(order.isShipped),
            wasShipped: Boolean(order.wasShipped),
            status: order.status,
            currency: getOrderCurrency(order),
            vatRate: getOrderVatRate(order),
            pnlRateToByn: Number(order.pnlRateToByn) > 0 ? Number(order.pnlRateToByn) : '',
            items: order.items.map(it => {
                const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
                const discFactor = 1 - docDiscount / 100;
                const baseEur = it.baseEur !== undefined ? Number(it.baseEur) : (prod ? Number(prod.price) || 0 : (discFactor > 0 ? +((Number(it.price) * 1.2) / docRate / discFactor).toFixed(2) : 0));
                return {
                    sku: it.sku,
                    name: it.name,
                    unit: it.unit || (prod ? prod.unit : 'шт.') || 'шт.',
                    reqQty: it.reqQty !== undefined ? Number(it.reqQty) : Number(it.qty),
                    qty: Number(it.qty),
                    baseEur: baseEur,
                    priceByn: Number(it.price),
                    weight: prod ? (Number(prod.weight) || 0) : 0
                };
            })
        };

        renderAdminOrderEditor();
        document.getElementById('orderModal').style.display = 'flex';
    }
    function renderAdminOrderEditor() {
        const d = editingOrderDraft;
        if (!d) return;

        const titleEl = document.querySelector('#orderModal h3');
        if (titleEl) {
            const docType = d.status === 'deleted' ? 'Аннулированный документ' : (d.isShipped ? 'Расходная накладная' : 'Счёт на оплату');
            titleEl.textContent = `${docType} № ${d.invoiceNum}`;
        }


                       let sumBynNoVat = 0, sumEurWithVat = 0, totalWeight = 0;
        d.items.forEach(it => {
            const activeQty = d.isShipped ? (Number(it.qty) || 0) : (Number(it.reqQty) || 0);
            sumBynNoVat += it.priceByn * activeQty;
            sumEurWithVat += it.baseEur * (1 - d.discount / 100) * activeQty;
            totalWeight += (it.weight || 0) * activeQty;
        });
        sumBynNoVat = +sumBynNoVat.toFixed(2);
        const _edVr = getOrderVatRate(d);
        const vatByn = +(sumBynNoVat * _edVr).toFixed(2);
        const totalBynVat = +(sumBynNoVat + vatByn).toFixed(2);
        sumEurWithVat = +sumEurWithVat.toFixed(2);

        const isLocked = d.status === 'deleted';
        const isCancelled = d.status === 'cancelled';
        const isReadOnly = isLocked || isCancelled;
        const disAttr = isReadOnly ? 'disabled' : '';
        const reqDisAttr = (isReadOnly || d.isShipped) ? 'disabled' : '';
        const naklDisAttr = (isReadOnly || !d.isShipped) ? 'disabled' : '';
        const canReturnToInvoice = isLocked || d.isShipped || isCancelled;
        const isActiveInvoice = !d.isShipped && !isLocked && !isCancelled;
        const statusPills =
            `<button type="button" onclick="restoreDraftOrderFromModal()" ${!canReturnToInvoice ? 'disabled' : ''} style="border:1px solid ${isActiveInvoice ? '#f59e0b' : (canReturnToInvoice ? '#cbd9ee' : 'transparent')}; background:${isActiveInvoice ? '#fef3c7' : (canReturnToInvoice ? '#fff' : '#f1f5f9')}; color:${isActiveInvoice ? '#92400e' : (canReturnToInvoice ? '#1769e8' : '#94a3b8')}; border-radius:999px; padding:6px 15px; font-size:13px; font-weight:700; cursor:${canReturnToInvoice ? 'pointer' : 'default'};" title="${canReturnToInvoice ? 'Вернуть документ в состояние «Счёт»' : ''}">Счёт</button>` +
            `<button type="button" onclick="convertDraftToWaybill()" ${d.isShipped || isLocked || isCancelled ? 'disabled' : ''} style="border:1px solid ${d.isShipped && !isLocked ? '#3b82f6' : '#cbd9ee'}; background:${d.isShipped && !isLocked ? '#dbeafe' : '#fff'}; color:${d.isShipped && !isLocked ? '#1e40af' : '#1769e8'}; border-radius:999px; padding:6px 15px; font-size:13px; font-weight:700; cursor:${d.isShipped || isLocked || isCancelled ? 'default' : 'pointer'};" title="Провести отгрузку и списать остатки со склада">Накладная</button>` +
            `<button type="button" onclick="deleteDraftOrderFromModal()" ${isLocked ? 'disabled' : ''} style="border:1px solid ${isLocked ? '#ef4444' : '#fecaca'}; background:${isLocked ? '#fee2e2' : '#fff'}; color:#991b1b; border-radius:999px; padding:6px 15px; font-size:13px; font-weight:700; cursor:${isLocked ? 'default' : 'pointer'};" title="Аннулировать документ">Удалён</button>`;

        const origOrder = orders.find(o => o.id === d.orderId);
        const origWasDeducted = origOrder && Boolean(origOrder.stockDeducted);
        const origIsReserved = origOrder && origOrder.status === 'reserved' && !origOrder.isShipped && origOrder.expiresAt > Date.now();
        const showWaybillQty = d.isShipped || (isLocked && d.wasShipped);

        const rowsHtml = d.items.map((it, i) => {
            let lockedByThisOrder = 0;
            if (origOrder && (origWasDeducted || origIsReserved)) {
                const origIt = origOrder.items.find(x => String(x.sku).trim() === String(it.sku).trim());
                if (origIt) lockedByThisOrder = origIt.stockQty !== undefined ? Number(origIt.stockQty) : Number(origIt.qty);
            }
            const activeQty = showWaybillQty ? (Number(it.qty) || 0) : (Number(it.reqQty) || 0);
            const baseAvail = (Number(getAvailableStock(it.sku)) || 0) + lockedByThisOrder;
            const avail = (isCancelled || isLocked)
                ? Math.max(0, Number(getAvailableStock(it.sku)) || 0)
                : (!d.isShipped
                    ? Math.max(0, baseAvail)
                    : Math.max(0, baseAvail - activeQty));
            const rowSum = +(it.priceByn * activeQty).toFixed(2);
            const rowVat = +(rowSum * getOrderVatRate(d)).toFixed(2);
            const rowWithVat = +(rowSum + rowVat).toFixed(2);
            const discEur = +(it.baseEur * (1 - d.discount / 100)).toFixed(3);
            const reqInputStyle = (d.isShipped || isReadOnly)
                ? 'width:68px; min-height:30px; padding:3px 6px; text-align:center; background:#f8fafc; color:#64748b; border-color:#e2e8f0;'
                : 'width:68px; min-height:30px; padding:3px 6px; text-align:center; font-weight:700; color:#2C2C2C;';
            const naklInputStyle = !d.isShipped
                ? 'width:68px; min-height:30px; padding:3px 6px; text-align:center; background:#f8fafc; color:#94a3b8; border-color:#e2e8f0;'
                : 'width:68px; min-height:30px; padding:3px 6px; text-align:center; font-weight:700; color:#111b35;';
            return `<tr>` +
                `<td style="text-align:center; color:var(--text-muted);">${i + 1}</td>` +
                `<td style="max-width:250px;">` +
                    `<strong style="display:block; color:#0f172a; font-size:12.5px; line-height:1.25;">${escapeHtml(it.sku)}</strong>` +
                    `<div title="${escapeHtml(it.name)}" style="font-size:11.5px; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:240px; margin-top:2px; cursor:help;">${escapeHtml(it.name)}</div>` +
                    `${Array.isArray(it.batchAllocations) && it.batchAllocations.length > 0 ? `<div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:4px;">${it.batchAllocations.map(a => `<span class="badge" style="background:#eff6ff; color:#2C2C2C; border:1px solid #bfdbfe; font-size:10.5px; padding:1px 6px;">${a.gtdNum ? 'ГТД: ' + escapeHtml(a.gtdNum) : 'Без ГТД'} (Приход №${escapeHtml(a.docNum)} — ${a.qty} ${escapeHtml(it.unit || 'шт.')})</span>`).join('')}</div>` : ''}` +
                `</td>` +
                `<td class="crm-text-center">${escapeHtml(it.unit)}${getProductPackQty(it.sku) > 0 ? `<div style="font-size:10px; color:#64748b; margin-top:2px;" title="Норма упаковки">уп: ${getProductPackQty(it.sku)}</div>` : ''}</td>` +
                `<td class="crm-text-center"><input type="number" id="draftOrderReqQty_${i}" min="0" value="${it.reqQty}" ${reqDisAttr} onchange="updateDraftReqQty(${i}, this.value)" onkeydown="handleDraftQtyEnter(event, false)" style="${reqInputStyle}"></td>` +
                `<td class="crm-text-center"><input type="number" id="draftOrderQty_${i}" min="0" value="${showWaybillQty ? it.qty : ''}" placeholder="—" ${naklDisAttr} onchange="updateDraftItemQty(${i}, this.value)" onkeydown="handleDraftQtyEnter(event, false)" style="${naklInputStyle}"></td>` +
                `<td style="text-align:center; cursor:pointer; user-select:none;" title="Двойной клик — движение по артикулу" ondblclick="openSkuMovementModal('${escapeJsStr(it.sku)}')"><span class="badge ${avail > 0 ? 'badge-green' : 'badge-yellow'}" style="font-size:11px;">${avail}</span></td>` +
                `<td style="text-align:center; white-space:nowrap;">${(() => { const _k = String(it.sku || '').trim().toLowerCase(); const _t = (supplies || []).filter(s => s && s.status === 'in_transit').reduce((sum, s) => { return sum + (s.items || []).filter(x => String(x.sku || '').trim().toLowerCase() === _k).reduce((ss, x) => ss + (Number(x.qty) || 0), 0); }, 0); return _t > 0 ? '<span class="badge crm-badge-indigo" style="font-size:11px;">🚚 ' + _t + '</span>' : '<span class="crm-muted">—</span>'; })()}</td>` +
                `<td style="text-align:right; white-space:nowrap;"><input type="number" step="0.001" min="0" value="${discEur.toFixed(3)}" ${disAttr} onchange="updateDraftItemPriceEur(${i}, this.value)" style="width:82px; min-height:30px; padding:3px 6px; text-align:right; color:var(--text-main);"></td>` +
                `<td style="text-align:right; white-space:nowrap;"><input type="number" step="0.001" min="0" value="${it.priceByn.toFixed(3)}" ${disAttr} onchange="updateDraftItemPrice(${i}, this.value)" style="width:86px; min-height:30px; padding:3px 6px; text-align:right; ${isReadOnly ? 'background:#f8fafc; color:#64748b; border-color:#e2e8f0;' : 'font-weight:700; color:var(--primary);'}"></td>` +
                `<td style="text-align:right; font-weight:700; white-space:nowrap;">${rowSum.toFixed(2)}${getOrderCurrIcon(getOrderCurrency(d))}</td>` +
                `<td style="text-align:center; color:var(--text-muted); white-space:nowrap;">${Math.round(getOrderVatRate(d) * 100)}%</td>` +
                `<td style="text-align:right; color:var(--text-muted); white-space:nowrap;">${rowVat.toFixed(2)}${getOrderCurrIcon(getOrderCurrency(d))}</td>` +
                `<td style="text-align:right; font-weight:700; color:var(--primary); white-space:nowrap;">${rowWithVat.toFixed(2)}${getOrderCurrIcon(getOrderCurrency(d))}</td>` +
                `<td class="crm-text-center">${!isReadOnly ? `<button type="button" onclick="removeDraftItem(${i})" style="background:none; border:none; color:var(--danger); cursor:pointer; font-weight:bold;" title="Удалить строку">✕</button>` : ''}</td>` +
            `</tr>`;

        }).join('');

        const addSelectOpts = '<option value="">+ Добавить товар в документ...</option>' +
            (products || []).slice(0, 300).map(p => `<option value="${escapeHtml(p.sku)}">${escapeHtml(p.sku)} — ${escapeHtml(p.name)} (ост: ${getAvailableStock(p.sku)})</option>`).join('');

        const _draftBuyerObj = (clients || []).find(cl => (d.clientId !== undefined && d.clientId !== null && String(cl.id) === String(d.clientId)) || String(cl.name || '').trim() === String(d.clientName || '').trim());
        const _sellerUnp = settings.unp ? escapeHtml(settings.unp) : '—';
        const _buyerUnp = (_draftBuyerObj && _draftBuyerObj.unp) ? escapeHtml(_draftBuyerObj.unp) : '—';

        const _stateBadgeTitle = isLocked
            ? ' <span class="badge crm-badge-red" style="vertical-align:middle; margin-left:8px; font-size:12px;">Аннулирован</span>'
            : (isCancelled
                ? (origOrder && origOrder.autoExpired
                    ? ' <span class="badge crm-badge-gray" style="vertical-align:middle; margin-left:8px; font-size:12px;" title="Резерв снят автоматически по истечении срока">Автоснятие</span>'
                    : ' <span class="badge crm-badge-gray" style="vertical-align:middle; margin-left:8px; font-size:12px;">Отменён</span>')
                : (d.isShipped
                    ? ' <span class="badge crm-badge-blue" style="vertical-align:middle; margin-left:8px; font-size:12px;">Отгружен</span>'
                    : ''));
        const _modalTitleEl = document.querySelector('#orderModal h3');
        if (_modalTitleEl) {
            const _baseTitle = isLocked
                ? `Аннулированный документ № ${escapeHtml(d.invoiceNum)}`
                : (d.isShipped ? `Расходная накладная № ${escapeHtml(d.invoiceNum)}` : `Счёт на оплату № ${escapeHtml(d.invoiceNum)}`);
            _modalTitleEl.innerHTML = _baseTitle + _stateBadgeTitle;
        }
        const _stockStateHtml = (isCancelled || isLocked)
            ? '<strong style="color:#047857;">Вернулся на склад</strong>'
            : (d.isShipped
                ? '<strong>Да</strong>'
                : (d.status === 'paid'
                    ? '<strong style="color:#065f46;">Резерв (оплачен)</strong>'
                    : '<strong style="color:#92400e;">Резерв (не оплачен)</strong>'));

        document.getElementById('orderSummaryText').innerHTML =
            `<div style="background:#f8fafd; border:1px solid var(--border); border-radius:10px; padding:12px 16px; margin-bottom:12px;">` +
                `<div style="display:grid; grid-template-columns: 1.4fr 1fr; gap:16px; align-items:stretch;">` +
                    `<div style="display:flex; flex-direction:column; justify-content:space-between; gap:10px;">` +
                        `<div>` +
                            `<div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px 14px; align-items:center; margin-bottom:12px;">` +
                                `<div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">${statusPills}</div>` +
                                `<div style="font-size:13px; color:var(--text-muted);">Списание склада: ${_stockStateHtml}</div>` +
                            `</div>` +
                            `<div style="display:grid; grid-template-columns: 1fr 1fr; gap:6px 14px; font-size:13.5px; line-height:1.45;">` +
                                `<div><span class="crm-muted">Продавец:</span> <strong>${escapeHtml(settings.companyName || '')}</strong><div style="margin-top:2px;"><span class="crm-muted">УНП:</span> <strong>${_sellerUnp}</strong></div></div>` +
                                `<div><span class="crm-muted">Покупатель:</span> ` +
                                    ((!d.isShipped && !isReadOnly)
                                        ? `<select id="draftClientSelect" onchange="onDraftOrderClientChange(this.value)" style="display:inline-block; width:auto; max-width:260px; min-height:26px; height:26px; padding:0 6px; font-size:13px; font-weight:700; margin-left:4px; vertical-align:middle;">` +
                                            (clients || []).map(cl => `<option value="${escapeHtml(String(cl.id))}" ${(_draftBuyerObj && String(_draftBuyerObj.id) === String(cl.id)) || (! _draftBuyerObj && String(cl.name || '').trim() === String(d.clientName || '').trim()) ? 'selected' : ''}>${escapeHtml(cl.name)}</option>`).join('') +
                                          `</select>`
                                        : `<strong>${escapeHtml(d.clientName)}</strong>`) +
                                    `<div style="margin-top:2px;"><span class="crm-muted">УНП:</span> <strong>${_buyerUnp}</strong></div></div>` +
                                `<div><span class="crm-muted">Дата док.:</span> <strong>${escapeHtml(d.date)}</strong></div>` +
                                `<div><span class="crm-muted">Отсрочка / Скидка:</span> <strong>${d.delayDays} дн. / ${d.discount}%</strong></div>` +
                            `</div>` +
                        `</div>` +
                        `<div style="display:flex; align-items:flex-end; gap:8px; flex-wrap:wrap;">` +
                            `<div style="display:inline-flex; width:fit-content; max-width:100%; align-items:center; gap:6px; flex-wrap:wrap; background:#fff; border:1px solid #dbeafe; padding:4px 8px; border-radius:7px; height:32px; box-sizing:border-box;">` +
                                `<span style="font-size:11px; font-weight:700; color:#2C2C2C;">Курс EUR/${getOrderCurrency(d)}:</span>` +
                                `<input type="number" step="0.0001" id="draftDocRateInput" value="${d.rate}" ${disAttr} style="width:72px; min-height:24px; height:24px; max-height:24px; padding:0 5px; font-size:12px; font-weight:700; text-align:center; box-sizing:border-box;">` +
                                (!isReadOnly ? `<button type="button" class="btn btn-outline" style="height:24px; min-height:24px; max-height:24px; line-height:1; padding:0 8px; font-size:11px; font-weight:600; border-radius:6px; box-sizing:border-box;" onclick="recalcDraftByRate()" title="Пересчитать цены по указанному курсу">Пересчитать</button>` : '') +
                            `</div>` +
                        `</div>` +
                        `<div style="display:grid; grid-template-columns: repeat(${d.currency !== 'BYN' ? 5 : 4}, minmax(105px, 1fr)); gap:8px; margin-top:8px;">` +
                            `<div><label style="font-size:10.5px; margin-bottom:2px; color:var(--text-muted);">Номер счёта</label><input type="text" id="draftInvNumInput" value="${escapeHtml(String(d.invoiceNum ?? ''))}" ${disAttr} placeholder="№ счёта" style="min-height:30px; height:30px; padding:0 8px; font-size:12.5px;"></div>` +
                            `<div><label style="font-size:10.5px; margin-bottom:2px; color:var(--text-muted);">Дата счёта</label><input type="date" id="draftDateInput" value="${escapeHtml(_ruDateToIso(d.date || ''))}" ${disAttr} style="min-height:30px; height:30px; padding:0 6px; font-size:12.5px;"></div>` +
                            `<div><label style="font-size:10.5px; margin-bottom:2px; color:var(--text-muted);">№ ТТН / Накладной${d.isShipped ? ' *' : ''}</label><input type="text" id="draftTtnInput" value="${escapeHtml(d.ttnNumber)}" ${disAttr} placeholder="№ ТТН" style="min-height:30px; height:30px; padding:0 8px; font-size:12.5px;${d.isShipped && !String(d.ttnNumber || '').trim() ? ' border-color:#d97706;' : ''}"></div>` +
                            `<div><label style="font-size:10.5px; margin-bottom:2px; color:var(--text-muted);">Дата отгрузки${d.isShipped ? ' *' : ''}</label><input type="date" id="draftShipDateInput" value="${escapeHtml(_ruDateToIso(d.shippedAt || ''))}" ${disAttr} style="min-height:30px; height:30px; padding:0 6px; font-size:12.5px;${d.isShipped && !String(d.shippedAt || '').trim() ? ' border-color:#d97706;' : ''}"></div>` +
                            (d.currency !== 'BYN'
                                ? `<div><label style="font-size:10.5px; margin-bottom:2px; color:#92400e;" title="Фиксированный курс ${escapeHtml(d.currency)} → BYN на дату отгрузки для стабильного P&L">Курс → BYN (P&L)</label><input type="number" step="0.0001" id="draftPnlRateInput" value="${d.pnlRateToByn ? escapeHtml(String(d.pnlRateToByn)) : ''}" ${disAttr} placeholder="${escapeHtml(String(d.currency === 'RUB' ? (settings.rubRate || 0.0366) : (settings.eurRate || 3.5)))}" style="min-height:30px; height:30px; padding:0 8px; font-size:12.5px; border-color:#e7d5a8;"></div>`
                                : '') +
                        `</div>` +
                    `</div>` +
                    `<div style="background:#fff; border:1px solid var(--border); border-radius:8px; padding:10px 14px; font-size:13px;">` +
                        `<div class="crm-summary-row"><span class="crm-muted">Сумма EUR (с НДС):</span><strong>${sumEurWithVat.toFixed(2)} EUR</strong></div>` +
                        `<div class="crm-summary-row"><span class="crm-muted">Сумма ${getOrderCurrency(d)} (без НДС):</span><strong>${sumBynNoVat.toFixed(2)}${getOrderCurrIcon(getOrderCurrency(d))}</strong></div>` +
                        `<div class="crm-summary-row"><span class="crm-muted">НДС (${Math.round(_edVr * 100)}%):</span><strong>${vatByn.toFixed(2)}${getOrderCurrIcon(getOrderCurrency(d))}</strong></div>` +
                        `<div style="display:flex; justify-content:space-between; padding-top:6px; border-top:1px dashed var(--border); font-size:15px;"><span><strong>Всего с НДС:</strong></span><strong class="crm-primary">${totalBynVat.toFixed(2)}${getOrderCurrIcon(getOrderCurrency(d))}</strong></div>` +
                        `<div style="display:flex; justify-content:space-between; margin-top:4px; font-size:12px; color:var(--text-muted);"><span>Общий вес:</span><span>${totalWeight.toFixed(2)} кг</span></div>` +
                        (() => {
                            const m = getOrderMarginInfo(d, sumBynNoVat);
                            if (m.matchedCount === 0) return '';
                            const color = m.profitByn >= 0 ? '#065f46' : 'var(--danger)';
                            const partHint = m.matchedCount < m.totalCount ? ` (${m.matchedCount}/${m.totalCount} поз.)` : '';
                            return `<div style="display:flex; justify-content:space-between; margin-top:5px; padding-top:5px; border-top:1px dashed var(--border); font-size:12px; color:var(--text-muted);" title="Оценка по последней себестоимости из поставок (с учётом ГТД и затрат, без НДС)">` +
                                `<span>Маржа${partHint}:</span>` +
                                `<strong style="color:${color};">${m.profitByn >= 0 ? '+' : ''}${m.profitByn.toFixed(2)}${BYN_ICON} (${m.marginPct.toFixed(1)}%)</strong></div>`;
                        })() +
                    `</div>` +
                `</div>` +
            `</div>` +
            (!isReadOnly ? buildProductComboHtml('orderAddCombo', 'Начните вводить артикул или название...', false) : '') +
            `<div style="max-height: 36vh; overflow-y: auto; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 10px;">` +
                              `<table class="crm-fs-12">` +
                    `<thead><tr><th style="width:36px; text-align:center;">№</th><th style="max-width:250px;">Артикул / Наименование</th><th class="crm-text-center">Ед.</th><th class="crm-text-center">Заяв.</th><th class="crm-text-center">Накл.</th><th class="crm-text-center">Склад</th><th class="crm-text-center">В пути</th><th class="crm-text-right">Цена EUR</th><th class="crm-text-right">Цена ${getOrderCurrency(d)}</th><th class="crm-text-right">Сумма ${getOrderCurrency(d)}</th><th class="crm-text-center">НДС, %</th><th class="crm-text-right">Сумма НДС</th><th class="crm-text-right">Всего с НДС</th><th style="width:32px;"></th></tr></thead>` +
                    `<tbody>${rowsHtml || '<tr><td colspan="14" style="text-align:center; padding:14px; color:var(--text-muted);">Нет позиций в документе</td></tr>'}</tbody>` +
                `</table>` +

            `</div>` +
            `<div><label style="font-size:11px; margin-bottom:2px;">Примечание к документу</label><input type="text" id="draftNoteInput" value="${escapeHtml(d.note)}" ${disAttr} placeholder="Комментарий, кто получил и т.д." style="min-height:34px; font-size:13px; width:100%;"></div>`;

                const isPendingWaybill = d.isShipped && origOrder && !origOrder.isShipped;
        const saveBtnLabel = isPendingWaybill ? '🚚 Провести накладную' : '💾 Сохранить изменения';
        const footerEl = document.getElementById('orderModalFooter');
        if (footerEl) {
            footerEl.innerHTML =
                (!isReadOnly ? `<button type="button" class="btn btn-success" onclick="saveAdminOrderChanges()">${saveBtnLabel}</button>` : '') +
                `<button type="button" class="btn btn-outline" onclick="downloadOrderExcel(${d.orderId})">📊 Скачать Excel</button>` +
                `<button type="button" class="btn btn-outline" onclick="printOrderPdf(${d.orderId})">🖨️ Печать / PDF</button>` +
                `<button type="button" class="btn btn-outline" onclick="closeOrderModal()">Закрыть</button>`;
        }

    }

    function repeatOrder(orderId) {
        if (!currentClient) return;
        const order = orders.find(o => o.id === orderId);
        if (!order || !Array.isArray(order.items)) return;
        let added = 0, skipped = [];
        order.items.forEach(it => {
            const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
            if (!prod) { skipped.push(it.sku); return; }
            const want = Number(it.qty) || 1;
            const avail = Number(getAvailableStock(prod.sku)) || 0;
            const take = avail > 0 ? Math.min(want, avail) : want;
            if (take > 0) {
                cart[prod.sku] = (cart[prod.sku] || 0) + take;
                added++;
            }
        });
        renderCatalog(false);
        updateCart();
        if (window.crmNavigate) window.crmNavigate('buyer-catalog');
        if (added > 0) {
            const msg = skipped.length > 0
                ? `В корзину перенесено позиций: ${added}. Не найдено в прайсе: ${skipped.join(', ')}.`
                : `В корзину перенесено позиций: ${added}. Проверьте количество и оформите заказ.`;
            showToast(msg, 'success');
        } else {
            showNotice('Товары из выбранного заказа больше не присутствуют в текущем прайс-листе.', 'Не удалось повторить', '⚠️');
        }
    }

    async function releaseExpiredReserves() {
        const now = Date.now();
        const targets = (orders || []).filter(o => {
            if (o.status !== 'reserved' || o.isShipped) return false;
            const itemsArr = Array.isArray(o.items) ? o.items : [];
            const totalSt = itemsArr.reduce((s, i) => s + (i.stockQty !== undefined ? Number(i.stockQty) : Number(i.qty || 0)), 0);
            if (o.hasPreorder && totalSt === 0) return false;
            const expT = Number(o.expiresAt);
            return !isNaN(expT) && expT > 0 && expT <= now && getOrderPaidInfo(o).paid === 0;
        });
        if (targets.length === 0) return;
        const ok = await showConfirm(`Перевести ${targets.length} неоплаченных счетов с истёкшим резервом в статус «Отменён»? Зарезервированные товары вернутся в продажу.`, 'Освобождение резервов', '⏱️', 'Освободить', true);
        if (!ok) return;
        targets.forEach(o => { o.status = 'cancelled'; });
        safeStorageSet('b2b_orders', orders);
        renderOrdersTable();
        renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (window.crmUpdateStats) window.crmUpdateStats();
        showToast(`Освобождено просроченных резервов: ${targets.length}`, 'success');
    }

    function printOrderPdf(orderId = currentOrderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order) { showNotice('Заказ не найден!', 'Ошибка', '⚠️'); return; }
        const printWin = window.open('', '_blank', 'width=960,height=740');
        if (!printWin) { showNotice('Браузер заблокировал всплывающее окно печати. Разрешите всплывающие окна для этого сайта.', 'Печать заблокирована', '🖨️'); return; }

        const buyerObj = findClientForOrder(order);
        const docTitle = order.isShipped ? `РАСХОДНАЯ НАКЛАДНАЯ (СПЕЦИФИКАЦИЯ) № ${order.invoiceNum}` : `СЧЁТ НА ОПЛАТУ № ${order.invoiceNum}`;
        const term = order.preorderTerm || settings.preorderTerm || '10–14 раб. дн.';
        let idx = 1, totalQty = 0, totalSumNoVat = 0, totalVat = 0, totalWithVat = 0;

        const rowsHtml = (order.items || []).map(item => {
            const sumNoVat = +(Number(item.price) * Number(item.qty)).toFixed(2);
            const _pdfVr = getOrderVatRate(order);
            const vatSum = +(sumNoVat * _pdfVr).toFixed(2);
            const rowWithVat = +(sumNoVat + vatSum).toFixed(2);
            totalQty += Number(item.qty) || 0;
            totalSumNoVat = +(totalSumNoVat + sumNoVat).toFixed(2);
            totalVat = +(totalVat + vatSum).toFixed(2);
            totalWithVat = +(totalWithVat + rowWithVat).toFixed(2);
            let note = '';
            if (item.preorderQty > 0) {
                note = item.stockQty > 0
                    ? `<div style="font-size:10px;color:#2C2C2C;">Со склада: ${item.stockQty} ${escapeHtml(item.unit || 'шт.')}; Под заказ: ${item.preorderQty} (${escapeHtml(term)})</div>`
                    : `<div style="font-size:10px;color:#2C2C2C;">Под заказ (~${escapeHtml(term)})</div>`;
            }
            return `<tr>
                <td class="crm-text-center">${idx++}</td>
                <td><strong>${escapeHtml(item.sku)}</strong> ${escapeHtml(item.name)}${note}</td>
                <td class="crm-text-center">${escapeHtml(item.unit || 'шт.')}</td>
                <td class="crm-text-right">${item.qty}</td>
                <td style="text-align:right;white-space:nowrap;">${Number(item.price).toFixed(3)}</td>
                <td style="text-align:right;white-space:nowrap;">${sumNoVat.toFixed(2)}</td>
                <td class="crm-text-center">${Math.round(_pdfVr * 100)}%</td>
                <td style="text-align:right;white-space:nowrap;">${vatSum.toFixed(2)}</td>
                <td style="text-align:right;white-space:nowrap;font-weight:bold;">${rowWithVat.toFixed(2)}</td>
            </tr>`;
        }).join('');

        const logoHtml = settings.logo ? `<img src="${escapeHtml(settings.logo)}" style="max-height:56px;max-width:220px;margin-bottom:6px;display:block;">` : '';
        const supParts = [
            settings.legalAddress ? `Адрес: ${escapeHtml(settings.legalAddress)}` : '',
            settings.unp ? `УНП: ${escapeHtml(settings.unp)}` : '',
            (() => {
                const _invCurr = String(order.currency || (buyerObj && buyerObj.currency) || 'BYN').toUpperCase();
                const _acc = (_invCurr === 'EUR' && settings.bankAccountEUR)
                    ? settings.bankAccountEUR
                    : (_invCurr === 'RUB' && settings.bankAccountRUB)
                        ? settings.bankAccountRUB
                        : settings.bankAccount;
                return _acc ? `Р/с (${_invCurr}): ${escapeHtml(_acc)}` : '';
            })(),
            settings.phone ? `Тел: ${escapeHtml(settings.phone)}` : ''
        ].filter(Boolean).join(' • ');
        const buyerParts = [
            buyerObj && buyerObj.legalAddress ? `Адрес: ${escapeHtml(buyerObj.legalAddress)}` : (buyerObj && buyerObj.requisites ? escapeHtml(buyerObj.requisites) : ''),
            buyerObj && buyerObj.unp ? `УНП: ${escapeHtml(buyerObj.unp)}` : '',
            buyerObj && buyerObj.bankAccount ? `Р/с: ${escapeHtml(buyerObj.bankAccount)}` : '',
            buyerObj && buyerObj.phone ? `Тел: ${escapeHtml(buyerObj.phone)}` : ''
        ].filter(Boolean).join(' • ');

        printWin.document.write('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>' + escapeHtml(docTitle) + '</title>' +
            '<style>@page{size:A4 portrait;margin:12mm;}*{box-sizing:border-box;}body{font-family:Arial,sans-serif;font-size:11px;color:#111;margin:0;line-height:1.4;}' +
            '.box{border:1px solid #333;padding:8px 10px;margin-bottom:10px;}.title{text-align:center;font-size:15px;font-weight:bold;margin:12px 0 4px;}' +
            '.meta{text-align:center;font-size:11px;color:#444;margin-bottom:12px;}table{width:100%;border-collapse:collapse;margin-bottom:12px;}' +
            'th,td{border:1px solid #333;padding:5px 6px;vertical-align:middle;}th{background:#f3f4f6;font-size:10px;text-align:center;}' +
            '.totals{margin-bottom:14px;font-size:12px;}.signs{display:flex;justify-content:space-between;margin-top:26px;font-size:11px;gap:24px;}' +
            '.sign-col{flex:1;border-top:1px solid #333;padding-top:6px;margin-top:28px;}</style></head><body>' +
            `<div class="box">${logoHtml}<div><strong>ПОСТАВЩИК: ${escapeHtml(settings.companyName || '')}</strong></div>${supParts ? `<div>${supParts}</div>` : ''}</div>` +
            `<div class="title">${escapeHtml(docTitle)}</div>` +
            `<div class="meta">Дата: ${escapeHtml(order.date)} | Оплата: ${escapeHtml(order.paymentTermText || '')} | Получение: ${escapeHtml(order.deliveryTermText || '')}${order.ttnNumber ? ` | ТТН: ${escapeHtml(order.ttnNumber)}` : ''}</div>` +
            `<div class="box"><strong>ПОКУПАТЕЛЬ: ${escapeHtml(order.clientName)}</strong>${buyerParts ? `<div>${buyerParts}</div>` : ''}</div>` +
            '<table><thead><tr><th>№</th><th>Наименование товара</th><th>Ед.</th><th>Кол-во</th><th>Цена, BYN</th><th>Сумма, BYN</th><th>НДС</th><th>Сумма НДС</th><th>Всего с НДС</th></tr></thead>' +
            `<tbody>${rowsHtml}</tbody><tfoot><tr style="font-weight:bold;background:#f8fafc;"><td class="crm-text-right" colspan="3">ИТОГО:</td><td class="crm-text-right">${totalQty}</td><td class="crm-text-center">х</td><td class="crm-text-right">${totalSumNoVat.toFixed(2)}</td><td class="crm-text-center">х</td><td class="crm-text-right">${totalVat.toFixed(2)}</td><td class="crm-text-right">${totalWithVat.toFixed(2)}</td></tr></tfoot></table>` +
            `<div class="totals"><div>Сумма НДС: <strong>${escapeHtml(sumToWordsByn(totalVat))}</strong></div><div style="margin-top:4px;">Всего к оплате с НДС: <strong>${escapeHtml(sumToWordsByn(totalWithVat))}</strong></div></div>` +
            `<div class="signs"><div style="flex:1;"><strong>ПОСТАВЩИК:</strong> ${escapeHtml(settings.companyName || '')}<div class="sign-col">Подпись / М.П.</div></div>` +
            `<div style="flex:1;"><strong>ПОКУПАТЕЛЬ:</strong> ${escapeHtml(order.clientName)}<div class="sign-col">Подпись / М.П.</div></div></div>` +
            '<scr' + 'ipt>window.onload=function(){setTimeout(function(){window.print();},250);};</scr' + 'ipt></body></html>');
        printWin.document.close();
    }
    function syncDraftMetaFromInputs() {
        if (!editingOrderDraft) return;
        const rateEl = document.getElementById('draftDocRateInput');
        const invNumEl = document.getElementById('draftInvNumInput');
        const dateEl = document.getElementById('draftDateInput');
        const ttnEl = document.getElementById('draftTtnInput');
        const shipDateEl = document.getElementById('draftShipDateInput');
        const noteEl = document.getElementById('draftNoteInput');
        if (rateEl && parseFloat(rateEl.value) > 0) editingOrderDraft.rate = parseFloat(rateEl.value);
        const pnlRateEl = document.getElementById('draftPnlRateInput');
        if (pnlRateEl) {
            const pv = parseFloat(String(pnlRateEl.value).replace(',', '.'));
            editingOrderDraft.pnlRateToByn = (pv > 0) ? pv : '';
        }
        if (invNumEl) {
            const v = invNumEl.value.trim();
            if (v) editingOrderDraft.invoiceNum = /^\d+$/.test(v) ? parseInt(v, 10) : v;
        }
        if (dateEl && dateEl.value) {
            const ru = _isoDateToRu(dateEl.value);
            if (ru) editingOrderDraft.date = ru;
        }
        if (ttnEl) editingOrderDraft.ttnNumber = ttnEl.value.trim();
        if (shipDateEl) {
            editingOrderDraft.shippedAt = shipDateEl.value ? (_isoDateToRu(shipDateEl.value) || editingOrderDraft.shippedAt) : '';
        }
        if (noteEl) editingOrderDraft.note = noteEl.value.trim();
    }

        function onDraftOrderClientChange(clientIdVal) {
        if (!editingOrderDraft || editingOrderDraft.isShipped) return;
        syncDraftMetaFromInputs();
        const cl = (clients || []).find(c => String(c.id) === String(clientIdVal));
        if (!cl) return;
        editingOrderDraft.clientId = cl.id;
        editingOrderDraft.clientName = cl.name;
        editingOrderDraft.delayDays = Number(cl.delayDays) || 0;
        editingOrderDraft.discount = Number(cl.discount) || 0;
        const _prevCurr = editingOrderDraft.currency || 'BYN';
        const _nextCurr = getOrderCurrency(cl);
        editingOrderDraft.currency = _nextCurr;
        editingOrderDraft.vatRate = getOrderVatRate({ clientId: cl.id, clientName: cl.name });
        if (_prevCurr !== _nextCurr) {
            editingOrderDraft.rate = _nextCurr === 'RUB'
                ? getDefaultEurRubRate()
                : +((Number(settings.eurRate) || 3.5) * (1 + (Number(settings.rateMarkup) || 0) / 100)).toFixed(4);
        }
        renderAdminOrderEditor();
    }

    function recalcDraftByRate() {
        if (!editingOrderDraft) return;
        syncDraftMetaFromInputs();
        const r = Number(editingOrderDraft.rate) || 1;
        const disc = Number(editingOrderDraft.discount) || 0;
        editingOrderDraft.items.forEach(it => {
            it.priceByn = calcClientPriceBynNoVat(it.baseEur, disc, r);
        });
        renderAdminOrderEditor();
    }


       function updateDraftReqQty(idx, val) {
        if (!editingOrderDraft || !editingOrderDraft.items[idx] || editingOrderDraft.isShipped) return;
        syncDraftMetaFromInputs();
        const q = Math.max(0, parseInt(val, 10) || 0);
        editingOrderDraft.items[idx].reqQty = q;
        editingOrderDraft.items[idx].qty = q;
        renderAdminOrderEditor();
    }

    function updateDraftItemQty(idx, val) {
        if (!editingOrderDraft || !editingOrderDraft.items[idx] || !editingOrderDraft.isShipped) return;
        syncDraftMetaFromInputs();
        const q = Math.max(0, parseInt(val, 10) || 0);
        editingOrderDraft.items[idx].qty = q;
        renderAdminOrderEditor();
    }

        function convertDraftToWaybill() {
        if (!editingOrderDraft || editingOrderDraft.isShipped || editingOrderDraft.status === 'deleted') return;
        syncDraftMetaFromInputs();
        const shortages = [];
        (editingOrderDraft.items || []).forEach(it => {
            const needQty = Number(it.reqQty) > 0 ? Number(it.reqQty) : (Number(it.qty) || 0);
            if (needQty <= 0) return;
            const batches = typeof getAvailableSupplyBatchesForSku === 'function'
                ? getAvailableSupplyBatchesForSku(it.sku, editingOrderDraft.orderId)
                : [];
            const availQty = batches.reduce((s, b) => s + (Number(b.remainingQty) || 0), 0);
            if (availQty < needQty) {
                shortages.push(`• ${it.sku}: нужно ${needQty} ${it.unit || 'шт.'}, оприходовано свободно: ${availQty} ${it.unit || 'шт.'}`);
            }
        });
        if (shortages.length > 0) {
            showNotice(
                `Нельзя отгрузить накладную № ${editingOrderDraft.invoiceNum || editingOrderDraft.orderId}, пока товар не поставлен на приход:\n${shortages.join('\n')}\nСначала оприходуйте поставку в разделе «Поставки».`,
                'Товар ещё не на приходе',
                '⛔'
            );
            return;
        }
        editingOrderDraft.items.forEach(it => {
            it.qty = Number(it.reqQty) || 0;
        });
        editingOrderDraft.isShipped = true;
        renderAdminOrderEditor();
    }


        function updateDraftItemPrice(idx, val) {
        if (!editingOrderDraft || !editingOrderDraft.items[idx]) return;
        syncDraftMetaFromInputs();
        const p = Math.max(0, parseFloat(String(val).replace(',', '.')) || 0);
        editingOrderDraft.items[idx].priceByn = +p.toFixed(3);
        const rate = Number(editingOrderDraft.rate) || 1;
        const discFactor = 1 - (Number(editingOrderDraft.discount) || 0) / 100;
        const eurWithVat = +((p * 1.2) / rate).toFixed(2);
        editingOrderDraft.items[idx].baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
        renderAdminOrderEditor();
    }

    function updateDraftItemPriceEur(idx, val) {
        if (!editingOrderDraft || !editingOrderDraft.items[idx]) return;
        syncDraftMetaFromInputs();
        const eurWithVat = Math.max(0, parseFloat(String(val).replace(',', '.')) || 0);
        const rate = Number(editingOrderDraft.rate) || 1;
        const discFactor = 1 - (Number(editingOrderDraft.discount) || 0) / 100;
        editingOrderDraft.items[idx].baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
        editingOrderDraft.items[idx].priceByn = +((eurWithVat / 1.2) * rate).toFixed(3);
        renderAdminOrderEditor();
    }

    async function deleteDraftOrderFromModal() {
        if (!editingOrderDraft) return;
        const orderId = editingOrderDraft.orderId;
        await deleteOrderWithAdminPass(orderId);
        const updated = orders.find(o => o.id === orderId);
        if (updated && updated.status === 'deleted') {
            viewOrderDetails(orderId);
        }
    }

        async function restoreDraftOrderFromModal() {
        if (!editingOrderDraft || (editingOrderDraft.status !== 'deleted' && editingOrderDraft.status !== 'cancelled' && !editingOrderDraft.isShipped)) return;
        const orderId = editingOrderDraft.orderId;
        await restoreOrderToInvoice(orderId);
        const updated = orders.find(o => o.id === orderId);
        if (updated && updated.status !== 'deleted' && updated.status !== 'cancelled' && !updated.isShipped) {
            viewOrderDetails(orderId);
        }
    }



    function removeDraftItem(idx) {
        if (!editingOrderDraft) return;
        syncDraftMetaFromInputs();
        editingOrderDraft.items.splice(idx, 1);
        renderAdminOrderEditor();
    }

    function addDraftItemFromSelect(sel) {
        if (!editingOrderDraft || !sel.value) return;
        syncDraftMetaFromInputs();
        const prod = products.find(p => String(p.sku) === String(sel.value));
        sel.value = '';
        if (!prod) return;
        const priceByn = calcClientPriceBynNoVat(prod.price, editingOrderDraft.discount, editingOrderDraft.rate);
        editingOrderDraft.items.push({
            sku: prod.sku,
            name: prod.name,
            unit: prod.unit || 'шт.',
            reqQty: 0,
            qty: 0,
            baseEur: Number(prod.price) || 0,
            priceByn: priceByn,
            weight: Number(prod.weight) || 0
        });
        renderAdminOrderEditor();
    }


    /* === Быстрый подбор товара (MS Access: ввод → ↑/↓ или Alt+↓ → Enter) === */
    var _crmComboState = window._crmComboState || (window._crmComboState = {});

    function buildProductComboHtml(comboId, placeholder, forSupply) {
        const supFlag = forSupply ? 'true' : 'false';
        return `<div class="crm-combo-wrap" data-combo-id="${comboId}">` +
            `<div class="crm-combo-input-row">` +
                `<span class="crm-combo-search-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>` +
                `<input type="text" id="${comboId}Input" class="crm-combo-input" autocomplete="off" placeholder="${escapeHtml(placeholder)}" ` +
                    `onfocus="openProductCombo('${comboId}', ${supFlag})" ` +
                    `oninput="renderProductComboList('${comboId}', this.value, ${supFlag}, true)" ` +
                    `onkeydown="handleProductComboKey(event, '${comboId}', ${supFlag})" ` +
                    `onblur="closeProductComboDelayed('${comboId}')">` +
                `<span class="crm-combo-kbd-hint">Alt+↓ / ↑↓ • Enter — добавить</span>` +
            `</div>` +
            `<div id="${comboId}List" class="crm-combo-list"></div>` +
        `</div>`;
    }

    function getFilteredComboProducts(query, forSupply) {
        const q = String(query || '').trim().toLowerCase();
        const all = Array.isArray(products) ? products : [];
        let list = all.filter(p => {
            if (!q) return true;
            return String(p.sku || '').toLowerCase().includes(q) || String(p.name || '').toLowerCase().includes(q);
        });
        if (q) {
            list.sort((a, b) => {
                const as = String(a.sku || '').toLowerCase().startsWith(q) ? 0 : 1;
                const bs = String(b.sku || '').toLowerCase().startsWith(q) ? 0 : 1;
                if (as !== bs) return as - bs;
                const an = String(a.name || '').toLowerCase().startsWith(q) ? 0 : 1;
                const bn = String(b.name || '').toLowerCase().startsWith(q) ? 0 : 1;
                return an - bn;
            });
        }
        return list.slice(0, 40).map(p => ({
            sku: p.sku,
            name: p.name,
            stock: forSupply ? (Number(p.stock) || 0) : (Number(getAvailableStock(p.sku)) || 0)
        }));
    }

    function openProductCombo(comboId, forSupply) {
        const inp = document.getElementById(comboId + 'Input');
        if (!inp) return;
        renderProductComboList(comboId, inp.value, forSupply, true);
    }

    function closeProductCombo(comboId) {
        const listEl = document.getElementById(comboId + 'List');
        if (listEl) listEl.classList.remove('is-open');
    }

    function closeProductComboDelayed(comboId) {
        setTimeout(() => closeProductCombo(comboId), 150);
    }

    function renderProductComboList(comboId, query, forSupply, resetIdx) {
        const listEl = document.getElementById(comboId + 'List');
        if (!listEl) return;
        const items = getFilteredComboProducts(query, forSupply);
        const st = _crmComboState[comboId] || { idx: 0, items: [] };
        st.items = items;
        if (resetIdx) st.idx = items.length > 0 ? 0 : -1;
        else if (st.idx >= items.length) st.idx = Math.max(0, items.length - 1);
        _crmComboState[comboId] = st;

        if (items.length === 0) {
            listEl.innerHTML = '<div class="crm-combo-empty">Товар не найден</div>';
            listEl.classList.add('is-open');
            return;
        }
        const supFlag = forSupply ? 'true' : 'false';
        listEl.innerHTML = items.map((it, idx) => {
            const act = idx === st.idx ? ' is-active' : '';
            const stCls = it.stock > 0 ? 'in-stock' : 'no-stock';
            return `<div class="crm-combo-item${act}" data-combo-idx="${idx}" ` +
                `onmouseenter="setProductComboActive('${comboId}', ${idx})" ` +
                `onmousedown="event.preventDefault(); selectProductComboItem('${comboId}', ${idx}, ${supFlag})">` +
                `<span class="crm-combo-sku">${escapeHtml(it.sku)}</span>` +
                `<span class="crm-combo-name">${escapeHtml(it.name)}</span>` +
                `<span class="crm-combo-stock ${stCls}">ост: ${it.stock}</span>` +
            `</div>`;
        }).join('');
        listEl.classList.add('is-open');
        const actEl = listEl.querySelector('.crm-combo-item.is-active');
        if (actEl) actEl.scrollIntoView({ block: 'nearest' });
    }

    function setProductComboActive(comboId, idx) {
        const st = _crmComboState[comboId];
        if (!st) return;
        st.idx = idx;
        const listEl = document.getElementById(comboId + 'List');
        if (!listEl) return;
        listEl.querySelectorAll('.crm-combo-item').forEach((el, i) => {
            el.classList.toggle('is-active', i === idx);
        });
    }

    function handleProductComboKey(e, comboId, forSupply) {
        const listEl = document.getElementById(comboId + 'List');
        const isOpen = listEl && listEl.classList.contains('is-open');
        if (e.key === 'ArrowDown' || (e.altKey && e.key === 'ArrowDown')) {
            e.preventDefault();
            if (!isOpen) {
                openProductCombo(comboId, forSupply);
                return;
            }
            const st = _crmComboState[comboId];
            if (!st || !st.items.length) return;
            const next = Math.min(st.items.length - 1, st.idx + 1);
            setProductComboActive(comboId, next);
            const actEl = listEl.querySelector('.crm-combo-item.is-active');
            if (actEl) actEl.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp' || (e.altKey && e.key === 'ArrowUp')) {
            e.preventDefault();
            if (!isOpen) {
                openProductCombo(comboId, forSupply);
                return;
            }
            const st = _crmComboState[comboId];
            if (!st || !st.items.length) return;
            const prev = Math.max(0, st.idx - 1);
            setProductComboActive(comboId, prev);
            const actEl = listEl.querySelector('.crm-combo-item.is-active');
            if (actEl) actEl.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
            if (!isOpen) return;
            e.preventDefault();
            const st = _crmComboState[comboId];
            if (!st || !st.items.length) return;
            const pickIdx = st.idx >= 0 ? st.idx : 0;
            selectProductComboItem(comboId, pickIdx, forSupply);
        } else if (e.key === 'Escape') {
            if (isOpen) {
                e.preventDefault();
                e.stopPropagation();
                closeProductCombo(comboId);
            }
        }
    }

    function flashQtyConfirmed(el) {
        if (!el) return;
        el.style.borderColor = '#10b981';
        el.style.boxShadow = '0 0 0 2px rgba(16, 185, 129, 0.2)';
        setTimeout(() => {
            if (el) { el.style.borderColor = ''; el.style.boxShadow = ''; }
        }, 550);
    }

    function handleDraftQtyEnter(e, forSupply) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const el = e.target;
        const id = el.id || '';
        const val = String(el.value || '');
        const alreadyConfirmed = window._crmQtyConfirmedDraft && window._crmQtyConfirmedDraft.id === id && window._crmQtyConfirmedDraft.val === val;
        if (alreadyConfirmed) {
            window._crmQtyConfirmedDraft = null;
            const searchInp = document.getElementById(forSupply ? 'supplyAddComboInput' : 'orderAddComboInput');
            if (searchInp) searchInp.focus();
            return;
        }
        window._crmQtyConfirmedDraft = { id, val };
        if (typeof el.onchange === 'function') {
            el.onchange();
        } else {
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }
        setTimeout(() => {
            const sameEl = id ? document.getElementById(id) : null;
            if (sameEl && !sameEl.disabled) {
                sameEl.focus();
                flashQtyConfirmed(sameEl);
            }
        }, 30);
    }

    function selectProductComboItem(comboId, idx, forSupply) {
        const st = _crmComboState[comboId];
        if (!st || !st.items || !st.items[idx]) return;
        const sku = st.items[idx].sku;
        closeProductCombo(comboId);
        if (forSupply) {
            addDraftSupplyItem({ value: sku });
            setTimeout(() => {
                const draft = editingSupplyDraft;
                let rowIdx = -1;
                if (draft && Array.isArray(draft.items)) {
                    for (let _ri = draft.items.length - 1; _ri >= 0; _ri--) {
                        if (String(draft.items[_ri].sku) === String(sku)) { rowIdx = _ri; break; }
                    }
                }
                if (rowIdx >= 0) {
                    const isRec = draft.status === 'received';
                    const qtyEl = document.getElementById((isRec ? 'draftSupQty_' : 'draftSupReqQty_') + rowIdx);
                    if (qtyEl && !qtyEl.disabled) {
                        qtyEl.focus();
                        qtyEl.select();
                        qtyEl.scrollIntoView({ block: 'nearest' });
                        return;
                    }
                }
                const inp = document.getElementById('supplyAddComboInput');
                if (inp) inp.focus();
            }, 25);
        } else {
            addDraftItemFromSelect({ value: sku });
            setTimeout(() => {
                const draft = editingOrderDraft;
                let rowIdx = -1;
                if (draft && Array.isArray(draft.items)) {
                    for (let _ri = draft.items.length - 1; _ri >= 0; _ri--) {
                        if (String(draft.items[_ri].sku) === String(sku)) { rowIdx = _ri; break; }
                    }
                }
                if (rowIdx >= 0) {
                    const qtyEl = document.getElementById((draft.isShipped ? 'draftOrderQty_' : 'draftOrderReqQty_') + rowIdx);
                    if (qtyEl && !qtyEl.disabled) {
                        qtyEl.focus();
                        qtyEl.select();
                        qtyEl.scrollIntoView({ block: 'nearest' });
                        return;
                    }
                }
                const inp = document.getElementById('orderAddComboInput');
                if (inp) inp.focus();
            }, 25);
        }
    }

    function filterDraftAddOptions(query, selectId, forSupply) {
        const sel = document.getElementById(selectId);
        if (!sel) return;
        const q = String(query || '').trim().toLowerCase();
        const list = (products || []).filter(p => !q || String(p.sku || '').toLowerCase().includes(q) || String(p.name || '').toLowerCase().includes(q)).slice(0, 300);
        const placeholder = forSupply ? '+ Добавить товар в поставку...' : '+ Добавить товар в документ...';
        sel.innerHTML = `<option value="">${placeholder} (${list.length})</option>` +
            list.map(p => {
                const st = forSupply ? (p.stock || 0) : getAvailableStock(p.sku);
                return `<option value="${escapeHtml(p.sku)}">${escapeHtml(p.sku)} — ${escapeHtml(p.name)} (ост: ${st})</option>`;
            }).join('');
    }

    function saveAdminOrderChanges(silent = false) {
        const d = editingOrderDraft;
        if (!d) return;
        syncDraftMetaFromInputs();
        const order = orders.find(o => o.id === d.orderId);
        if (!order || order.status === 'deleted') return;

        const cleanItems = d.items.filter(it => (d.isShipped ? Number(it.qty) : Number(it.reqQty)) > 0);

        if (cleanItems.length === 0) {
            showNotice('В документе должна остаться хотя бы одна позиция с количеством больше 0.', 'Пустой документ', '⚠️');
            return;
        }

        const justConvertedToWaybill = d.isShipped && !order.isShipped;
        if (justConvertedToWaybill && (!String(d.ttnNumber || '').trim() || !String(d.shippedAt || '').trim())) {
            showNotice('Чтобы провести накладную и списать товар со склада, укажите «№ ТТН / Накладной» и «Дата отгрузки» в шапке документа.', 'Укажите номер и дату накладной', '⚠️');
            return;
        }
        const wasDeducted = Boolean(order.stockDeducted);
        const origIsReserved = !wasDeducted && order.status === 'reserved' && !order.isShipped && order.expiresAt > Date.now();
        const shouldDeductNow = wasDeducted || d.isShipped;

        const lockedByThisMap = {};
        if (origIsReserved && Array.isArray(order.items)) {
            order.items.forEach(oldIt => {
                const k = String(oldIt.sku).trim();
                const taken = oldIt.stockQty !== undefined ? Number(oldIt.stockQty) : Number(oldIt.qty);
                lockedByThisMap[k] = (lockedByThisMap[k] || 0) + taken;
            });
        }

        if (wasDeducted) {
            order.items.forEach(oldIt => {
                const prod = products.find(p => String(p.sku).trim() === String(oldIt.sku).trim());
                if (prod) {
                    const oldTaken = oldIt.stockQty !== undefined ? Number(oldIt.stockQty) : Number(oldIt.qty);
                    prod.stock = (Number(prod.stock) || 0) + oldTaken;
                }
            });
        }

        let sumNoVat = 0, hasPre = false;
        order.items = cleanItems.map(it => {
            const finalQty = d.isShipped ? (Number(it.qty) || 0) : (Number(it.reqQty) || 0);
            const skuKey = String(it.sku).trim();
            const prod = products.find(p => String(p.sku).trim() === skuKey);
            const oldLocked = lockedByThisMap[skuKey] || 0;
            const avail = prod ? (wasDeducted ? (Number(prod.stock) || 0) : ((Number(getAvailableStock(it.sku)) || 0) + oldLocked)) : 0;
            const stockQty = d.isShipped ? finalQty : Math.min(finalQty, avail);
            const preorderQty = d.isShipped ? 0 : Math.max(0, finalQty - avail);
            if (preorderQty > 0) hasPre = true;

            if (shouldDeductNow && prod && !isServiceProduct(prod)) {
                prod.stock = Math.max(0, (Number(prod.stock) || 0) - stockQty);
            }
            sumNoVat += it.priceByn * finalQty;
            return {
                sku: it.sku,
                name: it.name,
                unit: it.unit,
                reqQty: it.reqQty,
                qty: finalQty,
                stockQty: stockQty,
                preorderQty: preorderQty,
                baseEur: it.baseEur,
                price: it.priceByn
            };
        });

        const _saveVr = getOrderVatRate(d);
        order.currency = getOrderCurrency(d);
        order.vatRate = _saveVr;
        order.totalWithoutVat = +sumNoVat.toFixed(2);
        order.totalWithVat = +((+sumNoVat.toFixed(2)) * (1 + _saveVr)).toFixed(2);
        order.hasPreorder = hasPre;
        if (d.invoiceNum !== undefined && String(d.invoiceNum).trim() !== '') {
            order.invoiceNum = d.invoiceNum;
        }
        if (d.date) {
            order.date = d.date;
        }
        order.docRate = d.rate;
        if (d.currency && d.currency !== 'BYN' && Number(d.pnlRateToByn) > 0) {
            order.pnlRateToByn = Number(d.pnlRateToByn);
        } else if (d.pnlRateToByn === '') {
            delete order.pnlRateToByn;
        }
        order.docDiscount = d.discount;
        order.ttnNumber = d.ttnNumber;
        order.adminNote = d.note;
        if (d.shippedAt) {
            order.shippedAt = d.shippedAt;
        }

        if (justConvertedToWaybill) {
            order.isShipped = true;
            order.stockDeducted = true;
            if (!order.shippedAt) {
                order.shippedAt = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
            }
        } else if (shouldDeductNow) {
            order.stockDeducted = true;
        }

        if (shouldDeductNow) safeStorageSet('b2b_products', products);
        const prevClient = findClientForOrder(order);
        if (!order.isShipped && d.clientName) {
            order.clientId = d.clientId;
            order.clientName = d.clientName;
        }
        const cl = findClientForOrder(order);
        if (prevClient && (!cl || String(prevClient.id) !== String(cl.id))) { syncClientBalance(prevClient); }
        safeStorageSet('b2b_orders', orders);
        if (cl) { syncClientBalance(cl); safeStorageSet('b2b_clients', clients); }

        renderOrdersTable();
        renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderClientCard === 'function') renderClientCard();
        if (window.crmUpdateStats) window.crmUpdateStats();
               if (!silent) {
            viewOrderDetails(order.id);
            showNotice(
                justConvertedToWaybill
                    ? `Расходная накладная № ${order.invoiceNum} проведена, остатки списаны со склада!`
                    : `Изменения по документу № ${order.invoiceNum} сохранены!`,
                justConvertedToWaybill ? 'Накладная проведена' : 'Документ обновлён',
                justConvertedToWaybill ? '🚚' : '✅'
            );
        }
    }

    function renderBuyerProfile() {

        const box = document.getElementById('buyerProfileContent');
        if (!box || !currentClient) return;
        const delayText = currentClient.delayDays > 0 ? `Отсрочка платежа: ${currentClient.delayDays} дн.` : 'Предоплата 100%';
        const legalAddr = currentClient.legalAddress || currentClient.requisites || '—';

        box.innerHTML =
            `<div style="display: grid; grid-template-columns: 1.15fr 1fr; gap: 24px; align-items: stretch;">` +
                `<div style="display: flex; flex-direction: column; gap: 12px;">` +
                    `<div class="crm-profile-item"><small>Наименование организации</small><strong>${escapeHtml(currentClient.name)}</strong></div>` +
                    `<div class="crm-profile-item"><small>УНП компании</small><strong>${escapeHtml(currentClient.unp || '—')}</strong></div>` +
                    `<div class="crm-profile-item"><small>Р/с:</small><strong>${escapeHtml(currentClient.bankAccount || '—')}</strong></div>` +
                    `<div class="crm-profile-item"><small>Юридический адрес</small><strong>${escapeHtml(legalAddr)}</strong></div>` +
                    `<div class="crm-profile-item"><small>Почтовый адрес</small><strong>${escapeHtml(currentClient.postalAddress || '—')}</strong></div>` +
                    `<div class="crm-profile-item"><small>Телефон</small><strong>${escapeHtml(currentClient.phone || '—')}</strong></div>` +
                `</div>` +
                `<div style="display: flex; flex-direction: column; justify-content: space-between;">` +
                    `<div style="display: flex; flex-direction: column; gap: 12px;">` +
                        `<div class="crm-profile-item"><small>Условия оплаты по договору</small><strong>${delayText}</strong></div>` +
                        `<div class="crm-profile-item"><small>Персональная скидка</small><strong style="color: var(--success);">${currentClient.discount}%</strong></div>` +
                        `<div style="display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; margin-top: 6px;">` +
                            `<button type="button" class="btn btn-success" onclick="downloadClientPriceExcel()">📊 Прайс-лист Excel</button>` +
                            `<button type="button" class="btn" onclick="printClientPricePdf()">🖨️ Прайс-лист PDF</button>` +
                        `</div>` +
                    `</div>` +
                    `<div style="display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; margin-top: 24px;">` +
                        `<button type="button" class="btn btn-outline" onclick="openChangeCodeModal()">🔑 Сменить код доступа</button>` +
                        `<button type="button" class="btn btn-outline" style="color: var(--danger);" onclick="logoutBuyer()">Выйти из кабинета</button>` +
                    `</div>` +
                `</div>` +
            `</div>`;
    }

    async function cancelOrder(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order) return;
        const paidInfo = getOrderPaidInfo(order);
        const paidWarn = paidInfo.paid > 0
            ? ` Внимание: по счёту уже внесена оплата ${paidInfo.paid.toFixed(2)} BYN — при необходимости оформите возврат или перенесите аванс.`
            : '';
        const ok = await showConfirm(`Снять резерв по счету № ${order.invoiceNum}? Товары вернутся в продажу.${paidWarn}`, 'Снятие резерва', '🔄', 'Снять резерв', true);
        if (!ok) return;
        order.status = 'cancelled';
        safeStorageSet('b2b_orders', orders);
        renderOrdersTable();
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderClientCard === 'function' && window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined) renderClientCard();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice(`Резерв по счету № ${order.invoiceNum} снят.`, 'Резерв отменен', '🔄');
    }

    init();
    renderAdminProducts();

            async function deleteOrderWithAdminPass(orderId) {
        const order = orders.find(o => o.id === orderId);
        if (!order) return;

        const wasDeducted = Boolean(order.stockDeducted);
        const warningText = wasDeducted
            ? `По заказу № ${order.invoiceNum} товары уже были списаны со склада. При аннулировании они автоматически вернутся в остаток, а статус сменится на «Аннулирован».`
            : `Заказ № ${order.invoiceNum} будет аннулирован, но останется в журнале с пометкой об удалении.`;

        const pass = await showPrompt(warningText, 'Аннулирование заказа', 'password', 'Введите пароль администратора');
        if (pass === null) return;

        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }

        const reasonInput = await showPrompt(
            'Укажите причину: 1 — Ошибка при оформлении, 2 — Сделка не состоялась (или введите свой текст):',
            'Причина аннулирования',
            'text',
            'Причина удаления',
            '1'
        );
        if (reasonInput === null) return;

        let reasonText = reasonInput.trim();
        if (reasonText === '1' || reasonText === '') reasonText = 'Ошибка при оформлении';
        else if (reasonText === '2') reasonText = 'Сделка не состоялась';

        if (wasDeducted && Array.isArray(order.items)) {
            order.items.forEach(item => {
                const prod = products.find(p => String(p.sku).trim() === String(item.sku).trim());
                if (prod) {
                    const toReturn = item.stockQty !== undefined ? Number(item.stockQty) : Number(item.qty);
                    prod.stock = (Number(prod.stock) || 0) + toReturn;
                }
            });
            safeStorageSet('b2b_products', products);
        }

        const paidBeforeDelete = typeof getOrderPaidInfo === 'function' ? getOrderPaidInfo(order).paid : 0;
        let refundNote = '';
        order.wasShipped = Boolean(order.isShipped);
        order.isShipped = false;
        order.status = 'deleted';
        order.stockDeducted = false;
        order.deleteReason = reasonText;
        order.deletedAt = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

        if (paidBeforeDelete > 0) {
            const clientObj = findClientForOrder(order);
            if (clientObj) {
                syncClientBalance(clientObj);
                safeStorageSet('b2b_clients', clients);
            }
            order.refundedToBalance = paidBeforeDelete;
            refundNote = ` Оплаченная сумма (${paidBeforeDelete.toFixed(2)} BYN) переведена в аванс (переплату) клиента.`;
        }

        safeStorageSet('b2b_orders', orders);
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (window.crmUpdateStats) window.crmUpdateStats();
        renderOrdersTable();

                showNotice(
            `Заказ № ${order.invoiceNum} аннулирован (Причина: ${reasonText}).` +
            (wasDeducted ? ' Складские остатки возвращены.' : '') +
            refundNote,
            'Заказ аннулирован',
            '🗑️'
        );
    }
async function restoreOrderToInvoice(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order || (order.status !== 'deleted' && order.status !== 'cancelled' && !order.isShipped)) return;

    const isFromCancelled = order.status === 'cancelled' && !order.isShipped;
    const isFromWaybill = order.status !== 'deleted' && order.status !== 'cancelled' && Boolean(order.isShipped);

    if (isFromCancelled) {
        const ok = await showConfirm(
            `Возобновить счёт № ${order.invoiceNum} и снова поставить товары в резерв на ${settings.reserveHours ?? 48} ч.?`,
            'Возобновление счёта',
            '♻️',
            'Вернуть в счёт'
        );
        if (!ok) return;
    } else {
        const promptMsg = isFromWaybill
            ? `Перевести расходную накладную № ${order.invoiceNum} обратно в состояние «Счёт»? Отгрузка будет отменена.`
            : `Восстановить аннулированный документ № ${order.invoiceNum} в состояние «Счёт»? Товары будут зарезервированы на складе.`;

        const pass = await showPrompt(
            promptMsg,
            isFromWaybill ? 'Возврат накладной в счёт' : 'Восстановление счёта',
            'password',
            'Введите пароль администратора'
        );
        if (pass === null) return;
        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }
    }

       if (order.refundedToBalance > 0) {
        const clientObj = findClientForOrder(order);
        const refundedAmt = Number(order.refundedToBalance) || 0;
        if (clientObj) {
            const realSaldo = Math.max(0, getClientRealSaldo(clientObj));
            const alreadyReturnedToBank = Math.max(0, +(refundedAmt - realSaldo).toFixed(2));

            if (alreadyReturnedToBank > 0.009 && Array.isArray(order.payments)) {
                let toDetach = alreadyReturnedToBank;
                if (!Array.isArray(clientObj.directPayments)) clientObj.directPayments = [];
                const keptPayments = [];
                order.payments.forEach(p => {
                    const amt = +(Number(p.amount) || 0).toFixed(2);
                    if (toDetach > 0.009 && amt > 0) {
                        const moveAmt = Math.min(amt, toDetach);
                        clientObj.directPayments.push({
                            createdAt: parseRuDateToTs(p.date, Date.now()),
                            date: p.date,
                            amount: moveAmt,
                            docNum: p.docNum || 'п/п',
                            note: `${p.note || 'Оплата'} (ранее по сч. № ${order.invoiceNum})`
                        });
                        const remAmt = +(amt - moveAmt).toFixed(2);
                        if (remAmt > 0.009) {
                            keptPayments.push({ ...p, amount: remAmt });
                        }
                        toDetach = +(toDetach - moveAmt).toFixed(2);
                    } else {
                        keptPayments.push(p);
                    }
                });
                order.payments = keptPayments;
                order.paidAmount = +(keptPayments.reduce((s, p) => s + (Number(p.amount) || 0), 0)).toFixed(2);
            }

            syncClientBalance(clientObj);
            safeStorageSet('b2b_clients', clients);
        }
        delete order.refundedToBalance;
    }


    const { isFull } = getOrderPaidInfo(order);

    if (order.stockDeducted && Array.isArray(order.items)) {
        order.items.forEach(item => {
            const prod = products.find(p => String(p.sku).trim() === String(item.sku).trim());
            if (prod) {
                const toReturn = item.stockQty !== undefined ? Number(item.stockQty) : Number(item.qty);
                prod.stock = (Number(prod.stock) || 0) + toReturn;
            }
        });
        order.stockDeducted = false;
    }

    let hasPre = false;
    (order.items || []).forEach(it => {
        const qty = Number(it.reqQty !== undefined ? it.reqQty : it.qty) || 0;
        const avail = Number(getAvailableStock(it.sku)) || 0;
        it.qty = qty;
        it.reqQty = qty;
        it.stockQty = Math.min(qty, avail);
        it.preorderQty = Math.max(0, qty - avail);
        if (it.preorderQty > 0) hasPre = true;
    });

    const hours = settings.reserveHours ?? 48;
    order.isShipped = false;
    delete order.wasShipped;
    order.hasPreorder = hasPre;
    delete order.shippedAt;
    delete order.ttnNumber;
    delete order.deleteReason;
    delete order.deletedAt;

    if (isFull) {
        order.status = 'paid';
    } else {
        order.status = 'reserved';
        order.expiresAt = Date.now() + hours * 3600 * 1000;
    }

    safeStorageSet('b2b_products', products);
    safeStorageSet('b2b_orders', orders);
    const restoredClient = findClientForOrder(order);
    if (restoredClient) { syncClientBalance(restoredClient); safeStorageSet('b2b_clients', clients); }
    renderOrdersTable();
    renderAdminProducts();
    if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
    if (typeof renderClientsTable === 'function') renderClientsTable();
    if (typeof renderClientCard === 'function') renderClientCard();
    if (window.crmUpdateStats) window.crmUpdateStats();

    showNotice(`Документ № ${order.invoiceNum} переведён в состояние «Счёт»!`, 'Переведено в счёт', '♻️');
}

async function restoreSupplyToTransit(supplyId) {
    const sup = supplies.find(x => x.id === supplyId);
    if (!sup || (sup.status !== 'deleted' && sup.status !== 'received')) return;

    const isFromReceived = sup.status === 'received';
    if (isFromReceived) {
        const lockInfo = getSupplyDeletionLockInfo(sup);
        if (lockInfo.locked) {
            showNotice(formatSupplyLockMessage(sup, lockInfo, 'вернуть в «Заказ в пути»'), 'Операция заблокирована', '🔒');
            return;
        }
    }
    const promptMsg = isFromReceived
        ? `Вернуть приходную накладную № ${sup.docNum || sup.id} в состояние «Заказ в пути»? Оприходованные остатки будут списаны со склада.`
        : `Восстановить аннулированную поставку № ${sup.docNum || sup.id} в состояние «Заказ в пути»?`;

    const pass = await showPrompt(
        promptMsg,
        isFromReceived ? 'Возврат в заказ в пути' : 'Восстановление поставки',
        'password',
        'Введите пароль администратора'
    );
    if (pass === null) return;
    if (!(await isValidAdminPass(pass))) {
        showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
        return;
    }

    // Если поставка была оприходована — снимаем её количество со склада
    if (isFromReceived && Array.isArray(sup.items)) {
        sup.items.forEach(it => {
            const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
            if (prod) {
                prod.stock = Math.max(0, (Number(prod.stock) || 0) - (Number(it.qty) || 0));
            }
        });
        safeStorageSet('b2b_products', products);
    }

    (sup.items || []).forEach(it => {
        const q = Number(it.reqQty !== undefined ? it.reqQty : it.qty) || 0;
        it.reqQty = q;
        it.qty = q;
    });

    sup.status = 'in_transit';
    delete sup.receivedAt;
    delete sup.deleteReason;

    safeStorageSet('b2b_supplies', supplies);
    renderAdminProducts();
    if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
    if (typeof renderCatalog === 'function') renderCatalog(false);
    renderSuppliersTable();
    if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
    if (typeof renderSupplierCard === 'function') renderSupplierCard();

    showNotice(`Поставка № ${sup.docNum || sup.id} переведена в состояние «Заказ в пути»!`, 'Переведено в пути', '♻️');
}

    (function initModernCRM() {

        if (document.body.classList.contains('crm-redesigned')) return;
        document.body.classList.add('crm-redesigned');
        const container = document.querySelector('.container');
        const buyerRoot = document.getElementById('buyerView');
        const catalogRoot = document.getElementById('catalogBox');
        const adminRoot = document.getElementById('adminView');
        if (!container || !buyerRoot || !adminRoot || !catalogRoot) return;

        const svgIco = (d) => `<span class="nav-ico"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
        const sidebar = document.createElement('aside');
        sidebar.className = 'crm-sidebar';
        sidebar.innerHTML = '<div class="crm-brand"><div class="crm-brand-mark">C</div><div><strong>CRM</strong><small>B2B MANAGEMENT</small></div></div>' +
            '<div class="crm-nav-label">Рабочее пространство</div>' +
            '<nav class="crm-nav">' +
            `<button type="button" data-page="buyer-home" data-buyer-only class="active">${svgIco('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>')}Главная</button>` +
            `<button type="button" data-page="buyer-catalog" data-buyer-only>${svgIco('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>')}Каталог</button>` +
            `<button type="button" data-page="buyer-orders" data-buyer-only>${svgIco('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>')}Мои заказы</button>` +
            `<button type="button" data-page="buyer-reserves" data-buyer-only>${svgIco('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>')}Резервы</button>` +
            `<button type="button" data-page="buyer-profile" data-buyer-only>${svgIco('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>')}Профиль и реквизиты</button>` +
            `<button type="button" data-page="admin-home" data-admin-only>${svgIco('<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>')}Обзор</button>` +
            `<button type="button" data-page="admin-catalog" data-admin-only>${svgIco('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>')}Каталог</button>` +
            `<button type="button" data-page="admin-clients" data-admin-only>${svgIco('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>')}Клиенты</button>` +
            `<button type="button" data-page="admin-journal" data-admin-only>${svgIco('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>')}Заказы</button>` +
            `<button type="button" data-page="admin-payments" data-admin-only>${svgIco('<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>')}Платежи</button>` +
            `<button type="button" data-page="admin-finance" data-admin-only>${svgIco('<path d="M12 1v22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>')}Финансы</button>` +
            `<button type="button" data-page="admin-suppliers" data-admin-only>${svgIco('<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/>')}Поставщики</button>` +
            `<button type="button" data-page="admin-supplies" data-admin-only>${svgIco('<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>')}Поставки</button>` +
            '<button type="button" class="crm-mobile-switch" onclick="toggleMobileMode()">⇄ Режим</button></nav>' +

            '<div class="crm-sidebar-spacer"></div>' +
            '<nav class="crm-nav" style="margin-bottom: 10px;">' +
                `<button type="button" id="crmBuyerLogoutBtn" data-buyer-only onclick="logoutBuyer()" style="display:none; color:#fca5a5;">${svgIco('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>')}Сменить клиента / Выйти</button>` +
                `<button type="button" data-page="admin-price" data-admin-only>${svgIco('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="8" y1="13" x2="16" y2="13"/>')}Прайс-лист</button>` +
                `<button type="button" data-page="admin-company" data-admin-only>${svgIco('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>')}Настройки</button>` +
            '</nav>' +
            '<div class="crm-side-switch" style="padding-bottom: 2px;"><button type="button" id="crmSwitchBuyer" class="is-active">Кабинет<br>покупателя</button><button type="button" id="crmSwitchAdmin">Кабинет<br>поставщика</button></div>' +
            '<div class="crm-user"><div class="crm-avatar">Г</div><div><strong class="crm-fs-13" id="crmSideUser">Гость</strong><small id="crmSideRole">Кабинет покупателя</small></div></div>';

        document.body.insertBefore(sidebar, container);

        // Мобильная шапка с кнопкой бургер-меню и подложка
        const mobileTopbar = document.createElement('div');
        mobileTopbar.className = 'crm-mobile-topbar';
        mobileTopbar.innerHTML =
            '<button type="button" class="crm-burger-btn" id="crmBurgerBtn" aria-label="Открыть меню">' +
                '<span></span><span></span><span></span>' +
            '</button>' +
            '<div class="crm-mobile-title" id="crmMobilePageTitle">CRM</div>' +
            '<button type="button" class="crm-mobile-role-chip" id="crmMobileRoleChip" onclick="toggleMobileMode()">Покупатель</button>';
        const mobileBackdrop = document.createElement('div');
        mobileBackdrop.className = 'crm-mobile-backdrop';
        mobileBackdrop.id = 'crmMobileBackdrop';
        document.body.insertBefore(mobileTopbar, sidebar);
        document.body.insertBefore(mobileBackdrop, sidebar);

        const closeMobileDrawer = () => document.body.classList.remove('crm-mobile-nav-open');
        const toggleMobileDrawer = () => document.body.classList.toggle('crm-mobile-nav-open');
        window.closeCrmMobileDrawer = closeMobileDrawer;
        mobileTopbar.querySelector('#crmBurgerBtn').addEventListener('click', toggleMobileDrawer);
        mobileBackdrop.addEventListener('click', closeMobileDrawer);
        sidebar.addEventListener('click', (e) => {
            if (e.target.closest('button')) closeMobileDrawer();
        });


              const dash = document.createElement('section');
        dash.id = 'crmBuyerDashboard';
        dash.innerHTML =
            '<div class="crm-dashboard-banner crm-furnova-banner"><div class="crm-banner-logo" id="crmBuyerBannerLogo"></div><div class="crm-banner-copy"><h1 id="crmWelcome">Добро пожаловать!</h1><p>Ваш личный кабинет покупателя</p></div><button type="button" class="crm-banner-chip" onclick="openBuyerTermsModal()">Персональные условия сотрудничества</button></div>' +

            '<div class="crm-home-grid">' +
                '<div class="crm-home-col">' +
                    '<div class="crm-home-stats-2x2">' +
                        '<div class="crm-stat crm-stat-clickable" data-page="buyer-orders"><div><span>Ваши заказы</span><strong id="crmOrdersStat">0</strong></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="buyer-orders"><div><span>Активные резервы</span><strong id="crmReserveStat">0</strong></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="buyer-catalog" data-scroll-cart><div><span>Позиций в корзине</span><strong id="crmCartStat">0</strong></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="buyer-profile"><div><span>Ваша скидка</span><strong id="crmDiscountStat">—</strong></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg></div></div>' +
                    '</div>' +
                    '<div class="crm-reserve-box crm-stat-clickable" id="crmActiveReserveCard" data-page="buyer-reserves">' +
                        '<div class="crm-reserve-head"><h3>⏳ Активный резерв</h3><button type="button" class="crm-link-btn" data-page="buyer-reserves">Управление →</button></div>' +
                        '<div id="crmActiveReserveBody" style="font-size:13px; color:var(--text-muted);">Нет активных резервов</div>' +
                    '</div>' +

                                        '<div class="crm-reserve-box crm-stat-clickable" id="crmBuyerDebtCard" data-page="buyer-orders" style="display:none; border-left: 4px solid #dc3545;">' +
                        '<div class="crm-reserve-head" style="margin-bottom: 6px;">' +
                            '<h3 style="margin:0; font-size:15px; color:#991b1b;">💳 К оплате за отгруженный товар</h3>' +
                            '<span class="crm-link-btn" style="color:#dc3545;">Мои заказы →</span>' +
                        '</div>' +
                        '<div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px;">' +
                            '<strong id="crmBuyerDebtSum" style="font-size:22px; color:#14203c;">0.00</strong>' +
                            '<span class="crm-muted-sm" id="crmBuyerDebtCount"></span>' +
                        '</div>' +
                    '</div>' +
                    '<div class="crm-reserve-box" id="crmBuyerAdvanceCard" style="display:none; border-left: 4px solid #07945e;">' +
                        '<div class="crm-reserve-head" style="margin-bottom: 6px;">' +
                            '<h3 style="margin:0; font-size:15px; color:#065f46;">💰 Доступная предоплата</h3>' +
                        '</div>' +
                        '<div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px;">' +
                            '<strong id="crmBuyerAdvanceSum" style="font-size:22px; color:#07945e;">0.00</strong>' +
                            '<span class="crm-muted-sm">Будет учтён в счёт будущих заказов</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +


                '<div class="crm-home-col">' +
                    '<div class="card" style="margin-bottom:0;">' +
                        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">' +
                            '<h3 style="margin:0;">🛒 Последние заказы</h3>' +
                            '<button type="button" class="crm-link-btn" data-page="buyer-orders">Все заказы →</button>' +
                        '</div>' +
                        '<div class="crm-overflow-x"><table><thead><tr><th>№ заказа</th><th>Дата</th><th>Товары</th><th>Сумма, BYN</th><th>Статус</th><th>Действия</th></tr></thead><tbody id="crmRecentOrdersBody"></tbody></table></div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="crm-promo-banner" id="crmPromoBanner">' +
                '<div class="crm-promo-left"><div class="crm-promo-icon">%</div><div><h4 id="crmPromoTitleDisplay">Специальные предложения для вас</h4><p id="crmPromoTextDisplay">Получите дополнительную скидку 5% при заказе от 500 руб.</p></div></div>' +
                '<button type="button" class="btn btn-outline" data-page="buyer-catalog">Перейти к акциям →</button>' +
            '</div>';
        catalogRoot.insertBefore(dash, catalogRoot.firstChild);
        const adminCards = [...adminRoot.children].filter(x => x.classList.contains('card'));
        const sectionNames = ['Настройки компании и брендирование', 'Загрузка и редактирование прайс-листа', 'Оптовые клиенты и уровни скидок', 'Журнал заказов и резервов'];
        adminCards.slice(0, 4).forEach((card, i) => {
            card.id = ['crmAdminCompany', 'crmAdminPrice', 'crmAdminClients', 'crmAdminJournal'][i];
            const title = card.querySelector('h3');
            if (title) title.textContent = sectionNames[i];
        });

        const pageHost = (root) => {
            let h = root.querySelector(':scope > .crm-pages');
            if (!h) { h = document.createElement('div'); h.className = 'crm-pages'; root.appendChild(h); }
            return h;
        };
        const buyerPages = pageHost(catalogRoot);
        const adminPages = pageHost(adminRoot);

        function makePage(host, id, title, subtitle) {
            const p = document.createElement('section');
            p.className = 'crm-page';
            p.dataset.page = id;
            const head = document.createElement('div');
            head.className = 'crm-page-heading';
            head.innerHTML = '<div><h1>' + title + '</h1><p>' + subtitle + '</p></div>';
            p.appendChild(head);
            host.appendChild(p);
            return p;
        }

        const bHome = makePage(buyerPages, 'buyer-home', 'Главная', 'Ваши покупки и персональные условия');
        bHome.querySelector('.crm-page-heading').style.display = 'none';

        const bCatalog = makePage(buyerPages, 'buyer-catalog', 'Каталог товаров', 'Выберите товары и добавьте их в заказ');
        const bOrders = makePage(buyerPages, 'buyer-orders', 'Мои заказы', 'История состоявшихся и отмененных заказов');
        const bReserves = makePage(buyerPages, 'buyer-reserves', 'Активные резервы', 'Товары, забронированные по вашим счетам');
        bReserves.insertAdjacentHTML('beforeend',
            '<div class="card"><h3>Действующие резервы по счетам</h3>' +
            '<div style="overflow-x: auto;"><table><thead><tr>' +
            '<th style="width:74px;">Сост.</th><th style="width:96px;">№ Счета</th><th style="width:148px;">Дата</th><th>Состав заказа</th><th style="width:152px;">Сумма с НДС, BYN</th><th style="width:265px;">Статус / Оплата</th><th style="width:240px;">Документ</th>' +
            '</tr></thead><tbody id="buyerReservesTableBody"></tbody></table></div></div>'
        );
                const bProfile = makePage(buyerPages, 'buyer-profile', 'Профиль и реквизиты', 'Данные вашей организации, персональные условия и безопасность');
        bProfile.insertAdjacentHTML('beforeend', '<div class="card"><h3>Карточка покупателя</h3><div id="buyerProfileContent"></div></div>');

        const aHome = makePage(adminPages, 'admin-home', 'Обзор', 'Краткая информация о работе поставщика');
        const aCatalog = makePage(adminPages, 'admin-catalog', 'Каталог товаров', 'Просмотр витрины, свободных остатков и базовых цен без НДС');
        aCatalog.insertAdjacentHTML('beforeend',
            '<div class="card">' +
                '<div style="display: flex; gap: 12px; margin-bottom: 16px; flex-wrap: wrap;">' +
                    '<input type="text" id="adminCatSearch" placeholder="Поиск по артикулу или названию..." oninput="renderAdminCatalogView()" style="flex: 2; min-width: 200px;">' +
                    '<select id="adminCatCategory" onchange="renderAdminCatalogView()" style="flex: 1; min-width: 160px;"><option value="">Все категории</option></select>' +
                    '<select id="adminCatStock" onchange="renderAdminCatalogView()" style="flex: 1; min-width: 150px;">' +
                        '<option value="all">Все товары</option>' +
                        '<option value="in_stock">В наличии (&gt; 0)</option>' +
                        '<option value="low">Мало (1–10)</option>' +
                        '<option value="out">Под заказ (0)</option>' +
                    '</select>' +
                    '<select id="adminCatSort" onchange="renderAdminCatalogView()" style="flex: 1; min-width: 150px;">' +
                        '<option value="default">Сортировка цены</option>' +
                        '<option value="asc">Сначала дешевле ↑</option>' +
                        '<option value="desc">Сначала дороже ↓</option>' +
                    '</select>' +
                '</div>' +
                '<div class="crm-cat-export-row" style="display:flex; justify-content:flex-end; gap:8px; flex-wrap:wrap; margin-bottom:10px;">' +
                    '<button type="button" class="btn btn-outline" onclick="recalculateAllStock()" title="Пересчитать остатки по всем артикулам: Приходы (received) − Отгрузки (накладные)">🔄 Пересчитать остатки</button>' +
                    '<button type="button" class="btn btn-success" onclick="exportAdminCatalogExcel()" title="Выгрузить остатки и цены в Excel">📊 Выгрузить остатки</button>' +
                '</div>' +
                                '<div style="overflow-x: auto;">' +
                    '<table><thead><tr>' +
                        '<th>Артикул</th>' +
                        '<th>Наименование</th>' +
                        '<th style="text-align: center;">Свободный остаток</th>' +
                        '<th style="text-align: center;">В пути</th>' +
                        '<th style="text-align: right;">Базовая цена, EUR (с НДС)</th>' +
                        '<th style="text-align: right;">Базовая цена, BYN (без НДС)</th>' +
                    '</tr></thead><tbody id="adminCatalogTableBody"></tbody></table>' +
                '</div>' +
            '</div>'
        );

        const aClients = makePage(adminPages, 'admin-clients', 'Клиенты', 'Управление организациями, скидками и условиями');
        const aClientCard = makePage(adminPages, 'admin-client-card', 'Карточка клиента', 'Счета, отгрузки, оплаты и акт сверки');
        aClientCard.querySelector('.crm-page-heading').style.display = 'none';
        aClientCard.insertAdjacentHTML('beforeend', '<div id="adminClientCardContainer"></div>');
        const aPrice = makePage(adminPages, 'admin-price', 'Прайс-лист', 'Загрузка, редактирование товаров и остатков');

                const aJournal = makePage(adminPages, 'admin-journal', 'Заказы и резервы', 'Контроль заказов, оплат и сроков резервирования');
                        const aPayments = makePage(adminPages, 'admin-payments', 'Платежи', 'Журнал поступлений, авансов и возвратов по всем клиентам');
        const aFinance = makePage(adminPages, 'admin-finance', 'Финансы', 'Расчётные счета (BYN / EUR / RUB), операционные расходы и чистая прибыль');
        aFinance.insertAdjacentHTML('beforeend', '<div id="adminFinanceRoot"></div>');
               aPayments.insertAdjacentHTML('beforeend',
            '<div class="card">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">' +
                    '<div style="display:flex; align-items:center; gap:18px; flex-wrap:wrap;">' +
                        '<h3 style="margin:0;">Журнал платежей</h3>' +
                        '<div id="paymentsSummaryBar" style="display:flex; gap:16px; flex-wrap:wrap; font-size:13px;"></div>' +
                    '</div>' +
                    '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                        '<button type="button" class="btn btn-outline" style="padding:8px 12px; font-size:13px; border-color:#c7d2fe; color:#3730a3; background:#eef2ff;" onclick="openPaymentScheduleModal()">📅 План оплат и просрочки</button>' +
                        '<button type="button" class="btn btn-outline" style="padding:8px 14px; font-size:13px;" onclick="exportPaymentsExcel()">📊 Excel</button>' +
                        '<button type="button" class="btn btn-success" style="padding:8px 14px; font-size:13px;" onclick="openAdminPaymentModal()">+ Внести платёж</button>' +
                    '</div>' +
                '</div>' +

                '<div style="border-top: 1px solid var(--border); padding-top: 14px;">' +


                '<div style="display:flex; gap:10px; margin-bottom:12px; flex-wrap:wrap;">' +
                    '<input type="text" id="paymentSearchInput" placeholder="Поиск по № счёта, п/п, клиенту или примечанию..." oninput="renderPaymentsTable()" style="flex:2; min-width:220px;">' +
                    '<select id="paymentClientFilter" onchange="renderPaymentsTable()" style="flex:1; min-width:180px;"><option value="">Все покупатели</option></select>' +
                    '<select id="paymentTypeFilter" onchange="renderPaymentsTable()" style="flex:1; min-width:170px;">' +
                        '<option value="all">Все операции</option>' +
                        '<option value="income">Приход (оплаты и авансы)</option>' +
                        '<option value="order_pay">Оплата по счёту</option>' +
                        '<option value="direct">Прямой аванс</option>' +
                        '<option value="offset">Зачёт переплаты</option>' +
                        '<option value="refund">Возвраты клиентам</option>' +
                    '</select>' +
                    '<select id="paymentSort" onchange="renderPaymentsTable()" style="flex:1; min-width:160px;">' +
                        '<option value="newest">Сначала новые ↓</option>' +
                        '<option value="oldest">Сначала старые ↑</option>' +
                        '<option value="sum_desc">Сумма: больше ↓</option>' +
                        '<option value="sum_asc">Сумма: меньше ↑</option>' +
                    '</select>' +
                '</div>' +
                               '<div class="crm-overflow-x">' +
                    '<table>' +
                        '<thead><tr>' +
                            '<th style="width:75px;">Вид</th>' +
                            '<th>Счёт / Основание</th>' +
                            '<th>Дата</th>' +
                            '<th>Покупатель</th>' +
                            '<th>Док. / п/п</th>' +
                            '<th class="crm-text-right">Сумма, BYN</th>' +
                            '<th>Примечание</th>' +
                        '</tr></thead>' +
                        '<tbody id="paymentsTableBody"></tbody>' +
                    '</table>' +
                '</div>' +
                '</div>' +
            '</div>'
        );
                const aSuppliers = makePage(adminPages, 'admin-suppliers', 'Поставщики', 'Управление поставщиками, условиями закупок и взаиморасчётами');
        aSuppliers.insertAdjacentHTML('beforeend',
            '<div class="card">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">' +
                    '<h3 style="margin:0;">Справочник поставщиков</h3>' +
                    '<button type="button" class="btn btn-success" style="padding:8px 14px; font-size:13px;" onclick="openNewSupplierModal()">+ Добавить поставщика</button>' +
                '</div>' +
                '<div style="border-top: 1px solid var(--border); padding-top: 14px;">' +
                    '<div style="display:flex; gap:10px; margin-bottom:12px; flex-wrap:wrap;">' +
                        '<input type="text" id="supplierSearchInput" placeholder="Поиск по названию, УНП или контакту..." oninput="renderSuppliersTable()" style="flex:2; min-width:200px;">' +
                        '<select id="supplierCurrencyFilter" onchange="renderSuppliersTable()" style="flex:1; min-width:160px;">' +
                            '<option value="all">Все валюты</option>' +
                            '<option value="EUR">EUR (€)</option>' +
                            '<option value="BYN">BYN (руб.)</option>' +
                            '<option value="RUB">RUB</option>' +
                        '</select>' +
                        '<select id="supplierSort" onchange="renderSuppliersTable()" style="flex:1; min-width:160px;">' +
                            '<option value="default">Без сортировки</option>' +
                            '<option value="name_asc">По названию (А–Я)</option>' +
                            '<option value="delay_desc">Отсрочка: больше ↓</option>' +
                        '</select>' +
                    '</div>' +
                    '<div class="crm-overflow-x">' +
                        '<table>' +
                            '<thead><tr>' +
                                '<th>Поставщик</th>' +
                                '<th>Валюта</th>' +
                                '<th>Отсрочка по договору</th>' +
                                '<th>Контакт / Телефон</th>' +
                                '<th>Сальдо (в валюте)</th>' +
                                '<th>Действие</th>' +
                            '</tr></thead>' +
                            '<tbody id="suppliersTableBody"></tbody>' +
                        '</table>' +
                    '</div>' +
                '</div>' +
            '</div>'
        );
        const aSupplierCard = makePage(adminPages, 'admin-supplier-card', 'Карточка поставщика', 'Приходные накладные, оплаты поставщику и акт сверки');
        aSupplierCard.querySelector('.crm-page-heading').style.display = 'none';
        aSupplierCard.insertAdjacentHTML('beforeend', '<div id="adminSupplierCardContainer"></div>');
        const aSupplies = makePage(adminPages, 'admin-supplies', 'Поставки', 'Приход товара на склад и взаиморасчёты с поставщиками');
        aSupplies.insertAdjacentHTML('beforeend',
            '<div class="card">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">' +
                    '<h3 style="margin:0;">Журнал поставок и заказов поставщикам</h3>' +
                    '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                        '<button type="button" class="btn btn-outline" style="padding:8px 14px; font-size:13px;" onclick="exportSuppliesExcel()">📊 Excel</button>' +
                        '<button type="button" class="btn btn-outline" style="padding:8px 12px; font-size:13px; border-color:#c7d2fe; color:#3730a3; background:#eef2ff;" onclick="openReorderSuggestModal()" title="Авто-подсказка рекомендуемого заказа по остаткам, резервам и товарам в пути">🛒 Заказать дефицит</button>' +
                        '<button type="button" class="btn btn-success" style="padding:8px 14px; font-size:13px;" onclick="openAdminNewSupplyModal()">+ Новая поставка</button>' +
                    '</div>' +
                '</div>' +
                '<div style="border-top: 1px solid var(--border); padding-top: 14px;">' +

                                           '<div style="display:flex; gap:10px; margin-bottom:12px; flex-wrap:wrap;">' +
                        '<input type="text" id="supplySearchInput" placeholder="Поиск по № накладной, поставщику или артикулу..." oninput="renderSuppliesTable()" style="flex:2; min-width:220px;">' +
                        '<select id="supplySupplierFilter" onchange="renderSuppliesTable()" style="flex:1; min-width:180px;"><option value="">Все поставщики</option></select>' +
                        '<select id="supplySort" onchange="renderSuppliesTable()" style="flex:1; min-width:160px;">' +
                            '<option value="newest">Сначала новые ↓</option>' +
                            '<option value="oldest">Сначала старые ↑</option>' +
                            '<option value="sum_desc">Сумма: больше ↓</option>' +
                            '<option value="sum_asc">Сумма: меньше ↑</option>' +
                        '</select>' +
                        '<div id="supplyStatusTabs" style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; width:100%; order:10; margin-top:4px;">' +
                            '<button type="button" class="btn" data-sup-st="all" onclick="setSupplyStatusFilter(\'all\')" style="height:30px !important; padding:0 12px !important; font-size:12px !important;">Все</button>' +
                            '<button type="button" class="btn btn-outline" data-sup-st="received" onclick="setSupplyStatusFilter(\'received\')" style="height:30px !important; padding:0 12px !important; font-size:12px !important;">Приход на склад</button>' +
                            '<button type="button" class="btn btn-outline" data-sup-st="in_transit" onclick="setSupplyStatusFilter(\'in_transit\')" style="height:30px !important; padding:0 12px !important; font-size:12px !important;">Заказ в пути</button>' +
                            '<button type="button" class="btn btn-outline" data-sup-st="deleted" onclick="setSupplyStatusFilter(\'deleted\')" style="height:30px !important; padding:0 12px !important; font-size:12px !important;">Аннулированные</button>' +
                        '</div>' +
                    '</div>' +

                    '<div class="crm-overflow-x">' +
                        '<table>' +
                            '<thead><tr>' +
                                '<th style="width:75px;">Сост.</th>' +
                                '<th>№ Накладной</th>' +
                                '<th>Дата</th>' +
                                '<th>Поставщик</th>' +
                                '<th>Позиции</th>' +
                                '<th>Сумма</th>' +
                                '<th>Статус / Оплата</th>' +
                                '<th class="crm-text-right">Действия</th>' +
                            '</tr></thead>' +
                            '<tbody id="suppliesTableBody"></tbody>' +
                        '</table>' +
                    '</div>' +
                '</div>' +
            '</div>'
        );

        const aCompany = makePage(adminPages, 'admin-company', 'Компания и настройки', 'Реквизиты, брендирование и параметры системы');
        aCompany.insertAdjacentHTML('beforeend',
            '<div class="card" id="crmJsonBackupCard" style="margin-bottom:14px; border:1px solid #cbd5e1; background:#f8fafd;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">' +
                    '<div>' +
                        '<h3 style="margin:0; font-size:15px;">💾 Резервное копирование базы (JSON)</h3>' +
                        '<div id="crmLastBackupHint" style="font-size:12px; color:#64748b; margin-top:4px;">Сохраняйте копию базы на компьютер или телефон — защита от очистки браузера.</div>' +
                    '</div>' +
                    '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                        '<button type="button" class="btn btn-success" style="padding:8px 14px; font-size:13px;" onclick="exportFullJsonBackup()">💾 Скачать копию (JSON)</button>' +
                        '<button type="button" class="btn btn-outline" style="padding:8px 14px; font-size:13px;" onclick="triggerJsonBackupRestore()">📥 Восстановить из файла</button>' +
                        '<input type="file" id="crmJsonBackupFileInput" accept=".json,application/json" style="display:none;" onchange="handleJsonBackupFileSelect(event)">' +
                    '</div>' +
                '</div>' +
            '</div>'
        );

        const directBuyerCards = [...catalogRoot.querySelectorAll(':scope > .card')];
        if (dash) bHome.appendChild(dash);
        if (directBuyerCards[0]) directBuyerCards[0].style.display = 'none';

        const layout = catalogRoot.querySelector('.buyer-layout');
        if (layout) bCatalog.appendChild(layout);
        if (directBuyerCards[1]) bOrders.appendChild(directBuyerCards[1]);

        [['crmAdminCompany', aCompany], ['crmAdminPrice', aPrice], ['crmAdminClients', aClients], ['crmAdminJournal', aJournal]]
            .forEach(([id, page]) => { const el = document.getElementById(id); if (el) page.appendChild(el); });
        const resetBlock = [...adminRoot.children].find(el => !el.classList.contains('crm-pages') && !el.classList.contains('card'));
        if (resetBlock) aCompany.appendChild(resetBlock);

               aHome.querySelector('.crm-page-heading').style.display = 'none';
                       aHome.insertAdjacentHTML('beforeend',
            '<div class="crm-dashboard-banner" style="flex-wrap:wrap; gap:14px;">' +
                '<div class="crm-banner-avatar">🏢</div>' +
                '<div><h1 id="crmAdminWelcome">Панель управления поставщика</h1><p>Оперативная сводка по заказам, резервам и каталогу</p></div>' +
                '<div style="margin-left:auto; z-index:1; display:flex; align-items:center; gap:8px; flex-wrap:wrap; background:rgba(255,255,255,0.16); border:1px solid rgba(255,255,255,0.32); backdrop-filter:blur(6px); border-radius:999px; padding:6px 8px 6px 14px;">' +
                    '<span style="font-size:12px; color:#e6f0ff; white-space:nowrap;">EUR НБРБ:</span>' +
                    '<input type="number" step="0.0001" id="adminEurRate" placeholder="3.5000" onchange="saveSidebarRate()" style="width:86px; min-height:30px; padding:4px 8px; border-radius:999px; border:0; background:rgba(255,255,255,0.92); color:#111b35; font-size:13px; font-weight:700; text-align:center;">' +
                    '<span style="font-size:12px; color:#e6f0ff;">+</span>' +
                    '<div style="position:relative; width:56px;">' +
                        '<input type="number" step="0.1" id="adminRateMarkup" value="3" onchange="saveSidebarRate()" style="width:100%; min-height:30px; padding:4px 16px 4px 6px; border-radius:999px; border:0; background:rgba(255,255,255,0.92); color:#111b35; font-size:13px; font-weight:700; text-align:center;">' +
                        '<span style="position:absolute; right:7px; top:50%; transform:translateY(-50%); color:#64748b; font-size:11px; font-weight:700; pointer-events:none;">%</span>' +
                    '</div>' +
                    '<span id="effectiveRatePreview" style="font-size:13px; font-weight:800; color:#fff; white-space:nowrap; padding:0 4px;"></span>' +
                    '<button type="button" onclick="fetchNbrbRate(true)" style="border:0; background:#fff; color:#2C2C2C; font-weight:700; font-size:12px; padding:6px 12px; border-radius:999px; cursor:pointer; white-space:nowrap; box-shadow:0 2px 6px rgba(0,0,0,0.12);">↻ НБРБ</button>' +
                '</div>' +
            '</div>' +
            '<div class="crm-analytics-strip">' +
                '<div class="crm-mini-metric"><small>Отгрузки (выручка с НДС)</small><strong id="crmAdminRevenueSum">0.00</strong><div class="sub" id="crmAdminRevenueSub">За текущий месяц: 0.00</div></div>' +
                '<div class="crm-mini-metric"><small>Оценка склада (в базовых ценах)</small><strong id="crmAdminStockValByn">0.00</strong><div class="sub" id="crmAdminStockValSub">0.00 € • 0 ед. на складе</div></div>' +
                '<div class="crm-mini-metric crm-stat-clickable" id="crmAdminAlertsCard" data-page="admin-journal"><small>Контроль резервов и остатков</small><strong id="crmAdminAlertsVal">Всё в норме</strong><div class="sub" id="crmAdminAlertsSub">Просроченных резервов нет</div></div>' +
            '</div>' +
            '<div class="crm-home-grid">' +
                '<div class="crm-home-col">' +
                    '<div class="crm-admin-stats-grid">' +
                        '<div class="crm-stat crm-stat-clickable" data-page="admin-journal"><div><span>Оплаченные заказы</span><strong id="crmAdminPaidStat">0</strong><small class="crm-kpi-sub" id="crmAdminPaidSub">—</small></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="admin-journal" data-filter-reserves="1"><div><span>Активные резервы</span><strong id="crmAdminReserveStat">0</strong><small class="crm-kpi-sub" id="crmAdminReserveSub">—</small></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="admin-price"><div><span>Позиций в прайсе</span><strong id="crmAdminProductsStat">0</strong><small class="crm-kpi-sub" id="crmAdminProductsSub">—</small></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="admin-clients"><div><span>Оптовых клиентов</span><strong id="crmAdminClientsStat">0</strong><small class="crm-kpi-sub" id="crmAdminClientsSub">—</small></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="admin-suppliers"><div><span>Поставщиков</span><strong id="crmAdminSuppliersStat">0</strong><small class="crm-kpi-sub" id="crmAdminSuppliersSub">—</small></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg></div></div>' +
                        '<div class="crm-stat crm-stat-clickable" data-page="admin-supplies"><div><span>Поставок (в пути / всего)</span><strong id="crmAdminSuppliesStat">0 / 0</strong><small class="crm-kpi-sub" id="crmAdminSuppliesSub">—</small></div><div class="crm-stat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h2"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg></div></div>' +
                    '</div>' +
                                        '<div class="crm-reserve-box crm-stat-clickable" data-page="admin-clients" style="border-left: 4px solid #dc3545;">' +

                        '<div class="crm-reserve-head" style="margin-bottom: 6px;">' +
                            '<h3 style="margin:0; font-size:15px; color:#991b1b;">Дебиторская задолженность</h3>' +
                            '<span class="crm-link-btn" style="color:#dc3545;">К списку →</span>' +
                        '</div>' +
                        '<div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px;">' +
                            '<strong id="crmAdminDebtSum" style="font-size:22px; color:#14203c;">0.00</strong>' +
                            '<span class="crm-muted-sm" id="crmAdminDebtCount">Нет неоплаченных отгрузок</span>' +
                        '</div>' +
                    '</div>' +
                    '<div class="crm-reserve-box crm-stat-clickable" data-page="admin-clients" style="border-left: 4px solid #07945e;">' +
                        '<div class="crm-reserve-head" style="margin-bottom: 6px;">' +
                            '<h3 style="margin:0; font-size:15px; color:#065f46;">Предоплаты клиентов</h3>' +
                            '<span class="crm-link-btn" style="color:#07945e;">К клиентам →</span>' +
                        '</div>' +
                        '<div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px;">' +
                            '<strong id="crmAdminAdvanceSum" style="font-size:22px; color:#07945e;">0.00</strong>' +
                            '<span class="crm-muted-sm" id="crmAdminAdvanceCount">Нет переплат</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="crm-home-col" style="display:flex; flex-direction:column; gap:16px;">' +
                    '<div class="card" style="margin-bottom:0; flex:0 0 auto;">' +
                        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">' +
                            '<h3 style="margin:0;">Последние заказы клиентов</h3>' +
                            '<button type="button" class="crm-link-btn" data-page="admin-journal">Весь журнал →</button>' +
                        '</div>' +
                        '<div class="crm-overflow-x"><table><thead><tr><th>№ счета</th><th>Клиент</th><th>Позиций</th><th>Сумма, BYN</th><th>Статус</th></tr></thead><tbody id="crmAdminRecentOrdersBody"></tbody></table></div>' +
                    '</div>' +
                    '<div class="card" id="crmAdminReportsCard" style="margin-bottom:0; flex:1 1 auto;">' +
                        '<div style="margin-bottom:12px;">' +
                            '<h3 style="margin:0;">📈 Финансы, контроль и отчёты</h3>' +
                            '<div id="crmAdminReportsMarginSummary" style="font-size:12px; color:var(--text-muted); margin-top:4px; line-height:1.45;">Расчёт маржи появится после внесения цен закупки в поставках</div>' +
                            '<div id="crmAdminAccountsStrip" data-page="admin-finance" style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; cursor:pointer;" title="Открыть раздел «Финансы»"></div>' +
                        '</div>' +
                        '<div class="crm-report-tiles">' +
                            '<button type="button" class="crm-report-tile tile-green" onclick="exportAllSuppliesCostsExcel()"><span class="crm-rt-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg></span><span>Себестоимость<br>поставок</span></button>' +
                            '<button type="button" class="crm-report-tile" style="border-color:#c7d2fe; background:#eef2ff; color:#3730a3;" onclick="openSalesAnalyticsModal()"><span class="crm-rt-icon" style="background:#e0e7ff; color:#4338ca;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></span><span>Аналитика и<br>неликвид</span></button>' +
                            '<button type="button" class="crm-report-tile tile-blue" onclick="openPaymentScheduleModal()"><span class="crm-rt-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span><span>План оплат<br>и просрочки</span></button>' +
                            '<button type="button" class="crm-report-tile" style="border-color:#fde68a; background:#fffbeb; color:#92400e;" onclick="openReorderSuggestModal()"><span class="crm-rt-icon" style="background:#fef3c7; color:#b45309;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></span><span>Заказать<br>дефицит</span></button>' +
                            '<button type="button" class="crm-report-tile" onclick="openAddExpenseModal()"><span class="crm-rt-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>Приход /<br>Расход</span></button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>'
        )



        const login = document.getElementById('loginBox');
        const modeBuyer = document.getElementById('crmSwitchBuyer');
        const modeAdmin = document.getElementById('crmSwitchAdmin');
        function updateStats() {
            const isAdmin = adminRoot && !adminRoot.classList.contains('hidden');
            const clientName = currentClient ? currentClient.name : 'Покупатель';
            const supplierName = settings?.companyName || 'Поставщик';
            const welcome = document.getElementById('crmWelcome');
            if (welcome) welcome.textContent = 'Здравствуйте, ' + clientName + '!';
            const bannerLogo = document.getElementById('crmBuyerBannerLogo');
            if (bannerLogo) {
                const bannerLogoSrc = (settings && settings.logoSquare) ? settings.logoSquare : (settings && settings.logo ? settings.logo : '');
                if (bannerLogoSrc) {
                    bannerLogo.innerHTML = `<img src="${escapeHtml(bannerLogoSrc)}" alt="${escapeHtml(supplierName)}">`;
                } else {
                    const fallbackLabel = escapeHtml((settings && settings.companyName && !/ТехноОпт/i.test(settings.companyName)) ? settings.companyName : 'FURNOVA');
                    bannerLogo.innerHTML = `<span class="crm-banner-logo-text">${fallbackLabel}</span>`;
                }
            }

            const buyerLogoutBtn = document.getElementById('crmBuyerLogoutBtn');
            if (buyerLogoutBtn) buyerLogoutBtn.style.display = (!isAdmin && currentClient) ? 'flex' : 'none';
            const sideUser = document.getElementById('crmSideUser');
            const sideAvatar = document.querySelector('.crm-user .crm-avatar');
            const activeName = isAdmin ? supplierName : (currentClient ? clientName : 'Гость');
            if (sideUser) sideUser.textContent = activeName;
            if (sideAvatar) sideAvatar.textContent = activeName.charAt(0).toUpperCase();

            const ds = document.getElementById('crmDiscountStat');
            if (ds) ds.textContent = currentClient ? `Ваша скидка: ${currentClient.discount}%` : '—';

            const now = Date.now();
            const myOrders = currentClient ? orders.filter(o => isOrderForClient(o, currentClient)) : [];
            const myActiveReserves = myOrders.filter(o => o.status === 'reserved' && !o.isShipped && o.expiresAt > now && !isPurePreorderOrder(o));
            const myHistoryOrders = myOrders.filter(o => o.status !== 'deleted' && !(o.status === 'reserved' && !o.isShipped && o.expiresAt > now && !isPurePreorderOrder(o)));

            const os = document.getElementById('crmOrdersStat');
            if (os) os.textContent = String(myHistoryOrders.length);
            const rs = document.getElementById('crmReserveStat');
            if (rs) rs.textContent = String(myActiveReserves.length);
            const cs = document.getElementById('crmCartStat');
            if (cs) cs.textContent = document.getElementById('cartItemsCount')?.textContent || '0';

            const freshClient = currentClient ? (clients.find(c => String(c.id) === String(currentClient.id)) || currentClient) : null;
            const mySaldo = freshClient ? getClientRealSaldo(freshClient) : 0;
            const myUnpaidShipped = myOrders.filter(o => Boolean(o.isShipped) && !getOrderPaidInfo(o).isFull && o.status !== 'deleted');
            const buyerDebtCard = document.getElementById('crmBuyerDebtCard');
            const buyerDebtSumEl = document.getElementById('crmBuyerDebtSum');
            const buyerDebtCountEl = document.getElementById('crmBuyerDebtCount');
            if (buyerDebtCard) {
                if (mySaldo < -0.009) {
                    buyerDebtCard.style.display = 'block';
                    if (buyerDebtSumEl) buyerDebtSumEl.innerHTML = `${Math.abs(mySaldo).toFixed(2)}${BYN_ICON}`;
                    if (buyerDebtCountEl) buyerDebtCountEl.textContent = myUnpaidShipped.length > 0 ? `Неоплаченных накладных: ${myUnpaidShipped.length} шт.` : 'Задолженность по взаиморасчётам';
                } else {
                    buyerDebtCard.style.display = 'none';
                }
            }
            const buyerAdvanceCard = document.getElementById('crmBuyerAdvanceCard');
            const buyerAdvanceSumEl = document.getElementById('crmBuyerAdvanceSum');
            if (buyerAdvanceCard) {
                if (mySaldo > 0.009) {
                    buyerAdvanceCard.style.display = 'block';
                    if (buyerAdvanceSumEl) buyerAdvanceSumEl.innerHTML = `${mySaldo.toFixed(2)}${BYN_ICON}`;
                } else {
                    buyerAdvanceCard.style.display = 'none';
                }
            }


            const resBody = document.getElementById('crmActiveReserveBody');
            if (resBody) {
                if (myActiveReserves.length === 0) {
                    resBody.innerHTML = 'У вас нет активных резервов';
                } else {
                    const nearest = myActiveReserves.slice().sort((a, b) => a.expiresAt - b.expiresAt)[0];
                    const totalHours = (settings.reserveHours || 48) + (nearest.extended ? 24 : 0);
                    const hoursLeft = Math.max(1, Math.round((nearest.expiresAt - now) / 3600000));
                    const pct = Math.min(100, Math.max(8, Math.round((hoursLeft / totalHours) * 100)));
                    const extendHomeBtn = nearest.extended
                        ? '<button type="button" class="btn btn-outline" disabled style="opacity:0.65;">✓ Резерв продлен (+1 дн.)</button>'
                        : '<button type="button" class="btn" onclick="extendBuyerReserve(' + nearest.id + ')">↻ Продлить резерв (+1 дн.)</button>';

                    resBody.innerHTML =
                        '<div style="font-size:12px; color:#5b6b88; margin-bottom:8px;">Ближайший резерв: <strong>Счет № ' + nearest.invoiceNum + '</strong> на сумму <strong>' + nearest.totalWithVat.toFixed(2) + BYN_ICON + '</strong></div>' +
                        '<div class="crm-progress-row"><div class="crm-progress-track"><div class="crm-progress-fill" style="width:' + pct + '%"></div></div><span class="crm-reserve-time">◷ Осталось: ' + hoursLeft + ' ч.</span></div>' +
                        '<div class="crm-reserve-actions">' + extendHomeBtn + '<button type="button" class="btn btn-outline" onclick="cancelBuyerReserve(' + nearest.id + ')">Отменить</button></div>';
                }
            }

                        const recentBody = document.getElementById('crmRecentOrdersBody');
            if (recentBody) {
                const recent = myOrders.filter(o => o.status !== 'deleted').slice(0, 4);
                if (recent.length === 0) {
                    recentBody.innerHTML = '<tr><td class="crm-table-empty" colspan="6">Заказов пока нет</td></tr>';
                } else {
                    recentBody.innerHTML = recent.map(o => {
                        let st = '';
                        if (o.status === 'paid') st = '<span class="badge badge-green">Оплачен</span>';
                        else if (o.status === 'cancelled') st = o.autoExpired ? '<span class="badge crm-badge-gray">Автоснятие</span>' : '<span class="badge crm-badge-gray">Отменен</span>';
                        else if (isPurePreorderOrder(o)) st = '<span class="badge crm-badge-indigo">Под заказ</span>';
                        else if (o.expiresAt <= now) st = '<span class="badge crm-badge-red">Истек</span>';
                        else st = '<span class="badge badge-yellow">Резерв (ост. ' + Math.max(1, Math.round((o.expiresAt - now) / 3600000)) + ' ч.)</span>';

                        return '<tr><td><strong>№ ' + o.invoiceNum + '</strong></td><td class="crm-fs-12">' + o.date + '</td>' +
                            '<td class="crm-fs-12">' + o.items.length + ' поз.</td><td class="price-cell"><strong>' + o.totalWithVat.toFixed(2) + BYN_ICON + '</strong></td>' +
                            '<td>' + st + '</td><td><button type="button" class="btn btn-outline crm-btn-sm" onclick="viewOrderDetails(' + o.id + ')">Подробнее</button></td></tr>';
                    }).join('');
                }
            }

            const adminWelcome = document.getElementById('crmAdminWelcome');
            if (adminWelcome) adminWelcome.textContent = supplierName;
            const adminRateChip = document.getElementById('crmAdminRateChip');
            if (adminRateChip) {
                const effRate = ((Number(settings.eurRate) || 3.5) * (1 + (Number(settings.rateMarkup) || 0) / 100)).toFixed(4);
                adminRateChip.textContent = `Курс расчета: ${effRate} BYN/EUR`;
            }

                        const paidOrders = orders.filter(o => o.status === 'paid');
            const activeAllReserves = orders.filter(o => !o.isShipped && o.status !== 'deleted' && o.status !== 'cancelled' &&
                ((o.status === 'reserved' && (o.expiresAt > now || isPurePreorderOrder(o))) || o.status === 'paid'));


            const apStat = document.getElementById('crmAdminPaidStat');
            if (apStat) apStat.textContent = String(paidOrders.length);
            const arStat = document.getElementById('crmAdminReserveStat');
            if (arStat) arStat.textContent = String(activeAllReserves.length);
                                             const aprStat = document.getElementById('crmAdminProductsStat');
            if (aprStat) aprStat.textContent = String(products.length);
            const acStat = document.getElementById('crmAdminClientsStat');
            if (acStat) acStat.textContent = String(clients.length);
            const asupStat = document.getElementById('crmAdminSuppliersStat');
            if (asupStat) asupStat.textContent = String((suppliers || []).length);
            const asuppliesStat = document.getElementById('crmAdminSuppliesStat');
            if (asuppliesStat) {
                const activeSup = (supplies || []).filter(s => s.status !== 'deleted');
                const inTransitSup = activeSup.filter(s => s.status === 'in_transit').length;
                asuppliesStat.textContent = `${inTransitSup} / ${activeSup.length}`;
            }

                       const clientsWithDebt = (clients || []).filter(c => getClientRealSaldo(c) < -0.009);
            const debtTotal = clientsWithDebt.reduce((sum, c) => sum + Math.abs(getClientRealSaldo(c)), 0);
            const debtSumEl = document.getElementById('crmAdminDebtSum');
            const debtCountEl = document.getElementById('crmAdminDebtCount');
            if (debtSumEl) debtSumEl.innerHTML = `${debtTotal.toFixed(2)}${BYN_ICON}`;
            if (debtCountEl) {
                debtCountEl.textContent = clientsWithDebt.length > 0
                    ? `Клиентов с долгом: ${clientsWithDebt.length}`
                    : 'Задолженностей нет';
            }

            const clientsWithAdvance = (clients || []).filter(c => getClientRealSaldo(c) > 0.009);
            const totalAdvanceSum = clientsWithAdvance.reduce((sum, c) => sum + getClientRealSaldo(c), 0);


            const adminAdvSumEl = document.getElementById('crmAdminAdvanceSum');
            const adminAdvCountEl = document.getElementById('crmAdminAdvanceCount');
            if (adminAdvSumEl) adminAdvSumEl.innerHTML = `${totalAdvanceSum.toFixed(2)}${BYN_ICON}`;
            if (adminAdvCountEl) {
                adminAdvCountEl.textContent = clientsWithAdvance.length > 0
                    ? `Клиентов с переплатой: ${clientsWithAdvance.length}`
                    : 'Нет активных переплат';
            }

            const shippedOrders = orders.filter(o => o.isShipped && o.status !== 'deleted');
            const totalRev = shippedOrders.reduce((s, o) => s + (Number(o.totalWithVat) || 0), 0);
            const curMonthPrefix = new Date().toLocaleDateString('ru-RU', { month: '2-digit', year: 'numeric' });
            const monthRev = shippedOrders
                .filter(o => String(o.shippedAt || o.date || '').includes(curMonthPrefix))
                .reduce((s, o) => s + (Number(o.totalWithVat) || 0), 0);
            const revEl = document.getElementById('crmAdminRevenueSum');
            const revSubEl = document.getElementById('crmAdminRevenueSub');
            if (revEl) revEl.innerHTML = `${totalRev.toFixed(2)}${BYN_ICON}`;
            if (revSubEl) revSubEl.textContent = `За текущий месяц (${curMonthPrefix}): ${monthRev.toFixed(2)} BYN`;

            let stockUnits = 0, stockEurNoVat = 0, stockByn = 0, lowStockCount = 0;
            (products || []).forEach(p => {
                const st = Math.max(0, Number(p.stock) || 0);
                stockUnits += st;
                stockEurNoVat += st * ((Number(p.price) || 0) / 1.2);
                stockByn += st * getBasePriceBynNoVat(p.price);
                const avail = Number(getAvailableStock(p.sku)) || 0;
                if (avail > 0 && avail <= 10) lowStockCount++;
            });
            const svEl = document.getElementById('crmAdminStockValByn');
            const svSubEl = document.getElementById('crmAdminStockValSub');
            if (svEl) svEl.innerHTML = `${stockByn.toFixed(2)}${BYN_ICON}`;
            if (svSubEl) svSubEl.textContent = `${stockEurNoVat.toFixed(2)} € • ${stockUnits} ед. (без НДС)`;

            const expiredResCount = orders.filter(o => {
                if (o.status !== 'reserved' || o.isShipped) return false;
                if (isPurePreorderOrder(o)) return false;
                const expT = Number(o.expiresAt);
                return !isNaN(expT) && expT > 0 && expT <= now;
            }).length;
            const alVal = document.getElementById('crmAdminAlertsVal');
            const alSub = document.getElementById('crmAdminAlertsSub');
            const alCard = document.getElementById('crmAdminAlertsCard');
            if (alVal && alSub) {
                if (alCard) {
                    alCard.removeAttribute('data-filter-expired');
                    alCard.removeAttribute('data-filter-low-stock');
                }
                if (expiredResCount > 0) {
                    alVal.innerHTML = `<span class="crm-danger">Истекло резервов: ${expiredResCount}</span>`;
                    alSub.textContent = `Нажмите, чтобы освободить • Мало остатка: ${lowStockCount} поз.`;
                    if (alCard) { alCard.dataset.page = 'admin-journal'; alCard.setAttribute('data-filter-expired', '1'); }
                } else if (lowStockCount > 0) {
                    alVal.innerHTML = `<span style="color:#d58b09;">Малый остаток: ${lowStockCount} поз.</span>`;
                    alSub.textContent = 'Просроченных резервов нет • Нажмите, чтобы открыть позиции';
                    if (alCard) { alCard.dataset.page = 'admin-catalog'; alCard.setAttribute('data-filter-low-stock', '1'); }
                } else {
                    alVal.innerHTML = `<span class="crm-success">Всё в норме</span>`;
                    alSub.textContent = 'Просроченных резервов нет';
                    if (alCard) { alCard.dataset.page = 'admin-catalog'; }
                }
            }


                        // Живые мини-подписи для 6 KPI-карточек главной
                        const setSub = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
                        const nowTs = Date.now();
                        const paidSumAll = (orders || []).filter(o => o && o.status === 'paid').reduce((s, o) => s + (Number(o.totalWithVat) || 0), 0);
                        setSub('crmAdminPaidSub', paidSumAll > 0 ? `на ${paidSumAll.toFixed(2)} BYN` : 'Нет оплаченных');
                        const resSumAll = (orders || []).filter(o => o && o.status === 'reserved' && !o.isShipped && o.expiresAt > nowTs).reduce((s, o) => s + (Number(o.totalWithVat) || 0), 0);
                        setSub('crmAdminReserveSub', resSumAll > 0 ? `на ${resSumAll.toFixed(2)} BYN` : 'Резервов нет');
                        const lowCntKpi = (products || []).filter(p => {
                            const av = typeof getAvailableStock === 'function' ? (Number(getAvailableStock(p.sku)) || 0) : (Number(p.stock) || 0);
                            return av > 0 && av <= 10;
                        }).length;
                        setSub('crmAdminProductsSub', lowCntKpi > 0 ? `Мало: ${lowCntKpi} поз.` : 'Остатки в норме');
                        const debtClientsCnt = (clients || []).filter(c => getClientRealSaldo(c) < -0.009).length;
                        setSub('crmAdminClientsSub', debtClientsCnt > 0 ? `С долгом: ${debtClientsCnt}` : 'Без долгов');
                        const debtSupCnt = (suppliers || []).filter(s => getSupplierRealSaldo(s) < -0.009).length;
                        setSub('crmAdminSuppliersSub', debtSupCnt > 0 ? `Наш долг: ${debtSupCnt}` : 'Без долгов');
                        const recSupCnt = (supplies || []).filter(s => s && s.status === 'received').length;
                        setSub('crmAdminSuppliesSub', `На складе: ${recSupCnt}`);

                        const repSumEl = document.getElementById('crmAdminReportsMarginSummary');
                        if (repSumEl && typeof getOrderMarginInfo === 'function') {
                            let totRev = 0, totCost = 0, totOrders = 0;
                            (orders || []).filter(o => o && o.isShipped && o.status !== 'deleted' && o.status !== 'cancelled').forEach(o => {
                                const sumNoVat = +(Number(o.totalWithoutVat) || (Number(o.totalWithVat || 0) / (1 + getOrderVatRate(o)))).toFixed(2);
                                const m = getOrderMarginInfo(o, sumNoVat);
                                if (m.matchedCount > 0) {
                                    totRev += m.netRev;
                                    totCost += m.costBynTotal;
                                    totOrders++;
                                }
                            });
                            if (totOrders > 0) {
                                const totProf = +(totRev - totCost).toFixed(2);
                                const totPct = totRev > 0 ? ((totProf / totRev) * 100) : 0;
                                const pColor = totProf >= 0 ? '#065f46' : 'var(--danger)';
                                repSumEl.innerHTML =
                                    `Отгрузки с известной себест. (${totOrders} док.): ` +
                                    `Выручка без НДС <strong>${totRev.toFixed(2)} BYN</strong> • ` +
                                    `Себестоимость <strong>${totCost.toFixed(2)} BYN</strong> • ` +
                                    `Маржа <strong style="color:${pColor};">${totProf >= 0 ? '+' : ''}${totProf.toFixed(2)} BYN (${totPct.toFixed(1)}%)</strong>`;
                            } else {
                                repSumEl.textContent = 'Отгруженных заказов с рассчитанной себестоимостью пока нет';
                            }
                        }
                        const accStripEl = document.getElementById('crmAdminAccountsStrip');
                        if (accStripEl && typeof computeFinanceAccountBalances === 'function') {
                            const bals = computeFinanceAccountBalances();
                            accStripEl.innerHTML = bals.map(b => {
                                const neg = b.current < 0;
                                const bg = neg ? '#fef2f2' : '#f8fafd';
                                const bd = neg ? '#fecaca' : '#e2e8f0';
                                const col = neg ? '#991b1b' : '#0f172a';
                                return `<span style="display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:999px; background:${bg}; border:1px solid ${bd}; font-size:12px; color:#475569;">` +
                                    `<span>${escapeHtml(b.currency)}:</span> <strong style="color:${col};">${b.current.toFixed(2)}</strong>` +
                                `</span>`;
                            }).join('');
                        }
                        const adminRecentBody = document.getElementById('crmAdminRecentOrdersBody');
            if (adminRecentBody) {
                const recentAll = orders.filter(o => o.status !== 'deleted').slice(0, 5);
                if (recentAll.length === 0) {
                    adminRecentBody.innerHTML = '<tr><td class="crm-table-empty" colspan="5">Заказов пока нет</td></tr>';
                } else {
                    adminRecentBody.innerHTML = recentAll.map(o => {
                        let st = '';
                        if (o.status === 'paid') st = '<span class="badge badge-green">Оплачен</span>';
                        else if (o.status === 'cancelled') st = o.autoExpired ? '<span class="badge crm-badge-gray">Автоснятие</span>' : '<span class="badge crm-badge-gray">Отменен</span>';
                        else if (isPurePreorderOrder(o)) st = '<span class="badge crm-badge-indigo">Под заказ</span>';
                        else if (o.expiresAt <= now) st = '<span class="badge crm-badge-red">Истек</span>';
                        else st = '<span class="badge badge-yellow">Резерв (' + Math.max(1, Math.round((o.expiresAt - now) / 3600000)) + ' ч.)</span>';

                        return '<tr>' +
                            '<td><a class="crm-doc-link" href="javascript:void(0)" onclick="viewOrderDetails(' + o.id + ')">№ ' + o.invoiceNum + '</a></td>' +
                            '<td class="crm-fs-12">' + o.clientName + '</td>' +
                            '<td class="crm-fs-12">' + o.items.length + ' поз.</td>' +
                            '<td class="price-cell"><strong>' + o.totalWithVat.toFixed(2) + BYN_ICON + '</strong></td>' +
                            '<td>' + st + '</td>' +
                        '</tr>';
                    }).join('');
                }
            }



            const promoBanner = document.getElementById('crmPromoBanner');
            if (promoBanner) {
                const pTitle = (settings.promoTitle ?? 'Специальные предложения для вас').trim();
                const pText = (settings.promoText ?? 'Получите дополнительную скидку 5% при заказе от 500 руб.').trim();
                const leftBox = promoBanner.querySelector('.crm-promo-left');
                const titleEl = document.getElementById('crmPromoTitleDisplay');
                const textEl = document.getElementById('crmPromoTextDisplay');

                if (!pTitle && !pText && !settings.promoImage) {
                    promoBanner.style.display = 'none';
                } else {
                    promoBanner.style.display = 'flex';
                    promoBanner.style.minHeight = '96px';
                    if (!pTitle && !pText) {
                        if (leftBox) leftBox.style.display = 'none';
                        promoBanner.style.justifyContent = 'flex-end';
                    } else {
                        if (leftBox) leftBox.style.display = 'flex';
                        promoBanner.style.justifyContent = 'space-between';
                        if (titleEl) titleEl.textContent = pTitle;
                        if (textEl) textEl.textContent = pText;
                    }
                    if (settings.promoImage) {
                        const overlay = (pTitle || pText) ? 'linear-gradient(90deg, rgba(15, 23, 42, 0.72) 0%, rgba(15, 23, 42, 0.15) 45%, rgba(15, 23, 42, 0) 100%), ' : '';
                        promoBanner.style.background = overlay + 'url("' + settings.promoImage + '") center / cover no-repeat';
                        promoBanner.style.borderColor = 'transparent';
                        if (titleEl) titleEl.style.color = '#ffffff';
                        if (textEl) textEl.style.color = '#e2e8f0';
                                      } else {
                        promoBanner.style.background = '';
                        promoBanner.style.borderColor = '';
                        if (titleEl) titleEl.style.color = '';
                        if (textEl) textEl.style.color = '';
                    }
                }
            }
            if (window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined && typeof renderClientCard === 'function') {
                renderClientCard();
            }
        }

                    function navigate(page) {
            const isAdmin = page.startsWith('admin-');
            document.body.classList.toggle('furnova-buyer', !isAdmin);
            const targetDomPage = page === 'admin-reserves' ? 'admin-journal' : page;
            const host = isAdmin ? adminPages : buyerPages;
                        host.querySelectorAll('.crm-page').forEach(p => {
                const active = p.dataset.page === targetDomPage;
                p.classList.toggle('is-current', active);
                p.style.display = active ? 'block' : 'none';
            });

            sidebar.querySelectorAll('.crm-nav button[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === page));
            const mobTitle = document.getElementById('crmMobilePageTitle');
            const activeBtn = sidebar.querySelector(`.crm-nav button[data-page="${page}"]`);
            if (mobTitle && activeBtn) mobTitle.textContent = (activeBtn.textContent || '').trim() || 'CRM';
            const mobRole = document.getElementById('crmMobileRoleChip');
            if (mobRole) mobRole.textContent = isAdmin ? 'Поставщик' : 'Покупатель';
            if (typeof window.closeCrmMobileDrawer === 'function') window.closeCrmMobileDrawer();
            if (typeof initMobileCollapsibleFilters === 'function') setTimeout(initMobileCollapsibleFilters, 120);

            if (page === 'buyer-home') updateStats();
            if (page === 'buyer-catalog') { populateCategories(); renderCatalog(false); }
            if (page === 'buyer-orders') renderBuyerOrders();
            if (page === 'buyer-reserves') renderBuyerReserves();
            if (page === 'buyer-profile') renderBuyerProfile();
            if (page === 'admin-catalog') renderAdminCatalogView();
            if (page === 'admin-clients') { window.activeClientCardIdx = null; renderClientsTable(); }
            if (page === 'admin-client-card' && typeof renderClientCard === 'function') renderClientCard();
            if (page === 'admin-payments' && typeof renderPaymentsTable === 'function') renderPaymentsTable();
            if (page === 'admin-finance' && typeof renderAdminFinancePage === 'function') renderAdminFinancePage();
                        if (page === 'admin-suppliers') { window.activeSupplierCardIdx = null; if (typeof renderSuppliersTable === 'function') renderSuppliersTable(); }
            if (page === 'admin-supplier-card' && typeof renderSupplierCard === 'function') renderSupplierCard();
                        if (page === 'admin-supplies' && typeof setSupplyStatusFilter === 'function') setSupplyStatusFilter('all');


                if (page === 'admin-journal' || page === 'admin-reserves') {
                const isReservesTab = (page === 'admin-reserves');
                setJournalStatusFilter(isReservesTab ? 'reserved' : 'all');
                const pageH1 = aJournal.querySelector('.crm-page-heading h1');
                const cardH3 = aJournal.querySelector('.card h3');
                if (pageH1) pageH1.textContent = isReservesTab ? 'Активные резервы' : 'Заказы';
                if (cardH3) cardH3.textContent = isReservesTab ? 'Действующие резервы клиентов' : 'Журнал заказов';
                renderOrdersTable();
            }
        }


        function setMode(mode, targetPage = null) {
            const isBuyer = mode !== 'admin';
            document.body.classList.toggle('furnova-buyer', isBuyer);
            const sideBrandSub = document.querySelector('.crm-brand small');
            if (sideBrandSub) sideBrandSub.textContent = settings.companyName || 'FURNOVA';
            sidebar.querySelectorAll('[data-buyer-only]').forEach(x => {
                if (x.id === 'crmBuyerLogoutBtn') x.style.display = (isBuyer && currentClient) ? 'flex' : 'none';
                else x.style.display = isBuyer ? 'flex' : 'none';
            });
            sidebar.querySelectorAll('[data-admin-only]').forEach(x => x.style.display = isBuyer ? 'none' : (x.classList.contains('crm-side-rate') ? 'block' : 'flex'));
            const sideRole = document.getElementById('crmSideRole');
            if (sideRole) sideRole.textContent = isBuyer ? 'Кабинет покупателя' : 'Кабинет поставщика';
            if (modeBuyer) modeBuyer.classList.toggle('is-active', isBuyer);
            if (modeAdmin) modeAdmin.classList.toggle('is-active', !isBuyer);
            updateStats();
            navigate(targetPage || (isBuyer ? 'buyer-home' : 'admin-home'));
        }

        window.crmSetMode = setMode;
        window.crmNavigate = navigate;
        window.crmUpdateStats = updateStats;
        window.toggleMobileMode = async function() {
            const isAdmin = adminRoot && !adminRoot.classList.contains('hidden');
            await window.switchMode(isAdmin ? 'buyer' : 'admin');
        };

           if (modeBuyer) modeBuyer.addEventListener('click', () => window.switchMode('buyer'));
        if (modeAdmin) modeAdmin.addEventListener('click', () => window.switchMode('admin'));

        sidebar.addEventListener('click', async e => {
            const b = e.target.closest('button[data-page]');
            if (!b) return;
            const page = b.dataset.page;
            if (page.startsWith('admin-')) await window.switchMode('admin', page);
            else await window.switchMode('buyer', page);
        });

                        document.addEventListener('click', async e => {
            const b = e.target.closest('[data-page]');
            if (!b || b.closest('.crm-nav') || b.classList.contains('crm-page')) return;
            const page = b.dataset.page;

            if (!page) return;
                        if (page.startsWith('admin-')) {
                await window.switchMode('admin', page);
                if (b.hasAttribute('data-filter-reserves')) {
                    setJournalStatusFilter('reserved');
                } else if (b.hasAttribute('data-filter-expired')) {
                    setJournalStatusFilter('expired');
                } else if (b.hasAttribute('data-filter-low-stock')) {
                    const stSel = document.getElementById('adminCatStock');
                    if (stSel) { stSel.value = 'low'; renderAdminCatalogView(); }
                }
            } else {

                await window.switchMode('buyer', page);

                if (b.hasAttribute('data-scroll-cart')) {
                    setTimeout(() => document.querySelector('#buyerView .cart-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
                }
            }
        });

        ['searchInput', 'categoryFilter', 'stockFilter', 'priceSort'].forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener(id === 'searchInput' ? 'input' : 'change', () => renderCatalog(true));
        });

        const obs = new MutationObserver(updateStats);
        ['buyerOrdersTableBody', 'cartItemsCount', 'clientNameDisplay', 'clientDiscountDisplay'].forEach(id => {
            const el = document.getElementById(id);
            if (el) obs.observe(el, { childList: true, subtree: true, characterData: true });
        });

        if (isAdminAuth && sessionStorage.getItem('b2b_active_mode') === 'admin') {
            window.switchMode('admin', 'admin-home');
        } else {
            setMode('buyer', 'buyer-home');
        }
        if (dash && login && !login.classList.contains('hidden')) dash.style.display = 'none';
        applySettingsToUI();
    })();

    function exportOrdersExcel() {
        if (!requireXlsx()) return;
        const list = Array.isArray(window._lastFilteredOrders) ? window._lastFilteredOrders : (orders || []);
        if (list.length === 0) { showNotice('Нет заказов для выгрузки по текущему фильтру.', 'Нет данных', '📄'); return; }
        const rows = [['№ Счета', 'Тип', 'Дата', 'Покупатель', 'Статус', 'Сумма с НДС (BYN)', 'Оплачено (BYN)', 'Остаток (BYN)', 'ТТН', 'Позиции']];
        let totalSum = 0, totalPaid = 0, totalLeft = 0;
        list.forEach(o => {
            const { paid, left, isFull, isPartial } = getOrderPaidInfo(o);
            const sum = +(Number(o.totalWithVat) || 0).toFixed(2);
            const kind = o.status === 'deleted' ? 'Аннулирован' : (o.status === 'cancelled' ? 'Отменён' : (o.isShipped ? 'Накладная' : 'Счёт'));
            const st = o.status === 'deleted' ? 'Удалён' : (o.status === 'cancelled' ? 'Отменён' : (isFull ? 'Оплачен' : (isPartial ? 'Частично оплачен' : 'Не оплачен')));
            const itemsTxt = (o.items || []).map(i => `${i.sku} (${i.qty} ${i.unit || 'шт.'})`).join('; ');
            if (o.status !== 'deleted' && o.status !== 'cancelled') {
                totalSum = +(totalSum + sum).toFixed(2);
                totalPaid = +(totalPaid + paid).toFixed(2);
                totalLeft = +(totalLeft + left).toFixed(2);
            }
            rows.push([`№ ${o.invoiceNum}`, kind, o.date || '', o.clientName || '', st, sum, paid, left, o.ttnNumber || '', itemsTxt]);
        });
        rows.push(['', '', '', 'ИТОГО (активные):', '', totalSum, totalPaid, totalLeft, '', '']);
        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 10 }, { wch: 13 }, { wch: 18 }, { wch: 28 }, { wch: 18 }, { wch: 17 }, { wch: 15 }, { wch: 14 }, { wch: 14 }, { wch: 48 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Заказы');
        XLSX.writeFile(wb, `Zakazy_${new Date().toISOString().slice(0, 10)}.xlsx`);
        showToast(`Выгружено заказов: ${list.length}`, 'success');
    }

    function exportPaymentsExcel() {
        if (!requireXlsx()) return;
        const list = Array.isArray(window._lastFilteredPayments) ? window._lastFilteredPayments : [];
        if (list.length === 0) { showNotice('Нет платежей для выгрузки по текущему фильтру.', 'Нет данных', '📄'); return; }
        const rows = [['Вид', 'Основание', 'Дата', 'Покупатель', 'Док. / п/п', 'Сумма (BYN)', 'Примечание']];
        let income = 0, refund = 0;
        list.forEach(item => {
            const typeLabel = item.kind === 'refund' ? 'Возврат' : (item.kind === 'direct' ? 'Предоплата' : 'Оплата по счёту');
            const baseLabel = item.orderId ? `Счёт № ${item.invoiceNum}` : (item.kind === 'refund' ? 'Возврат переплаты' : 'Предоплата по договору');
            const signedAmt = item.isNegative ? -item.amount : item.amount;
            if (item.isNegative) refund = +(refund + item.amount).toFixed(2);
            else income = +(income + item.amount).toFixed(2);
            rows.push([typeLabel, baseLabel, item.date || '', item.clientName || '', item.docNum || '', signedAmt, item.note || '']);
        });
        rows.push(['', '', '', 'ИТОГО (чистый приход):', '', +(income - refund).toFixed(2), `Приход: ${income.toFixed(2)} | Возвраты: ${refund.toFixed(2)}`]);
        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 16 }, { wch: 24 }, { wch: 18 }, { wch: 28 }, { wch: 14 }, { wch: 15 }, { wch: 36 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Платежи');
        XLSX.writeFile(wb, `Platezhi_${new Date().toISOString().slice(0, 10)}.xlsx`);
        showToast(`Выгружено операций: ${list.length}`, 'success');
    }

    (function injectOrdersExportBtn() {
        const newOrderBtn = document.querySelector('#crmAdminJournal button[onclick="openAdminNewOrderModal()"]');
        if (!newOrderBtn || document.getElementById('exportOrdersExcelBtn')) return;
        const wrap = document.createElement('div');
        wrap.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap;';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'exportOrdersExcelBtn';
        btn.className = 'btn btn-outline';
        btn.style.cssText = 'padding:8px 14px; font-size:13px;';
        btn.textContent = '📊 Excel';
        btn.onclick = exportOrdersExcel;
        newOrderBtn.parentNode.insertBefore(wrap, newOrderBtn);
        wrap.appendChild(btn);
        wrap.appendChild(newOrderBtn);
    })();

    function exportSuppliesExcel() {
        if (!requireXlsx()) return;
        const list = Array.isArray(window._lastFilteredSupplies) ? window._lastFilteredSupplies : (supplies || []);
        if (list.length === 0) { showNotice('Нет поставок для выгрузки по текущему фильтру.', 'Нет данных', '📄'); return; }
        const rows = [['№ Накладной', 'Статус', 'Дата', 'Поставщик', 'Валюта', 'Сумма', 'Оплачено', 'Остаток', 'Позиции', 'Примечание']];
        list.forEach(x => {
            const { paid, left } = getSupplierPaidInfo(x);
            const st = x.status === 'deleted' ? 'Аннулирован' : (x.status === 'received' ? 'На складе' : 'В пути');
            const itemsTxt = (x.items || []).map(i => `${i.sku} (${i.qty} ${i.unit || 'шт.'})`).join('; ');
            rows.push([`№ ${x.docNum || x.id}`, st, x.date || '', x.supplierName || '', x.currency || 'EUR', +(Number(x.totalAmount) || 0).toFixed(2), paid, left, itemsTxt, x.note || '']);
        });
        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 14 }, { wch: 14 }, { wch: 18 }, { wch: 26 }, { wch: 8 }, { wch: 14 }, { wch: 14 }, { wch: 14 }, { wch: 44 }, { wch: 26 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Поставки');
        XLSX.writeFile(wb, `Postavki_${new Date().toISOString().slice(0, 10)}.xlsx`);
        showToast(`Выгружено поставок: ${list.length}`, 'success');
    }

    (function injectDateFilters() {
        function addPair(anchorId, fromId, toId, renderFnName) {
            const anchor = document.getElementById(anchorId);
            if (!anchor || !anchor.parentElement || document.getElementById(fromId)) return;
            const wrap = document.createElement('div');
            wrap.className = 'crm-date-pair';
            wrap.style.cssText = 'display:flex; align-items:center; gap:6px; flex-wrap:nowrap;';
            wrap.innerHTML =
                `<input type="date" id="${fromId}" onchange="${renderFnName}()" style="width:142px; min-height:39px; padding:6px 8px; font-size:13px;" title="Дата начала">` +
                `<span class="crm-date-sep" style="font-size:12px; color:var(--text-muted); white-space:nowrap;">по</span>` +
                `<input type="date" id="${toId}" onchange="${renderFnName}()" style="width:142px; min-height:39px; padding:6px 8px; font-size:13px;" title="Дата окончания">` +
                `<button type="button" class="btn btn-outline crm-date-clear-btn" style="height:39px !important; padding:0 10px !important; font-size:12px !important;" title="Сбросить период" onclick="document.getElementById('${fromId}').value=''; document.getElementById('${toId}').value=''; ${renderFnName}();">✕</button>`;
            anchor.parentElement.appendChild(wrap);
        }
        addPair('orderSearchInput', 'orderDateFrom', 'orderDateTo', 'renderOrdersTable');
        addPair('paymentSearchInput', 'paymentDateFrom', 'paymentDateTo', 'renderPaymentsTable');
    })();

    function exportAdminCatalogExcel() {
        if (!requireXlsx()) return;
        if (!products || products.length === 0) { showNotice('Каталог пуст.', 'Нет данных', '📄'); return; }
        const rows = [['Артикул', 'Наименование', 'Категория', 'Ед. изм.', 'Общий остаток', 'Свободно', 'В резерве', 'Цена EUR (с НДС)', 'Цена BYN (без НДС)']];
        (products || [])
            .filter(p => !isServiceProduct(p))
            .slice()
            .sort((a, b) => String(a.sku || '').localeCompare(String(b.sku || ''), 'ru', { numeric: true, sensitivity: 'base' }))
            .forEach(p => {
            const total = Number(p.stock) || 0;
            const avail = Number(getAvailableStock(p.sku)) || 0;
            rows.push([
                p.sku, p.name, p.category || '', p.unit || 'шт.',
                total, avail, Math.max(0, total - avail),
                +(Number(p.price) || 0).toFixed(3),
                getBasePriceBynNoVat(p.price)
            ]);
        });
        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 16 }, { wch: 44 }, { wch: 18 }, { wch: 8 }, { wch: 14 }, { wch: 12 }, { wch: 12 }, { wch: 18 }, { wch: 18 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Остатки склада');
        XLSX.writeFile(wb, `Sklad_Ostatki_${new Date().toISOString().slice(0, 10)}.xlsx`);
    }


    function openAdminProductCardModal(sku) {
        const prod = (products || []).find(p => String(p.sku).trim() === String(sku).trim());
        if (!prod) return;
        let modal = document.getElementById('adminProductCardModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'adminProductCardModal';
            modal.className = 'modal';
            modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2060; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
            document.body.appendChild(modal);
        }

        const totalStock = Number(prod.stock) || 0;
        const avail = Number(getAvailableStock(prod.sku)) || 0;
        const reserved = Math.max(0, totalStock - avail);
        const inTransitQty = (supplies || [])
            .filter(s => s.status === 'in_transit')
            .reduce((sum, s) => {
                return sum + (s.items || []).filter(i => String(i.sku).trim() === String(prod.sku).trim()).reduce((ss, it) => ss + (Number(it.qty) || 0), 0);
            }, 0);
        const u = escapeHtml(prod.unit || 'шт.');
        const cp = Number(prod.lastCostPrice) || 0;
        const pp = Number(prod.prevCostPrice) || 0;
        let deltaBadge = '';
        if (cp > 0 && pp > 0 && Math.abs(cp - pp) > 0.009) {
            const pct = ((cp - pp) / pp) * 100;
            const up = pct > 0;
            const bg = up ? (pct > 5 ? '#FAF2F2; color:#9E3A3A' : '#F8F3EF; color:#8A6A58') : '#F3F6F3; color:#4A664D';
            deltaBadge = `<span class="badge" style="background:${bg}; margin-left:6px; font-size:11px;">Было ${pp.toFixed(2)} → ${up ? '▲ +' : '▼ '}${pct.toFixed(1)}%</span>`;
        }

        const baseEur = Number(prod.price) || 0;
        const marginPct = (cp > 0 && baseEur > 0) ? (((baseEur - cp) / baseEur) * 100) : null;
        const safeSkuJs = escapeJsStr(prod.sku);

        modal.innerHTML =
            `<div class="modal-content" style="background:#fff; border-radius:12px; max-width:660px; width:96vw; padding:24px 26px; max-height:90vh; overflow-y:auto; box-shadow:0 16px 48px rgba(0,0,0,0.14);">` +
                `<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding-bottom:14px; border-bottom:1px solid rgba(0,0,0,0.08); margin-bottom:16px;">` +
                    `<div>` +
                        `<div style="font-size:11.5px; color:#767676; margin-bottom:3px; text-transform:uppercase; letter-spacing:0.04em;">Карточка товара</div>` +
                        `<h3 style="margin:0; font-size:20px; color:#111;">${escapeHtml(prod.sku)}</h3>` +
                    `</div>` +
                    `<button type="button" onclick="document.getElementById('adminProductCardModal').style.display='none'" style="background:none; border:0; font-size:20px; color:#767676; cursor:pointer; line-height:1;">✕</button>` +
                `</div>` +

                `<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; background:#F7F5F3; border:1px solid rgba(0,0,0,0.06); border-radius:10px; padding:12px 14px; margin-bottom:16px; font-size:12.5px;">` +
                    `<div><div style="color:#767676; font-size:11px;">На складе</div><strong style="color:#111;">${totalStock} ${u}</strong></div>` +
                    `<div><div style="color:#767676; font-size:11px;">Доступно</div><strong style="color:${avail > 0 ? '#4A664D' : '#8A6A58'};">${avail} ${u}</strong></div>` +
                    `<div><div style="color:#767676; font-size:11px;">В резерве</div><strong style="color:#2C2C2C;">${reserved} ${u}</strong></div>` +
                    `<div><div style="color:#767676; font-size:11px;">В пути</div><strong style="color:#2C2C2C;">${inTransitQty} ${u}</strong></div>` +
                `</div>` +

                `<input type="hidden" id="apcOrigSku" value="${escapeHtml(prod.sku)}">` +
                `<div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:14px;">` +
                    `<div style="grid-column:1/-1;"><label style="font-size:12px; font-weight:600; color:#444;">Наименование *</label><input type="text" id="apcName" value="${escapeHtml(prod.name || '')}"></div>` +
                    `<div><label style="font-size:12px; font-weight:600; color:#444;">Категория</label><input type="text" id="apcCategory" value="${escapeHtml(prod.category || '')}" placeholder="Общий каталог"></div>` +
                    `<div><label style="font-size:12px; font-weight:600; color:#444;">Ед. изм.</label><input type="text" id="apcUnit" value="${escapeHtml(prod.unit || 'шт.')}" placeholder="шт. / компл"></div>` +
                    `<div><label style="font-size:12px; font-weight:600; color:#444;">Норма упаковки</label><input type="number" min="0" step="1" id="apcPackQty" value="${Number(prod.packQty) || ''}" placeholder="0"></div>` +
                    `<div><label style="font-size:12px; font-weight:600; color:#444;">Вес 1 шт (кг)</label><input type="number" min="0" step="0.01" id="apcWeight" value="${Number(prod.weight) || ''}" placeholder="0"></div>` +
                    `<div><label style="font-size:12px; font-weight:600; color:#444;">Закупочная цена${deltaBadge}</label><input type="number" min="0" step="0.001" id="apcCostPrice" value="${cp > 0 ? cp.toFixed(2) : ''}" placeholder="0.00"></div>` +
                    `<div><label style="font-size:12px; font-weight:600; color:#444;">Базовая цена продажи (EUR)${marginPct !== null ? ` <span style="color:#767676; font-weight:500;">• маржа ${marginPct.toFixed(1)}%</span>` : ''}</label><input type="number" min="0" step="0.01" id="apcPrice" value="${baseEur.toFixed(2)}" placeholder="0.00"></div>` +
                `</div>` +

                `<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding-top:14px; border-top:1px solid rgba(0,0,0,0.08); flex-wrap:wrap;">` +
                    `<button type="button" class="btn btn-outline crm-btn-sm" onclick="document.getElementById('adminProductCardModal').style.display='none'; openSkuMovementModal('${safeSkuJs}');">📊 Движение по артикулу</button>` +
                    `<div style="display:flex; gap:8px;">` +
                        `<button type="button" class="btn btn-outline" onclick="document.getElementById('adminProductCardModal').style.display='none'">Отмена</button>` +
                        `<button type="button" class="btn btn-success" onclick="saveAdminProductCardModal()">Сохранить</button>` +
                    `</div>` +
                `</div>` +
            `</div>`;
        modal.style.display = 'flex';
    }

    function saveAdminProductCardModal() {
        const origSku = (document.getElementById('apcOrigSku')?.value || '').trim();
        const prod = (products || []).find(p => String(p.sku).trim() === origSku);
        if (!prod) return;
        const name = (document.getElementById('apcName')?.value || '').trim();
        if (!name) {
            showNotice('Укажите наименование товара.', 'Заполните поле', '⚠️');
            return;
        }
        const category = (document.getElementById('apcCategory')?.value || '').trim() || 'Общий каталог';
        const unit = (document.getElementById('apcUnit')?.value || 'шт.').trim() || 'шт.';
        const packQty = Math.max(0, parseInt(document.getElementById('apcPackQty')?.value, 10) || 0);
        const weight = Math.max(0, parseFloat(String(document.getElementById('apcWeight')?.value || '0').replace(',', '.')) || 0);
        const newCostRaw = String(document.getElementById('apcCostPrice')?.value || '').trim();
        const newCost = newCostRaw === '' ? 0 : Math.max(0, parseFloat(newCostRaw.replace(',', '.')) || 0);
        const newPrice = Math.max(0, parseFloat(String(document.getElementById('apcPrice')?.value || '0').replace(',', '.')) || 0);

        const prevCost = Number(prod.lastCostPrice) || 0;
        if (newCost > 0 && prevCost > 0 && Math.abs(prevCost - newCost) > 0.009) {
            prod.prevCostPrice = +prevCost.toFixed(3);
        }
        prod.name = name;
        prod.category = category;
        prod.unit = unit;
        prod.packQty = packQty;
        prod.weight = +weight.toFixed(3);
        prod.lastCostPrice = +newCost.toFixed(3);
        prod.price = +newPrice.toFixed(3);

        safeStorageSet('b2b_products', products);
        document.getElementById('adminProductCardModal').style.display = 'none';
        if (typeof populateCategories === 'function') populateCategories();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (currentClient && typeof renderCatalog === 'function') renderCatalog(false);
    }

    async function editAdminCatCostPrice(sku) {
        const prod = (products || []).find(p => String(p.sku).trim() === String(sku).trim());
        if (!prod) return;
        const currVal = Number(prod.lastCostPrice) > 0 ? Number(prod.lastCostPrice).toFixed(2) : '';
        const raw = await showPrompt(
            `Закупочная цена для «${prod.sku} — ${prod.name}» (в валюте закупки):`,
            'Закупочная цена',
            'number',
            '0.00',
            currVal
        );
        if (raw === null) return;
        const next = parseFloat(String(raw).replace(',', '.'));
        if (isNaN(next) || next < 0) {
            showNotice('Укажите корректную неотрицательную цену.', 'Ошибка', '⚠️');
            return;
        }
        const prev = Number(prod.lastCostPrice) || 0;
        if (prev > 0 && Math.abs(prev - next) > 0.009) {
            prod.prevCostPrice = +prev.toFixed(2);
        }
        prod.lastCostPrice = +next.toFixed(2);
        safeStorageSet('b2b_products', products);
        renderAdminCatalogView();
    }

    function renderAdminCatalogView() {
        const tbody = document.getElementById('adminCatalogTableBody');
        const catSelect = document.getElementById('adminCatCategory');
        if (!tbody) return;
        const _catTbl = tbody.closest('table');
        const _catHdr = _catTbl ? _catTbl.querySelector('thead tr') : null;
        if (_catHdr && _catHdr.dataset.crmColsV2 !== '1') {
            _catHdr.dataset.crmColsV2 = '1';
            _catHdr.innerHTML =
                '<th>Артикул</th>' +
                '<th>Наименование</th>' +
                '<th style="text-align:center; line-height:1.25;">Уп.<br>норма</th>' +
                '<th style="text-align:center; line-height:1.25;">Свободный<br>остаток</th>' +
                '<th style="text-align:center;">В пути</th>' +
                '<th style="text-align:right;" title="Закупочная цена (из последнего прихода или в карточке товара)">Закуп.</th>' +
                '<th style="text-align:right; line-height:1.25;">Базовая цена,<br>EUR (с НДС)</th>' +
                '<th style="text-align:right; line-height:1.25;">Базовая цена,<br>BYN (без НДС)</th>';
        }

        if (catSelect) {
            const prevCat = catSelect.value;
            const cats = [...new Set((products || []).map(p => String(p.category || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
            catSelect.innerHTML = '<option value="">Все категории</option>' + cats.map(c => `<option value="${c.replace(/"/g, '&quot;')}">${c}</option>`).join('');
            if (cats.includes(prevCat)) catSelect.value = prevCat;
        }

        const search = (document.getElementById('adminCatSearch')?.value || '').trim().toLowerCase();
        const cat = (catSelect?.value || '').trim();
        const stockMode = document.getElementById('adminCatStock')?.value || 'all';
        const sortMode = document.getElementById('adminCatSort')?.value || 'default';

        let filtered = (products || []).filter(p => {
            const sku = String(p.sku || '').toLowerCase(), name = String(p.name || '').toLowerCase();
            const matchText = !search || sku.includes(search) || name.includes(search);
            const matchCat = !cat || String(p.category || '').trim() === cat;
            const avail = Number(getAvailableStock(p.sku)) || 0;
            let matchStock = true;
            if (stockMode === 'in_stock') matchStock = avail > 0;
            else if (stockMode === 'low') matchStock = avail > 0 && avail <= 10;
            else if (stockMode === 'out') matchStock = avail === 0;
            return matchText && matchCat && matchStock;
        });

        if (sortMode === 'asc') filtered.sort((a, b) => (parseFloat(a.price) || 0) - (parseFloat(b.price) || 0));
        else if (sortMode === 'desc') filtered.sort((a, b) => (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0));
        else filtered.sort((a, b) => String(a.sku || '').localeCompare(String(b.sku || ''), 'ru', { numeric: true, sensitivity: 'base' }));

        const acTbl = tbody.closest('table');
        const acHeadRow = acTbl ? acTbl.querySelector('thead tr') : null;
        if (acHeadRow && acHeadRow.children.length !== 8) {
            acHeadRow.innerHTML =
                '<th>Артикул</th>' +
                '<th>Наименование</th>' +
                '<th style="text-align:center; line-height:1.25;">Уп.<br>норма</th>' +
                '<th style="text-align:center; line-height:1.25;">Свободный<br>остаток</th>' +
                '<th style="text-align:center;">В пути</th>' +
                '<th style="text-align:right;" title="Закупочная цена (из последнего прихода или в карточке товара)">Закуп.</th>' +
                '<th style="text-align:right; line-height:1.25;">Базовая цена,<br>EUR (с НДС)</th>' +
                '<th style="text-align:right; line-height:1.25;">Базовая цена,<br>BYN (без НДС)</th>';
        }
        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">По вашему запросу товары не найдены</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map(p => {
            const baseEur = parseFloat(p.price) || 0;
            const baseByn = getBasePriceBynNoVat(baseEur).toFixed(3);
            const totalStock = Number(p.stock) || 0;
            const avail = Number(getAvailableStock(p.sku)) || 0;
            const reserved = Math.max(0, totalStock - avail);
            const u = p.unit || 'шт.';

            const inTransitQty = (supplies || [])
                .filter(s => s.status === 'in_transit')
                .reduce((sum, s) => {
                    return sum + (s.items || []).filter(it => String(it.sku).trim() === String(p.sku).trim()).reduce((ss, item) => ss + (Number(item.qty) || 0), 0);
                }, 0);

            const inTransitHtml = inTransitQty > 0
                ? `<span class="badge crm-badge-indigo">🚚 ${inTransitQty} ${u}</span>`
                : `<span class="crm-muted">—</span>`;

            let stockBadge = `<span class="badge badge-green">${avail} ${u}</span>`;
            if (avail === 0) stockBadge = `<span class="badge crm-badge-indigo">Под заказ</span>`;
            else if (avail <= 10) stockBadge = `<span class="badge badge-yellow">Мало (${avail} ${u})</span>`;

            const reserveNote = reserved > 0 ? `<div style="font-size:11px; color:#92400e; margin-top:3px;">Всего: ${totalStock} (в резерве: ${reserved})</div>` : '';

            return `<tr>
                <td><button type="button" class="crm-link-btn" onclick="openAdminProductCardModal('${escapeJsStr(p.sku)}')" style="font-weight:700; text-align:left; font-size:13.5px;" title="Открыть и редактировать карточку товара">${escapeHtml(p.sku)}</button></td>
                <td>${escapeHtml(p.name)}<br><small style="color:var(--text-muted)">${escapeHtml(p.category || '')}</small></td>
                <td style="text-align: center;">${formatPackQtyBadge(p)}</td>
                <td style="text-align: center; cursor: pointer; user-select: none;" title="Двойной клик — движение по артикулу" ondblclick="openSkuMovementModal('${escapeJsStr(p.sku)}')">${stockBadge}${reserveNote}</td>
                <td style="text-align: center;">${inTransitHtml}</td>
                <td class="price-cell" style="text-align: right; white-space: nowrap;">${(() => {
                    const _cp = Number(p.lastCostPrice) || 0;
                    const _pp = Number(p.prevCostPrice) || 0;
                    if (_cp <= 0) return '<span style="color:#94a3b8;">—</span>';
                    let _diffHtml = '';
                    if (_pp > 0 && Math.abs(_cp - _pp) > 0.009) {
                        const _pct = ((_cp - _pp) / _pp) * 100;
                        const _up = _pct > 0;
                        const _clr = _up ? (_pct > 5 ? '#b91c1c' : '#8a6a58') : '#4a664d';
                        _diffHtml = `<div style="font-size:10.5px; font-weight:600; color:${_clr}; margin-top:2px;" title="Было: ${_pp.toFixed(2)} → Стало: ${_cp.toFixed(2)}">${_up ? '▲ +' : '▼ '}${_pct.toFixed(1)}%</div>`;
                    }
                    return `<span style="font-weight:600; color:#2c2c2c;">${_cp.toFixed(2)}</span>${_diffHtml}`;
                })()}</td>
                <td class="price-cell" style="text-align: right; color: var(--text-muted);">${baseEur.toFixed(3)} €</td>
                <td class="price-cell" style="text-align: right; font-weight: 700; color: var(--primary);">${baseByn}${BYN_ICON}</td>
            </tr>`;
        }).join('');
    }

           window.activeClientCardIdx = null;
    let adminOrderCart = {};

              function openClientCard(idx) {
        if (!clients || !clients[idx]) return;
        window.activeClientCardIdx = idx;
        document.querySelectorAll('.crm-nav button[data-page]').forEach(b => {
            b.classList.toggle('active', b.dataset.page === 'admin-clients');
        });

        const adminRoot = document.getElementById('adminView');
        let adminPages = adminRoot ? adminRoot.querySelector(':scope > .crm-pages') : null;
        if (!adminPages && adminRoot) {
            adminPages = document.createElement('div');
            adminPages.className = 'crm-pages';
            adminRoot.appendChild(adminPages);
        }

        if (adminPages) {
            adminPages.querySelectorAll('.crm-page').forEach(p => {
                p.classList.remove('is-current');
                p.style.display = 'none';
            });
            let cardPage = adminPages.querySelector('[data-page="admin-client-card"]');
            if (!cardPage) {
                cardPage = document.createElement('section');
                cardPage.className = 'crm-page';
                cardPage.dataset.page = 'admin-client-card';
                cardPage.innerHTML = '<div id="adminClientCardContainer"></div>';
                adminPages.appendChild(cardPage);
            }
            cardPage.classList.add('is-current');
            cardPage.style.display = 'block';
        }

        renderClientCard();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderClientCard() {
        const container = document.getElementById('adminClientCardContainer');
        const idx = window.activeClientCardIdx;
        if (!container || idx === null || idx === undefined || !clients[idx]) return;

        const c = clients[idx];
        const now = Date.now();
        const clientOrders = orders.filter(o => isOrderForClient(o, c));

        const topOrders = clientOrders
            .filter(o => !o.isShipped || o.status === 'deleted')
            .sort((a, b) => b.id - a.id);

        let activeBillsSum = 0;
        const topRowsHtml = topOrders.map(o => {
            const { paid, isFull, isPartial } = getOrderPaidInfo(o);
            const isActiveBill = o.status !== 'deleted' && o.status !== 'cancelled' && (o.expiresAt > now || isPurePreorderOrder(o) || isFull || isPartial);
            if (isActiveBill) activeBillsSum = +(activeBillsSum + (Number(o.totalWithVat) || 0)).toFixed(2);

            let stateBadge = '';
            let noteText = '';
            if (o.status === 'deleted') {
                stateBadge = '<span class="badge crm-badge-red">Удал</span>';
                noteText = o.deleteReason || 'Аннулирован';
                if (o.refundedToBalance > 0) noteText += ` (в аванс: ${Number(o.refundedToBalance).toFixed(2)} BYN)`;
            } else if (o.status === 'cancelled') {
                stateBadge = '<span class="badge crm-badge-gray">Отмен</span>';
                noteText = 'Снят с резерва';
            } else if (isFull) {
                stateBadge = '<span class="badge badge-green">Оплач</span>';
                noteText = 'Ожидает отгрузки';
                       } else if (isPurePreorderOrder(o)) {
                stateBadge = '<span class="badge badge-yellow">Счет</span>';
                noteText = isPartial ? `Аванс: ${paid.toFixed(2)} BYN` : `Срок: ${o.preorderTerm || settings.preorderTerm || '10–14 дн.'}`;
            } else if (o.expiresAt <= now) {

                stateBadge = '<span class="badge crm-badge-red">Истек</span>';
                noteText = isPartial ? `Аванс: ${paid.toFixed(2)} BYN` : 'Срок резерва истёк';
            } else {
                const hrs = Math.max(1, Math.round((o.expiresAt - now) / 3600000));
                stateBadge = '<span class="badge badge-yellow">Счет</span>';
                noteText = isPartial ? `Резерв (${hrs} ч.) • Аванс ${paid.toFixed(2)} BYN` : `Резерв (ост. ${hrs} ч.)`;
            }

             let rowBtns = '';
            if (o.status === 'deleted' || o.status === 'cancelled') {
                rowBtns += `<button type="button" class="btn btn-outline" style="padding:3px 7px; font-size:11px;" onclick="restoreOrderToInvoice(${o.id})" title="Вернуть документ в состояние «Счёт»">♻️ Восстановить</button>`;
            } else {
                if (!isFull) {
                    rowBtns += `<button type="button" class="btn btn-success" style="padding:3px 7px; font-size:11px; margin-right:4px;" onclick="confirmOrderPaid(${o.id})">${isPartial ? 'Доплата' : 'Оплата'}</button>`;
                }
                rowBtns += `<button type="button" class="btn" style="padding:3px 7px; font-size:11px;" onclick="shipOrder(${o.id})">Отгрузить</button>`;
            }


            const rowBg = o.status === 'deleted' ? 'background:#fff9f9; opacity:0.78;' : '';

            return `<tr style="${rowBg}">` +
                `<td><span onclick="viewOrderDetails(${o.id})" role="button" tabindex="0" title="Открыть документ № ${escapeHtml(o.invoiceNum)}" style="cursor:pointer; display:inline-block;">${stateBadge}</span></td>` +
                `<td><a class="crm-doc-link" href="javascript:void(0)" onclick="viewOrderDetails(${o.id})">№ ${escapeHtml(o.invoiceNum)}</a></td>` +
                `<td class="crm-nowrap-sm">${escapeHtml(o.date)}</td>` +
                `<td class="price-cell crm-text-right"><strong>${Number(o.totalWithVat).toFixed(2)}${BYN_ICON}</strong></td>` +
                `<td class="price-cell" style="text-align:right; color:var(--success);">${paid > 0 ? paid.toFixed(2) + BYN_ICON : '—'}</td>` +
                `<td class="crm-muted-sm">${escapeHtml(noteText)}</td>` +
                `<td><div style="display:flex; gap:4px; justify-content:flex-end; flex-wrap:wrap;">${rowBtns}</div></td>` +
            `</tr>`;
        }).join('');

        const ledger = buildClientLedger(c);
        const totalPrihod = ledger.prihod;
        const totalRashod = ledger.rashod;
        const ops = ledger.ops.map(item => {
            if (item.kind === 'shipment') {
                const o = item.order;
                const shipDateOnly = String(o.shippedAt || o.date || '').split(',')[0].trim();
                return {
                    sortId: item.sortId,
                    type: 'Накл',
                    badgeStyle: 'background:#dbeafe; color:#2C2C2C;',
                    invoiceNum: o.invoiceNum,
                    orderId: o.id,
                    docNum: o.ttnNumber || '—',
                    date: o.shippedAt || o.date,
                    prihod: 0,
                    rashod: item.amount,
                    note: `Отгрузка : ${shipDateOnly}`,
                    canPay: false
                };
            }
            if (item.kind === 'order_pay') {
                const o = item.order;
                const p = item.payment;
                return {
                    sortId: item.sortId,
                    type: 'Плат',
                    badgeStyle: 'background:#d1fae5; color:#065f46;',
                    invoiceNum: o.invoiceNum,
                    orderId: o.id,
                    paymentIdx: item.paymentIdx,
                    docNum: p.docNum || 'п/п',
                    date: p.date,
                    prihod: item.amount,
                    rashod: 0,
                    note: o.status === 'deleted' ? 'Оплата по аннулированному счёту (в предоплату)' : (p.note || 'Оплата по счёту'),
                    canPay: false
                };
            }
            if (item.kind === 'order_pay_legacy') {
                const o = item.order;
                return {
                    sortId: item.sortId,
                    type: 'Плат',
                    badgeStyle: 'background:#d1fae5; color:#065f46;',
                    invoiceNum: o.invoiceNum,
                    orderId: o.id,
                    paymentIdx: -1,
                    docNum: 'п/п',
                    date: o.date,
                    prihod: item.amount,
                    rashod: 0,
                    note: 'Оплата по счёту',
                    canPay: false
                };
            }
            if (item.kind === 'direct_pay') {
                const dp = item.payment;
                return {
                    sortId: item.sortId,
                    type: 'Плат',
                    badgeStyle: 'background:#d1fae5; color:#065f46;',
                    invoiceNum: '—',
                    orderId: null,
                    directIdx: item.directIdx,
                    docNum: dp.docNum || 'п/п',
                    date: dp.date,
                    prihod: item.amount,
                    rashod: 0,
                    note: dp.note || 'Предоплата по договору',
                    canPay: false
                };
            }
            // refund
            const r = item.refund;
            return {
                sortId: item.sortId,
                type: 'Возвр',
                badgeStyle: 'background:#fee2e2; color:#991b1b;',
                invoiceNum: '—',
                orderId: null,
                refundIdx: item.refundIdx,
                docNum: 'Возвр.',
                date: r.date,
                prihod: 0,
                rashod: item.amount,
                isRefund: true,
                note: r.note || 'возврат на счет',
                canPay: false
            };
        });

        ops.sort((a, b) => b.sortId - a.sortId);

        const bottomRowsHtml = ops.map(op => {
            let invLink = '—';
            if (op.type === 'Плат' && op.orderId) {
                invLink = `<a class="crm-doc-link-ok" href="javascript:void(0)" onclick="openEditPaymentModal(${op.orderId}, ${op.paymentIdx})" title="Открыть и редактировать платёж">№ ${escapeHtml(op.invoiceNum)}</a>`;
            } else if (op.type === 'Плат' && op.directIdx !== undefined) {
                invLink = `<a class="crm-doc-link-ok" href="javascript:void(0)" onclick="openEditDirectPaymentModal(${op.directIdx})" title="Редактировать предоплату">Предопл.</a>`;
            } else if (op.isRefund && op.refundIdx !== undefined) {
                invLink = `<a href="javascript:void(0)" onclick="deleteClientRefund(${op.refundIdx})" style="color:var(--danger); font-weight:700; text-decoration:none;" title="Удалить запись о возврате">Удалить</a>`;
            } else if (op.orderId) {
                invLink = `<a class="crm-doc-link" href="javascript:void(0)" onclick="viewOrderDetails(${op.orderId})" title="Открыть состав накладной">№ ${escapeHtml(op.invoiceNum)}</a>`;
            }
            const payAction = '';

            return '<tr>' +
                `<td>${(() => {
                    let act = '';
                    let tip = '';
                    if (op.type === 'Плат' && op.orderId) {
                        act = `openEditPaymentModal(${op.orderId}, ${op.paymentIdx})`;
                        tip = 'Открыть и редактировать платёж';
                    } else if (op.type === 'Плат' && op.directIdx !== undefined) {
                        act = `openEditDirectPaymentModal(${op.directIdx})`;
                        tip = 'Редактировать предоплату';
                    } else if (op.isRefund && op.refundIdx !== undefined) {
                        act = `deleteClientRefund(${op.refundIdx})`;
                        tip = 'Удалить запись о возврате';
                    } else if (op.orderId) {
                        act = `viewOrderDetails(${op.orderId})`;
                        tip = 'Открыть состав накладной';
                    }
                    return act
                        ? `<span class="badge" onclick="${act}" role="button" tabindex="0" title="${tip}" style="${op.badgeStyle}; cursor:pointer;">${op.type}</span>`
                        : `<span class="badge" style="${op.badgeStyle}">${op.type}</span>`;
                })()}</td>` +
                `<td>${invLink}</td>` +
                `<td class="crm-fs-12">${escapeHtml(op.docNum)}</td>` +
                `<td class="crm-nowrap-sm">${escapeHtml(op.date)}</td>` +
                `<td class="price-cell" style="text-align:right; color:var(--success); font-weight:700;">${op.prihod > 0 ? '+' + op.prihod.toFixed(2) + BYN_ICON : ''}</td>` +
                `<td class="price-cell" style="text-align:right; color:${op.isRefund ? 'var(--danger)' : '#1e40af'}; font-weight:700;">${op.rashod > 0 ? op.rashod.toFixed(2) + BYN_ICON : ''}</td>` +
                `<td class="price-cell" style="text-align:right; white-space:nowrap;">${(() => {
                    if (op.type !== 'Плат' && !op.isRefund && op.orderId) {
                        const _ord = orders.find(x => x.id === op.orderId);
                        if (_ord) {
                            const _pi = getOrderPaidInfo(_ord);
                            if (_pi.left > 0.009) {
                                return `<strong style="color:#dc2626;" title="Остаток к оплате по счёту №${escapeHtml(_ord.invoiceNum)}">${_pi.left.toFixed(2)}${BYN_ICON}</strong>`;
                            }
                            return '<span class="badge badge-green" style="font-size:11px;">Оплачен</span>';
                        }
                    }
                    return '';
                })()}</td>` +
                `<td class="crm-muted-sm">${escapeHtml(op.note)}</td>` +
                `<td class="crm-text-right">${payAction}</td>` +
            '</tr>';
        }).join('');

        const saldo = ledger.saldo;
        const saldoLabel = saldo > 0.009
            ? `<span class="crm-success">Переплата (аванс): +${saldo.toFixed(2)}${BYN_ICON}</span>`
            : (saldo < -0.009
                ? `<span class="crm-danger">Долг клиента: ${Math.abs(saldo).toFixed(2)}${BYN_ICON}</span>`
                : `<span class="crm-muted">0.00${BYN_ICON} (расчёты закрыты)</span>`);

               const reqParts = [
            c.unp ? `УНП ${c.unp}` : '',
            c.bankAccount ? `Р/с ${c.bankAccount}` : '',
            c.legalAddress || c.requisites || '',
            c.phone ? `Тел: ${c.phone}` : ''
        ].filter(Boolean);
        const reqSubtitle = reqParts.length > 0 ? reqParts.join(' • ') : 'Реквизиты организации не заполнены';
        const freeAdvanceForBtn = getClientFreeAdvance(c);
        const unpaidForBtn = getClientUnpaidOrdersForAllocation(c);
        const canApplyAdvance = freeAdvanceForBtn > 0.009 && unpaidForBtn.length > 0;
        const maxApplyAmt = canApplyAdvance ? Math.min(freeAdvanceForBtn, unpaidForBtn.reduce((s, u) => s + u.left, 0)) : 0;

        container.innerHTML =
            '<div class="crm-page-heading">' +
                '<div>' +
                    `<h1>${escapeHtml(c.name)}</h1>` +
                    `<p>${escapeHtml(reqSubtitle)}</p>` +
                '</div>' +
            '</div>' +
            '<div class="card" style="padding:14px 20px; margin-bottom:14px;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">' +
                    '<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">' +
                        '<button type="button" class="btn btn-outline" style="padding:6px 12px; font-size:12px;" data-page="admin-clients">← К списку</button>' +
                        `<span class="badge badge-green">Скидка: ${c.discount}%</span>` +
                        `<span class="badge badge-yellow">Отсрочка: ${c.delayDays} дн.</span>` +
                    '</div>' +
                        '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                        `<button type="button" class="btn btn-success" onclick="openAdminNewOrderModal(${idx})">+ Новый счёт</button>` +
                        `<button type="button" class="btn" onclick="openAdminPaymentModal(${idx})">💳 Внести платёж</button>` +
                        `<button type="button" class="btn btn-outline" onclick="exportClientReconciliationExcel(${idx})">📊 Сверка Excel</button>` +
                        (canApplyAdvance ? `<button type="button" class="btn btn-outline" style="color:var(--primary); border-color:var(--primary);" onclick="applyClientAdvanceToUnpaid(${idx})">⚡ Зачесть аванс (${maxApplyAmt.toFixed(2)} BYN)</button>` : '') +
                        (saldo > 0.009 ? `<button type="button" class="btn btn-outline crm-danger" onclick="refundClientBalance(${idx}, ${saldo.toFixed(2)})">Возврат предоплаты</button>` : '') +
                    '</div>' +

                '</div>' +

            '</div>' +

            '<div class="card" style="padding:16px 20px; margin-bottom:14px;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
                    '<h3 style="margin:0; font-size:15px;">1. Счета на резерве, под заказ и аннулированные</h3>' +
                    `<span class="crm-fs-13">Активные счета: <strong style="color:var(--primary); font-size:15px;">${activeBillsSum.toFixed(2)}${BYN_ICON}</strong></span>` +
                '</div>' +
                '<div style="max-height:240px; overflow-y:auto; border:1px solid var(--border); border-radius:8px;">' +
                    '<table>' +
                        '<thead><tr><th style="width:70px;">Сост.</th><th>Счет</th><th>Дата сч.</th><th class="crm-text-right">Сумма с НДС, BYN</th><th class="crm-text-right">Оплачено, BYN</th><th>Примечание</th><th class="crm-text-right">Действия</th></tr></thead>' +
                        `<tbody>${topRowsHtml || '<tr><td class="crm-table-empty" colspan="7">Нет счетов на резерве или аннулированных</td></tr>'}</tbody>` +
                    '</table>' +
                '</div>' +
            '</div>' +
            '<div class="card" style="padding:16px 20px; margin-bottom:0;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
                    '<h3 style="margin:0; font-size:15px;">2. Отгруженные накладные и платежи (Движение по контрагенту)</h3>' +
                '</div>' +
                '<div style="max-height:270px; overflow-y:auto; border:1px solid var(--border); border-radius:8px; margin-bottom:12px;">' +
                    '<table>' +
                        '<thead><tr><th style="width:65px;">Вид</th><th>Счет</th><th>Док. / ТТН</th><th>Дата док.</th><th class="crm-text-right">Приход (оплаты), BYN</th><th class="crm-text-right">Расход (отгрузки), BYN</th><th class="crm-text-right">Долг по счёту, BYN</th><th>Примечание</th><th></th></tr></thead>' +
                        `<tbody>${bottomRowsHtml || '<tr><td class="crm-table-empty" colspan="9">Отгрузок и платежей пока нет</td></tr>'}</tbody>` +
                    '</table>' +
                '</div>' +
                '<div style="display:flex; justify-content:flex-end; align-items:center; gap:24px; flex-wrap:wrap; background:#f8fafd; padding:10px 16px; border-radius:10px; border:1px solid var(--border); font-size:14px;">' +
                    `<span>Приход: <strong class="crm-success">${totalPrihod.toFixed(2)}${BYN_ICON}</strong></span>` +
                    `<span>Расход: <strong style="color:#2C2C2C;">${totalRashod.toFixed(2)}${BYN_ICON}</strong></span>` +
                    `<span style="font-size:15px;">Сальдо: <strong>${saldoLabel}</strong></span>` +
                '</div>' +
            '</div>';
    }

    function _todayIsoDate() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    }
    function _isoDateToRu(iso) {
        const m = String(iso || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
        return m ? `${m[3]}.${m[2]}.${m[1]}` : '';
    }
    function _ruDateToIso(ru) {
        const s = String(ru || '').trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
        const m = s.match(/(\d{2})\.(\d{2})\.(\d{4})/);
        return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
    }
    function _anyDateToRu(val) {
        const s = String(val || '').trim();
        return _isoDateToRu(s) || s;
    }
    function _upgradeDateInputsToCalendar() {
        ['adminPayDate', 'supplyDateInput', 'supPayDate', 'editPayDate', 'orderPayDateInput', 'draftSupDate', 'finExpDate'].forEach(id => {
            const el = document.getElementById(id);
            if (el && el.type !== 'date') {
                const iso = _ruDateToIso(el.value);
                el.type = 'date';
                if (iso) el.value = iso;
            }
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', _upgradeDateInputsToCalendar);
    } else {
        setTimeout(_upgradeDateInputsToCalendar, 0);
    }
    function getInvoiceYearFromDate(dateStr) {
        const s = String(dateStr || '').trim();
        let m = s.match(/^(\d{4})-\d{2}-\d{2}/);
        if (m) return parseInt(m[1], 10);
        m = s.match(/\d{2}\.\d{2}\.(\d{4})/);
        if (m) return parseInt(m[1], 10);
        return new Date().getFullYear();
    }
    function getNextInvoiceNumForDate(dateStr) {
        // Нумерация строго в рамках календарного года: максимальный номер среди живых счетов этого года + 1.
        // С 01.01 следующего года счетов за новый год ещё нет → автоматически начинается с 1.
        const targetYear = getInvoiceYearFromDate(dateStr);
        let maxNum = 0;
        (orders || []).forEach(o => {
            if (!o || o.status === 'deleted') return;
            if (getInvoiceYearFromDate(o.date || '') !== targetYear) return;
            const raw = String(o.invoiceNum || '').trim();
            if (!/^\d+$/.test(raw)) return;
            const n = parseInt(raw, 10);
            if (!isNaN(n) && n > maxNum) {
                maxNum = n;
            }
        });
        return maxNum + 1;
    }
    function onAdminNewInvDateChange() {
        const dateInp = document.getElementById('adminNewInvDate');
        const numInp = document.getElementById('adminNewInvNum');
        if (!dateInp || !numInp) return;
        numInp.value = String(getNextInvoiceNumForDate(dateInp.value));
    }
    function ensureAdminNewOrderMetaFields() {
        const sel = document.getElementById('adminOrderClientSelect');
        if (!sel) return;
        const grid = sel.closest('.grid-3');
        if (!grid || document.getElementById('adminNewOrderMetaRow')) return;
        const row = document.createElement('div');
        row.id = 'adminNewOrderMetaRow';
        row.style.cssText = 'display:grid; grid-template-columns:1fr 1fr; gap:12px; margin:0 0 12px;';
        row.innerHTML =
            `<div><label>Номер счёта *</label><input type="text" id="adminNewInvNum" placeholder="Автономер"></div>` +
            `<div><label>Дата счёта *</label><input type="date" id="adminNewInvDate" onchange="onAdminNewInvDateChange()"></div>`;
        grid.parentNode.insertBefore(row, grid);
    }

    function initAdminNewOrderPanel(clientIdx = null) {
        if (!clients || clients.length === 0) return;
        const sel = document.getElementById('adminOrderClientSelect');
        if (!sel) return;

        sel.innerHTML = clients.map((c, idx) => `<option value="${idx}">${c.name} (скидка ${c.discount}%)</option>`).join('');
        if (clientIdx !== null && clientIdx !== undefined && clients[clientIdx]) {
            sel.value = String(clientIdx);
        } else if (window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined && clients[window.activeClientCardIdx]) {
            sel.value = String(window.activeClientCardIdx);
        } else if (!sel.value) {
            sel.value = '0';
        }

        adminOrderCart = {};
        window._lastAdminOrderImportOrder = [];
        window._adminNewOrderCustomPrices = {};
        const effRate = +((Number(settings.eurRate) || 3.5) * (1 + (Number(settings.rateMarkup) || 0) / 100)).toFixed(4);
        const rateInp = document.getElementById('adminOrderDocRate');
        if (rateInp) rateInp.value = effRate;
        const searchInp = document.getElementById('adminOrderProdSearch');
        if (searchInp) searchInp.value = '';
        const noteInp = document.getElementById('adminOrderNoteInput');
        if (noteInp) noteInp.value = '';

        ensureAdminNewOrderMetaFields();
        const invDateInp = document.getElementById('adminNewInvDate');
        const todayIso = _todayIsoDate();
        if (invDateInp) invDateInp.value = todayIso;
        const invNumInp = document.getElementById('adminNewInvNum');
        if (invNumInp) invNumInp.value = String(getNextInvoiceNumForDate(todayIso));

        onAdminOrderClientChange();
    }

    function onAdminOrderClientChange() {
        const idx = parseInt(document.getElementById('adminOrderClientSelect')?.value, 10);
        const c = clients[idx];
        if (!c) return;
        const delayOpt = document.querySelector('#adminOrderPayTerm option[value="delay"]');
        if (delayOpt) {
            delayOpt.textContent = c.delayDays > 0 ? `Отсрочка платежа (${c.delayDays} дн.)` : 'Отсрочка (недоступна)';
            delayOpt.disabled = !(c.delayDays > 0);
        }
        document.getElementById('adminOrderPayTerm').value = 'prepay';
        const _anoCurr = getOrderCurrency(c);
        const _anoRateInp = document.getElementById('adminOrderDocRate');
        if (_anoRateInp) {
            _anoRateInp.value = _anoCurr === 'RUB'
                ? getDefaultEurRubRate()
                : +((Number(settings.eurRate) || 3.5) * (1 + (Number(settings.rateMarkup) || 0) / 100)).toFixed(4);
            const _anoLbl = _anoRateInp.parentElement ? _anoRateInp.parentElement.querySelector('label') : null;
            if (_anoLbl) _anoLbl.textContent = _anoCurr === 'RUB' ? 'Курс EUR/RUB для счёта *' : 'Курс EUR/BYN для счёта *';
        }
        renderAdminNewOrderProducts();
        updateAdminNewOrderTotals();
    }

       function openAdminNewOrderModal(clientIdx = null) {
        if (!clients || clients.length === 0) {
            showNotice('Сначала добавьте хотя бы одного клиента.', 'Нет клиентов', '⚠️');
            return;
        }
        initAdminNewOrderPanel(clientIdx);
        document.getElementById('adminNewOrderModal').style.display = 'flex';
    }

    function closeAdminNewOrderModal() {
        document.getElementById('adminNewOrderModal').style.display = 'none';
    }

       function getAdminOrderSelectedClient() {
        const idx = parseInt(document.getElementById('adminOrderClientSelect')?.value, 10);
        return (!isNaN(idx) && clients[idx]) ? clients[idx] : clients[window.activeClientCardIdx];
    }

    function getAdminOrderCustomRate() {
        const r = parseFloat(document.getElementById('adminOrderDocRate')?.value);
        return (!isNaN(r) && r > 0) ? r : null;
    }

    function getAdminClientPrice(basePriceEurWithVat, clientObj) {
        const discount = clientObj ? (Number(clientObj.discount) || 0) : 0;
        return calcClientPriceBynNoVat(basePriceEurWithVat, discount, getAdminOrderCustomRate());
    }
    function renderAdminNewOrderProducts() {
        const tbody = document.getElementById('adminOrderProductsBody');
        const c = getAdminOrderSelectedClient();
        if (!tbody || !c) return;
        const _anoCurr = getOrderCurrency(c);
        const _anoIcon = getOrderCurrIcon(_anoCurr);
        const tbl = tbody.closest('table');
        if (tbl) {
            tbl.querySelectorAll('thead th').forEach(th => {
                const t = th.textContent.trim();
                if (/^ЦЕНА\s+(BYN|RUB)$/i.test(t)) th.textContent = `ЦЕНА ${_anoCurr}`;
                else if (/^СУММА\s+(BYN|RUB)$/i.test(t)) th.textContent = `СУММА ${_anoCurr}`;
            });
        }
        const theadRow = tbl ? tbl.querySelector('thead tr') : null;
        if (theadRow && theadRow.children.length !== 13) {
            theadRow.innerHTML =
                '<th style="width:36px; text-align:center;">№</th>' +
                '<th style="max-width:250px;">Артикул / Наименование</th>' +
                '<th style="width:46px; text-align:center;">Ед.</th>' +
                '<th style="width:58px; text-align:center;">Уп.</th>' +
                '<th style="width:82px; text-align:center;">Заяв.</th>' +
                '<th style="text-align:center;">Свободно</th>' +
                '<th style="text-align:center;">В пути</th>' +
                '<th style="text-align:right;">Цена EUR</th>' +
                '<th style="text-align:right;">Цена BYN</th>' +
                '<th style="text-align:right;">Сумма BYN</th>' +
                '<th style="text-align:center;">НДС, %</th>' +
                '<th style="text-align:right;">Сумма НДС</th>' +
                '<th style="text-align:right;">Всего с НДС</th>';
        }
        const search = (document.getElementById('adminOrderProdSearch')?.value || '').trim().toLowerCase();
        const allMatches = (products || []).filter(p =>
            String(p.sku || '').toLowerCase().includes(search) || String(p.name || '').toLowerCase().includes(search)
        ).sort((a, b) => String(a.sku || '').localeCompare(String(b.sku || ''), 'ru', { numeric: true, sensitivity: 'base' }));
        const filtered = allMatches.slice(0, 60);
        const moreRow = allMatches.length > 60
            ? `<tr><td colspan="13" style="text-align:center; font-size:12px; color:var(--text-muted); background:#f8fafd; padding:10px;">Показано 60 из ${allMatches.length} найденных позиций — уточните поиск, чтобы увидеть остальные.</td></tr>`
            : (allMatches.length === 0 ? '<tr><td colspan="13" style="text-align:center; font-size:13px; color:var(--text-muted); padding:16px;">Товары не найдены</td></tr>' : '');

        const disc = Number(c.discount) || 0;
        tbody.innerHTML = filtered.map((p, idx) => {
            const avail = Number(getAvailableStock(p.sku)) || 0;
            const u = escapeHtml(p.unit || 'шт.');
            const prices = getAdminNewOrderItemPrices(p, c);
            const qty = adminOrderCart[p.sku] || '';
            const qtyNum = Number(qty) || 0;
            const rowSum = qtyNum > 0 ? +(prices.priceByn * qtyNum).toFixed(2) : 0;
            const _anoVr = getOrderVatRate(c);
            const rowVat = qtyNum > 0 ? +(rowSum * _anoVr).toFixed(2) : 0;
            const rowWithVat = qtyNum > 0 ? +(rowSum + rowVat).toFixed(2) : 0;
            const safeSku = escapeJsStr(p.sku);
            const badge = avail > 0
                ? `<span class="badge badge-green">${avail} ${u}</span>`
                : '<span class="badge crm-badge-indigo">Под заказ</span>';
            const skuKey = String(p.sku || '').trim().toLowerCase();
            const inTransitQty = (supplies || [])
                .filter(s => s && s.status === 'in_transit')
                .reduce((sum, s) => {
                    return sum + (s.items || []).filter(it => String(it.sku || '').trim().toLowerCase() === skuKey).reduce((ss, item) => ss + (Number(item.qty) || 0), 0);
                }, 0);
            const inTransitHtml = inTransitQty > 0
                ? `<span class="badge crm-badge-indigo" style="white-space:nowrap;">🚚 ${inTransitQty}</span>`
                : '<span class="crm-muted">—</span>';
            return '<tr>' +
                `<td style="text-align:center; color:var(--text-muted);">${idx + 1}</td>` +
                `<td style="max-width:250px;">` +
                    `<strong style="display:block; color:#0f172a; font-size:12.5px; line-height:1.25;">${escapeHtml(p.sku)}</strong>` +
                    `<div title="${escapeHtml(p.name)}" style="font-size:11.5px; color:#64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:240px; margin-top:2px; cursor:help;">${escapeHtml(p.name)}</div>` +
                `</td>` +
                `<td class="crm-text-center" style="color:var(--text-muted);">${u}</td>` +
                `<td class="crm-text-center">${formatPackQtyBadge(p)}</td>` +
                `<td class="crm-text-center"><input type="number" class="qty-input" min="0" value="${qty}" placeholder="0" oninput="setAdminOrderQtyLive('${safeSku}', this.value, this)" onchange="setAdminOrderQty('${safeSku}', this.value, this)" onkeydown="handleAdminNewOrderQtyKey(event, '${safeSku}', this)" style="width:70px;"></td>` +
                `<td class="crm-text-center">${badge}</td>` +
                `<td class="crm-text-center">${inTransitHtml}</td>` +
                `<td class="crm-text-right" style="white-space:nowrap;"><input type="number" step="0.001" min="0" value="${prices.eurWithVat.toFixed(3)}" onchange="setAdminOrderItemEur('${safeSku}', this.value, this)" style="width:78px; min-height:30px; padding:3px 6px; text-align:right; color:var(--text-main);"></td>` +
                `<td class="crm-text-right" style="white-space:nowrap;"><input type="number" step="0.001" min="0" value="${prices.priceByn.toFixed(3)}" onchange="setAdminOrderItemByn('${safeSku}', this.value, this)" style="width:82px; min-height:30px; padding:3px 6px; text-align:right; font-weight:700; color:var(--primary);"></td>` +
                `<td class="crm-text-right ano-row-sum" style="font-weight:700; white-space:nowrap;">${rowSum > 0 ? rowSum.toFixed(2) + _anoIcon : '—'}</td>` +
                `<td class="crm-text-center" style="color:var(--text-muted); white-space:nowrap;">${Math.round(_anoVr * 100)}%</td>` +
                `<td class="crm-text-right ano-row-vat" style="color:var(--text-muted); white-space:nowrap;">${rowSum > 0 ? rowVat.toFixed(2) + _anoIcon : '—'}</td>` +
                `<td class="crm-text-right ano-row-total" style="font-weight:700; color:var(--primary); white-space:nowrap;">${rowSum > 0 ? rowWithVat.toFixed(2) + _anoIcon : '—'}</td>` +
            '</tr>';
        }).join('') + moreRow;
    }

    var _adminNewOrderCustomPrices = window._adminNewOrderCustomPrices || (window._adminNewOrderCustomPrices = {});

    function getAdminNewOrderItemPrices(prod, clientObj) {
        if (!prod) return { eurWithVat: 0, priceByn: 0, baseEur: 0 };
        const custom = window._adminNewOrderCustomPrices && window._adminNewOrderCustomPrices[prod.sku];
        if (custom) return custom;
        const disc = clientObj ? (Number(clientObj.discount) || 0) : 0;
        const baseEur = Number(prod.price) || 0;
        const eurWithVat = +(baseEur * (1 - disc / 100)).toFixed(3);
        const priceByn = getAdminClientPrice(baseEur, clientObj);
        return { eurWithVat, priceByn, baseEur };
    }

    function updateAdminNewOrderRowCells(sku, inputEl) {
        const row = inputEl ? inputEl.closest('tr') : null;
        if (!row) return;
        const c = getAdminOrderSelectedClient();
        const prod = (products || []).find(p => p.sku === sku);
        if (!c || !prod) return;
        const prices = getAdminNewOrderItemPrices(prod, c);
        const qtyNum = Number(adminOrderCart[sku]) || 0;
        const rowSum = qtyNum > 0 ? +(prices.priceByn * qtyNum).toFixed(2) : 0;
        const rowVat = qtyNum > 0 ? +(rowSum * 0.20).toFixed(2) : 0;
        const rowWithVat = qtyNum > 0 ? +(rowSum + rowVat).toFixed(2) : 0;
        const sEl = row.querySelector('.ano-row-sum');
        const vEl = row.querySelector('.ano-row-vat');
        const tEl = row.querySelector('.ano-row-total');
        if (sEl) sEl.innerHTML = rowSum > 0 ? rowSum.toFixed(2) + BYN_ICON : '—';
        if (vEl) vEl.innerHTML = rowSum > 0 ? rowVat.toFixed(2) + BYN_ICON : '—';
        if (tEl) tEl.innerHTML = rowSum > 0 ? rowWithVat.toFixed(2) + BYN_ICON : '—';
    }

    function setAdminOrderQtyLive(sku, val, inputEl) {
        const q = parseInt(val, 10) || 0;
        if (q <= 0) delete adminOrderCart[sku];
        else adminOrderCart[sku] = q;
        updateAdminNewOrderRowCells(sku, inputEl);
        updateAdminNewOrderTotals();
    }

    function setAdminOrderItemEur(sku, val, inputEl) {
        const c = getAdminOrderSelectedClient();
        if (!c) return;
        const eurWithVat = Math.max(0, parseFloat(String(val).replace(',', '.')) || 0);
        const rate = getAdminOrderCustomRate() || ((Number(settings.eurRate) || 1) * (1 + (Number(settings.rateMarkup) || 0) / 100));
        const discFactor = 1 - (Number(c.discount) || 0) / 100;
        const priceByn = +((eurWithVat / 1.2) * rate).toFixed(3);
        const baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
        if (!window._adminNewOrderCustomPrices) window._adminNewOrderCustomPrices = {};
        window._adminNewOrderCustomPrices[sku] = { eurWithVat: +eurWithVat.toFixed(2), priceByn, baseEur };
        const row = inputEl ? inputEl.closest('tr') : null;
        if (row) {
            const bynInp = row.querySelector('input[onchange*="setAdminOrderItemByn"]');
            if (bynInp) bynInp.value = priceByn.toFixed(3);
        }
        updateAdminNewOrderRowCells(sku, inputEl);
        updateAdminNewOrderTotals();
    }

    function setAdminOrderItemByn(sku, val, inputEl) {
        const c = getAdminOrderSelectedClient();
        if (!c) return;
        const priceByn = Math.max(0, parseFloat(String(val).replace(',', '.')) || 0);
        const rate = getAdminOrderCustomRate() || ((Number(settings.eurRate) || 1) * (1 + (Number(settings.rateMarkup) || 0) / 100));
        const discFactor = 1 - (Number(c.discount) || 0) / 100;
        const eurWithVat = +((priceByn * 1.2) / rate).toFixed(3);
        const baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
        if (!window._adminNewOrderCustomPrices) window._adminNewOrderCustomPrices = {};
        window._adminNewOrderCustomPrices[sku] = { eurWithVat, priceByn: +priceByn.toFixed(3), baseEur };
        const row = inputEl ? inputEl.closest('tr') : null;
        if (row) {
            const eurInp = row.querySelector('input[onchange*="setAdminOrderItemEur"]');
            if (eurInp) eurInp.value = eurWithVat.toFixed(2);
        }
        updateAdminNewOrderRowCells(sku, inputEl);
        updateAdminNewOrderTotals();
    }

    function setAdminOrderQty(sku, val, inputEl) {
        const prod = products.find(p => p.sku === sku);
        const u = prod ? (prod.unit || 'шт.') : 'шт.';
        const avail = Number(getAvailableStock(sku)) || 0;
        let qty = parseInt(val, 10) || 0;
        if (qty <= 0) {
            delete adminOrderCart[sku];
            if (inputEl) inputEl.value = '';
            updateAdminNewOrderRowCells(sku, inputEl);
            updateAdminNewOrderTotals();
            return;
        }
        if (avail > 0 && qty > avail) {
            showNotice(`На складе доступно только ${avail} ${u} по артикулу ${sku}. Установлено ${avail} ${u}.`, 'Ограничение остатка', '⚠️');
            qty = avail;
            if (inputEl) inputEl.value = avail;
        }
        adminOrderCart[sku] = qty;
        updateAdminNewOrderRowCells(sku, inputEl);
        updateAdminNewOrderTotals();
    }

    function updateAdminNewOrderTotals() {
        const c = getAdminOrderSelectedClient();
        if (!c) return;
        const disc = Number(c.discount) || 0;
        let count = 0, sumNoVat = 0, sumEur = 0;
        for (const [sku, qty] of Object.entries(adminOrderCart)) {
            const prod = products.find(p => p.sku === sku);
            if (!prod) continue;
            count++;
            const _pr = getAdminNewOrderItemPrices(prod, c);
            sumNoVat += _pr.priceByn * qty;
            sumEur += _pr.eurWithVat * qty;
        }
        sumNoVat = +sumNoVat.toFixed(2);
        const _anoTotVr = getOrderVatRate(c);
        const vatSum = +(sumNoVat * _anoTotVr).toFixed(2);
        const totalVat = +(sumNoVat + vatSum).toFixed(2);
        document.getElementById('adminOrderItemsCount').textContent = count;
        const eurEl = document.getElementById('adminOrderSubEur');
        if (eurEl) eurEl.textContent = `${sumEur.toFixed(2)} €`;
        const _anoTotIcon = getOrderCurrIcon(getOrderCurrency(c));
        document.getElementById('adminOrderSubTotal').innerHTML = `${sumNoVat.toFixed(2)}${_anoTotIcon}`;
        const vatEl = document.getElementById('adminOrderVatTotal');
        if (vatEl) vatEl.innerHTML = `${vatSum.toFixed(2)}${_anoTotIcon}`;
        document.getElementById('adminOrderTotalVat').innerHTML = `${totalVat.toFixed(2)}${_anoTotIcon}`;
        document.getElementById('adminCreateOrderBtn').disabled = count === 0;
    }

    function submitAdminNewOrder() {
        const c = getAdminOrderSelectedClient();
        if (!c) return;
        const isPrepay = document.getElementById('adminOrderPayTerm').value === 'prepay';
        const payText = isPrepay ? 'Предоплата 100%' : `Отсрочка ${c.delayDays} дн.`;
        const delivText = document.getElementById('adminOrderDelivTerm').value === 'pickup' ? 'Самовывоз' : 'Доставка поставщиком';
        const adminNote = (document.getElementById('adminOrderNoteInput')?.value || '').trim();
        const customRate = getAdminOrderCustomRate();

        const manualInvDateIso = String(document.getElementById('adminNewInvDate')?.value || _todayIsoDate()).trim();
        const manualInvDate = _isoDateToRu(manualInvDateIso);
        const targetInvYear = getInvoiceYearFromDate(manualInvDateIso);
        const manualInvRaw = String(document.getElementById('adminNewInvNum')?.value || '').trim();
        let invoiceNum = manualInvRaw || String(getNextInvoiceNumForDate(manualInvDateIso));
        if (/^\d+$/.test(invoiceNum)) {
            const numVal = parseInt(invoiceNum, 10);
            invoiceNum = numVal;
            const curYear = new Date().getFullYear();
            const storedYear = parseInt(localStorage.getItem('b2b_invoice_num_year') || '', 10);
            const storedNum = parseInt(localStorage.getItem('b2b_invoice_num') || '', 10) || 0;
            if (targetInvYear === curYear && (storedYear !== curYear || numVal > storedNum)) {
                safeStorageSetRaw('b2b_invoice_num', String(numVal));
                safeStorageSetRaw('b2b_invoice_num_year', String(curYear));
            }
        }

        const orderItems = new Array();
        let sumNoVat = 0, totalPreorderUnits = 0;
        const term = settings.preorderTerm || '10–14 раб. дн.';

        for (const [sku, qty] of Object.entries(adminOrderCart)) {
            const prod = products.find(p => p.sku === sku);
            if (!prod) continue;
            const avail = Number(getAvailableStock(sku)) || 0;
            const stockQty = Math.min(qty, avail);
            const preorderQty = Math.max(0, qty - avail);
            totalPreorderUnits += preorderQty;
            const _pr = getAdminNewOrderItemPrices(prod, c);
            const price = _pr.priceByn;
            sumNoVat += price * qty;
            orderItems.push({
                sku: prod.sku, name: prod.name, reqQty: qty, qty,
                stockQty, preorderQty, unit: prod.unit || 'шт.',
                baseEur: _pr.baseEur, price
            });
        }

        const _anoSubVr = getOrderVatRate(c);
        const totalWithVat = +((+sumNoVat.toFixed(2)) * (1 + _anoSubVr)).toFixed(2);
        const hours = settings.reserveHours ?? 48;
        const newOrder = {
            id: Date.now(), invoiceNum,
            date: manualInvDate || new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            clientId: c.id,
            currency: getOrderCurrency(c),
            vatRate: _anoSubVr,
            totalWithoutVat: +sumNoVat.toFixed(2),
            clientName: c.name, items: orderItems, totalWithVat,
            paymentTermText: payText, deliveryTermText: delivText,
            docRate: customRate, docDiscount: Number(c.discount) || 0,
            adminNote: adminNote,
            hasPreorder: totalPreorderUnits > 0, preorderTerm: term,
            isShipped: false, stockDeducted: false,
            status: 'reserved', expiresAt: Date.now() + hours * 3600 * 1000
        };

        orders.unshift(newOrder);
        safeStorageSet('b2b_orders', orders);
        adminOrderCart = {};
        closeAdminNewOrderModal();
        renderOrdersTable();
        if (typeof renderClientCard === 'function') renderClientCard();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice(`Счет № ${invoiceNum} на сумму ${totalWithVat.toFixed(2)} BYN успешно создан для клиента «${c.name}»!`, 'Счёт выставлен', '✅');
    }









    function exportClientReconciliationExcel(clientIdx) {
        if (!requireXlsx()) return;
        const c = clients[clientIdx];
        if (!c) return;
        const rows = [
            ['АКТ СВЕРКИ ВЗАИМОРАСЧЕТОВ'],
            [`Поставщик: ${settings.companyName || ''}`],
            [`Покупатель: ${c.name} ${c.unp ? '(УНП ' + c.unp + ')' : ''}`],
            [`Дата формирования: ${new Date().toLocaleDateString('ru-RU')}`],
            [''],
            ['Дата', 'Документ / Операция', '№ Счета / п/п', 'Приход (Оплаты, BYN)', 'Расход (Отгрузки / Возвраты, BYN)']
        ];

        const ledger = buildClientLedger(c);
        const prihod = ledger.prihod;
        const rashod = ledger.rashod;
        const saldo = ledger.saldo;

        ledger.ops
            .slice()
            .sort((a, b) => a.sortId - b.sortId)
            .forEach(item => {
                if (item.kind === 'shipment') {
                    const o = item.order;
                    rows.push([o.shippedAt || o.date, `Отгрузка (ТТН: ${o.ttnNumber || 'б/н'})`, `№ ${o.invoiceNum}`, '', item.amount]);
                } else if (item.kind === 'order_pay') {
                    const o = item.order;
                    const p = item.payment;
                    rows.push([p.date || o.date, o.status === 'deleted' ? 'Оплата по аннулир. счёту' : (p.note || 'Оплата по счёту'), `№ ${o.invoiceNum}${p.docNum ? ' (' + p.docNum + ')' : ''}`, item.amount, '']);
                } else if (item.kind === 'order_pay_legacy') {
                    const o = item.order;
                    rows.push([o.date, 'Оплата по счёту', `№ ${o.invoiceNum}`, item.amount, '']);
                } else if (item.kind === 'direct_pay') {
                    const dp = item.payment;
                    rows.push([dp.date || '', dp.note || 'Предоплата по договору', dp.docNum || 'п/п', item.amount, '']);
                } else if (item.kind === 'refund') {
                    const r = item.refund;
                    rows.push([r.date || '', r.note || 'Возврат переплаты клиенту', 'Возвр.', '', item.amount]);
                }
            });

        rows.push(['ИТОГО ОБОРОТЫ:', '', '', prihod, rashod]);
        rows.push([
            saldo >= 0 ? 'САЛЬДО (Переплата клиента):' : 'САЛЬДО (Задолженность клиента):',
            '', '',
            saldo >= 0 ? Math.abs(saldo) : '',
            saldo < 0 ? Math.abs(saldo) : ''
        ]);

        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 18 }, { wch: 34 }, { wch: 18 }, { wch: 24 }, { wch: 28 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Акт сверки');
        XLSX.writeFile(wb, `Sverka_${c.name.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_')}.xlsx`);
    }
             function initAdminPaymentPanel(clientIdx = null) {
        if (!clients || clients.length === 0) return;
        const clientSel = document.getElementById('adminPayClientSelect');
        if (!clientSel) return;

        clientSel.innerHTML = clients.map((c, idx) => `<option value="${idx}">${c.name}${c.unp ? ` (УНП ${c.unp})` : ''}</option>`).join('');
        if (clientIdx !== null && clientIdx !== undefined && clients[clientIdx]) {
            clientSel.value = String(clientIdx);
        } else if (!clientSel.value) {
            clientSel.value = '0';
        }

        const nowStr = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        _upgradeDateInputsToCalendar(); document.getElementById('adminPayDate').value = _todayIsoDate();
        const _admPayMethodEl = document.getElementById('adminPayMethod');
        if (_admPayMethodEl) _admPayMethodEl.dataset.pendingReset = '1';
        document.getElementById('adminPayDocNum').value = '';
        document.getElementById('adminPayNote').value = '';

        onAdminPayClientChange();
    }

       function openAdminPaymentModal(clientIdx = null) {
        if (!clients || clients.length === 0) {
            showNotice('Сначала добавьте хотя бы одного клиента.', 'Нет клиентов', '⚠️');
            return;
        }
        initAdminPaymentPanel(clientIdx);
        document.getElementById('adminPaymentModal').style.display = 'flex';
        setTimeout(() => document.getElementById('adminPayAmount')?.focus(), 80);
    }

    function closeAdminPaymentModal() {
        document.getElementById('adminPaymentModal').style.display = 'none';
    }



    function getClientFreeAdvance(c) {
        if (!c) return 0;
        const freeAdvance = Array.isArray(c.directPayments)
            ? c.directPayments.reduce((s, dp) => s + Math.max(0, Number(dp.amount) || 0), 0)
            : 0;
        const alreadyRefunded = Array.isArray(c.refundHistory)
            ? c.refundHistory.reduce((s, r) => s + Math.max(0, Number(r.amount) || 0), 0)
            : 0;
        return Math.max(0, +(freeAdvance - alreadyRefunded).toFixed(2));
    }

    function getClientUnpaidOrdersForAllocation(c) {
        if (!c) return [];
        const now = Date.now();
        const clientOrders = orders.filter(o => isOrderForClient(o, c));
        const list = [];
        clientOrders.forEach(o => {
            if (o.status === 'deleted' || o.status === 'cancelled') return;
            const info = getOrderPaidInfo(o);
            if (info.left <= 0.009) return;
            if (o.isShipped) {
                list.push({
                    order: o,
                    total: info.total,
                    paid: info.paid,
                    left: info.left,
                    priority: 1,
                    sortTs: parseRuDateToTs(o.shippedAt || o.date, o.id)
                });
            } else if (o.expiresAt > now || isPurePreorderOrder(o) || info.paid > 0) {
                list.push({
                    order: o,
                    total: info.total,
                    paid: info.paid,
                    left: info.left,
                    priority: 2,
                    sortTs: parseRuDateToTs(o.date, o.id)
                });
            }
        });
        list.sort((a, b) => (a.priority - b.priority) || (a.sortTs - b.sortTs) || (a.order.id - b.order.id));
        return list;
    }

    function applyPaymentToOrder(order, amount, meta) {
        const payVal = +Number(amount).toFixed(2);
        if (!order || payVal <= 0.009) return { applied: 0, becameFull: false };
        if (!Array.isArray(order.payments)) order.payments = [];
        order.payments.push({
            amount: payVal,
            date: meta.date,
            docNum: meta.docNum || 'п/п',
            method: meta.method || 'Безнал (р/с)',
            accountId: meta.accountId || '',
            currency: meta.currency || '',
            note: meta.note || ''
        });
        const info = getOrderPaidInfo(order);
        order.paidAmount = info.paid;
        let becameFull = false;
        if (info.isFull) {
            becameFull = order.status !== 'paid';
            if (order.isShipped) deductOrderStockOnce(order);
            order.status = 'paid';
            if (!order.isShipped) order.paidAt = meta.date;
        }
        return { applied: payVal, becameFull, left: info.left };
    }

    function ensureAdminPaymentAllocationUI() {
        if (document.getElementById('adminPayAllocWrap')) return;
        const docNumEl = document.getElementById('adminPayDocNum');
        if (!docNumEl || !docNumEl.parentElement || !docNumEl.parentElement.parentElement) return;
        const grid = docNumEl.parentElement.parentElement;
        const wrap = document.createElement('div');
        wrap.id = 'adminPayAllocWrap';
        wrap.style.gridColumn = '1 / -1';
        wrap.innerHTML =
            '<label>Распределение оплаты</label>' +
            '<select id="adminPayAllocMode" onchange="onAdminPayAllocChange()">' +
                '<option value="fifo">Автоматически закрывать неоплаченные (FIFO)</option>' +
                '<option value="order">Конкретный счёт / накладная</option>' +
                '<option value="advance">Без привязки (в свободный аванс)</option>' +
            '</select>' +
            '<div id="adminPayOrderSelectWrap" style="display:none; margin-top:8px;">' +
                '<label class="crm-fs-12">Выберите счёт или накладную</label>' +
                '<select id="adminPayOrderSelect" onchange="onAdminPayOrderChange()"></select>' +
            '</div>';
        grid.appendChild(wrap);
    }

    function updateAdminPayOrderHint() {
        const hintEl = document.getElementById('adminPayOrderHint');
        if (!hintEl) return;
        const idx = parseInt(document.getElementById('adminPayClientSelect')?.value, 10);
        const c = clients[idx];
        if (!c) return;
        const mode = document.getElementById('adminPayAllocMode')?.value || 'fifo';
        const unpaid = getClientUnpaidOrdersForAllocation(c);

        if (mode === 'advance') {
            hintEl.textContent = 'Вся сумма зачислится в свободный аванс клиента (неоплаченные счета останутся открытыми до зачёта).';
        } else if (mode === 'order') {
            const ordId = parseInt(document.getElementById('adminPayOrderSelect')?.value, 10);
            const target = unpaid.find(u => u.order.id === ordId);
            if (target) {
                hintEl.textContent = `Оплата пойдёт на ${target.order.isShipped ? 'накладную' : 'счёт'} № ${target.order.invoiceNum} (остаток ${target.left.toFixed(2)} BYN). Излишек — в свободный аванс.`;
            } else {
                hintEl.textContent = 'Неоплаченных счетов нет — вся сумма пойдёт в свободный аванс.';
            }
        } else {
            if (unpaid.length > 0) {
                const totalUnpaid = unpaid.reduce((s, u) => s + u.left, 0);
                hintEl.textContent = `Сначала закроются неоплаченные накладные, затем счета (всего ${unpaid.length} шт. на ${totalUnpaid.toFixed(2)} BYN). Остаток — в свободный аванс.`;
            } else {
                hintEl.textContent = 'У клиента нет неоплаченных счетов — сумма зачислится в свободный аванс.';
            }
        }
    }

    function onAdminPayAllocChange() {
        const mode = document.getElementById('adminPayAllocMode')?.value || 'fifo';
        const ordWrap = document.getElementById('adminPayOrderSelectWrap');
        if (ordWrap) ordWrap.style.display = mode === 'order' ? 'block' : 'none';
        updateAdminPayOrderHint();
    }

    function onAdminPayClientChange() {
        ensureAdminPaymentAllocationUI();
        const idx = parseInt(document.getElementById('adminPayClientSelect').value, 10);
        const c = clients[idx];
        if (!c) return;

        const cCurr = (c.currency && ['BYN', 'RUB', 'EUR'].includes(c.currency)) ? c.currency : 'BYN';
        const amtInpEl = document.getElementById('adminPayAmount');
        const amtLblEl = amtInpEl && amtInpEl.parentElement ? amtInpEl.parentElement.querySelector('label') : null;
        if (amtLblEl) amtLblEl.textContent = `Сумма оплаты (${cCurr}) *`;

        const admMethodSel = document.getElementById('adminPayMethod');
        if (admMethodSel) {
            const finState = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
            const accs = Array.isArray(finState.accounts) ? finState.accounts : [];
            const defaultAccId = typeof _finFindAccountIdByCurrency === 'function' && accs.length
                ? _finFindAccountIdByCurrency(accs, cCurr)
                : '';
            admMethodSel.innerHTML = accs.map(a =>
                `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${escapeHtml(a.currency)})</option>`
            ).join('') + '<option value="Взаимозачёт">Взаимозачёт</option>';
            admMethodSel.value = defaultAccId || (accs[0] ? accs[0].id : 'Взаимозачёт');
            delete admMethodSel.dataset.pendingReset;
        }

        const saldo = getClientRealSaldo(c);
        const debtVal = saldo < -0.009 ? Math.abs(saldo) : 0;
        const advanceBal = saldo > 0.009 ? saldo : 0;
        const unpaid = getClientUnpaidOrdersForAllocation(c);
        const freeAdv = getClientFreeAdvance(c);

        const summaryEl = document.getElementById('adminPayClientSummary');
        if (summaryEl) {
            summaryEl.innerHTML =
                `<span>Долг клиента: <strong style="color:${debtVal > 0 ? 'var(--danger)' : 'var(--text-muted)'};">${debtVal.toFixed(2)}${BYN_ICON}</strong></span>` +
                `<span>Переплата (аванс): <strong style="color:${advanceBal > 0 ? 'var(--success)' : 'var(--text-muted)'};">${advanceBal.toFixed(2)}${BYN_ICON}</strong></span>` +
                `<span>Свободный аванс: <strong style="color:${freeAdv > 0 ? 'var(--primary)' : 'var(--text-muted)'};">${freeAdv.toFixed(2)}${BYN_ICON}</strong></span>` +
                `<span>Неоплач.: <strong>${unpaid.length} док.</strong></span>` +
                `<span>Отсрочка: <strong>${c.delayDays || 0} дн.</strong></span>`;
        }

        const ordSel = document.getElementById('adminPayOrderSelect');
        if (ordSel) {
            if (unpaid.length === 0) {
                ordSel.innerHTML = '<option value="">Нет неоплаченных счетов / накладных</option>';
            } else {
                ordSel.innerHTML = unpaid.map(u => {
                    const kind = u.order.isShipped ? 'Накл.' : 'Счёт';
                    return `<option value="${u.order.id}">${kind} № ${escapeHtml(u.order.invoiceNum)} от ${escapeHtml(u.order.date)} — ост. ${u.left.toFixed(2)} BYN (из ${u.total.toFixed(2)})</option>`;
                }).join('');
            }
        }

        const modeSel = document.getElementById('adminPayAllocMode');
        if (modeSel) {
            modeSel.value = unpaid.length > 0 ? 'fifo' : 'advance';
        }
        onAdminPayAllocChange();

        const amtInp = document.getElementById('adminPayAmount');
        if (amtInp) {
            if (debtVal > 0) amtInp.value = debtVal.toFixed(2);
            else if (unpaid.length > 0) amtInp.value = unpaid[0].left.toFixed(2);
            else amtInp.value = '';
        }
    }

    function onAdminPayOrderChange() {
        const idx = parseInt(document.getElementById('adminPayClientSelect')?.value, 10);
        const c = clients[idx];
        const ordId = parseInt(document.getElementById('adminPayOrderSelect')?.value, 10);
        if (c && ordId) {
            const target = getClientUnpaidOrdersForAllocation(c).find(u => u.order.id === ordId);
            const amtInp = document.getElementById('adminPayAmount');
            if (target && amtInp) amtInp.value = target.left.toFixed(2);
        }
        updateAdminPayOrderHint();
    }

    function submitAdminPayment() {
        const idx = parseInt(document.getElementById('adminPayClientSelect').value, 10);
        const c = clients[idx];
        if (!c) return;

        const rawAmount = parseFloat(String(document.getElementById('adminPayAmount').value).replace(',', '.'));
        if (isNaN(rawAmount) || rawAmount <= 0) {
            showNotice('Укажите сумму платежа больше 0.', 'Ошибка суммы', '⚠️');
            return;
        }

        const paySum = +rawAmount.toFixed(2);
        const payMethodRaw = document.getElementById('adminPayMethod').value || 'Взаимозачёт';
        const finState = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
        const selectedAcc = (finState.accounts || []).find(a => a.id === payMethodRaw) || null;
        const payMethod = selectedAcc ? `${selectedAcc.name} (${selectedAcc.currency})` : payMethodRaw;
        const selectedAccountId = selectedAcc ? selectedAcc.id : '';
        const payCurr = selectedAcc ? selectedAcc.currency : ((c.currency && ['BYN', 'RUB', 'EUR'].includes(c.currency)) ? c.currency : 'BYN');
        const rawDocNum = (document.getElementById('adminPayDocNum').value || '').trim();
        const docNum = rawDocNum || (payMethodRaw === 'Взаимозачёт' ? 'Акт' : 'п/п');
        const customNote = (document.getElementById('adminPayNote').value || '').trim();
        const dateStr = _anyDateToRu(document.getElementById('adminPayDate').value || '') ||
            new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        const allocMode = document.getElementById('adminPayAllocMode')?.value || 'fifo';

        let remaining = paySum;
        let touchedOrders = false;
        const allocatedParts = [];

        if (allocMode === 'fifo') {
            const unpaid = getClientUnpaidOrdersForAllocation(c);
            for (const item of unpaid) {
                if (remaining <= 0.009) break;
                const take = +Math.min(remaining, item.left).toFixed(2);
                const note = customNote ? `${payMethod}: ${customNote}` : `${payMethod}: Автозачёт`;
                applyPaymentToOrder(item.order, take, { date: dateStr, docNum, method: payMethod, accountId: selectedAccountId, currency: payCurr, note });
                allocatedParts.push(`№${item.order.invoiceNum} (${take.toFixed(2)} ${payCurr})`);
                remaining = +(remaining - take).toFixed(2);
                touchedOrders = true;
            }
        } else if (allocMode === 'order') {
            const ordId = parseInt(document.getElementById('adminPayOrderSelect')?.value, 10);
            const target = getClientUnpaidOrdersForAllocation(c).find(u => u.order.id === ordId);
            if (target && target.left > 0.009) {
                const take = +Math.min(remaining, target.left).toFixed(2);
                const note = customNote ? `${payMethod}: ${customNote}` : `${payMethod}: Оплата`;
                applyPaymentToOrder(target.order, take, { date: dateStr, docNum, method: payMethod, accountId: selectedAccountId, currency: payCurr, note });
                allocatedParts.push(`№${target.order.invoiceNum} (${take.toFixed(2)} ${payCurr})`);
                remaining = +(remaining - take).toFixed(2);
                touchedOrders = true;
            }
        }

        if (remaining > 0.009) {
            if (!Array.isArray(c.directPayments)) c.directPayments = [];
            c.directPayments.push({
                createdAt: Date.now(),
                date: dateStr,
                amount: remaining,
                docNum: docNum,
                accountId: selectedAccountId,
                method: payMethod,
                currency: payCurr,
                note: customNote
                    ? `${payMethod}: ${customNote}${allocatedParts.length ? ' (остаток в аванс)' : ''}`
                    : `${payMethod}: ${allocatedParts.length ? 'Остаток в аванс' : 'Оплата / аванс'}`
            });
        }

        if (touchedOrders) safeStorageSet('b2b_orders', orders);
        syncClientBalance(c);
        safeStorageSet('b2b_clients', clients);

        closeAdminPaymentModal();
        renderOrdersTable();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (window.crmUpdateStats) window.crmUpdateStats();
        if (window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined && typeof renderClientCard === 'function') {
            renderClientCard();
        }

        const msgParts = [];
        if (allocatedParts.length) msgParts.push(`Закрыто по документам: ${allocatedParts.join(', ')}.`);
        if (remaining > 0.009) msgParts.push(`В свободный аванс: ${remaining.toFixed(2)} ${payCurr}.`);
        showNotice(`Оплата от «${c.name}» на сумму ${paySum.toFixed(2)} ${payCurr} проведена. ${msgParts.join(' ')}`, 'Платёж зачислен', '✅');
    }

    async function applyClientAdvanceToUnpaid(idx) {
        const c = clients[idx];
        if (!c) return;
        const freeAdv = getClientFreeAdvance(c);
        const unpaid = getClientUnpaidOrdersForAllocation(c);
        if (freeAdv <= 0.009 || unpaid.length === 0) {
            showNotice('Нет свободного аванса или неоплаченных счетов для зачёта.', 'Нечего зачесть', 'ℹ️');
            return;
        }
        const totalUnpaid = +unpaid.reduce((s, u) => s + u.left, 0).toFixed(2);
        const toApply = +Math.min(freeAdv, totalUnpaid).toFixed(2);

        const ok = await showConfirm(
            `Зачесть ${toApply.toFixed(2)} BYN из свободного аванса клиента «${c.name}» в счёт закрытия неоплаченных документов (${unpaid.length} шт., накладные в приоритете)? Общее сальдо клиента не изменится.`,
            'Зачёт аванса',
            '✅'
        );
        if (!ok) return;

        // Вычитаем сумму из directPayments (от самых старых положительных записей)
        let toDeduct = toApply;
        const srcDocNums = [];
        if (Array.isArray(c.directPayments)) {
            c.directPayments.sort((a, b) => (a.createdAt || parseRuDateToTs(a.date, 0)) - (b.createdAt || parseRuDateToTs(b.date, 0)));
            for (let i = 0; i < c.directPayments.length && toDeduct > 0.009; i++) {
                const dp = c.directPayments[i];
                const amt = +(Number(dp.amount) || 0).toFixed(2);
                if (amt <= 0.009) continue;
                const take = +Math.min(toDeduct, amt).toFixed(2);
                dp.amount = +(amt - take).toFixed(2);
                if (dp.docNum && !srcDocNums.includes(dp.docNum)) srcDocNums.push(dp.docNum);
                toDeduct = +(toDeduct - take).toFixed(2);
            }
            c.directPayments = c.directPayments.filter(dp => (Number(dp.amount) || 0) > 0.009);
        }

        // Распределяем реально перенесённую сумму по неоплаченным заказам (FIFO)
        const actuallyMoved = +(toApply - toDeduct).toFixed(2);
        let remaining = actuallyMoved;
        const nowStr = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        const docLabel = srcDocNums.length ? srcDocNums.join(', ') : 'Аванс';
        const closedParts = [];

        for (const item of unpaid) {
            if (remaining <= 0.009) break;
            const take = +Math.min(remaining, item.left).toFixed(2);
            applyPaymentToOrder(item.order, take, {
                date: nowStr,
                docNum: docLabel,
                method: 'Взаимозачёт',
                note: 'Перенос из свободного аванса'
            });
            closedParts.push(`№${item.order.invoiceNum} (${take.toFixed(2)} BYN)`);
            remaining = +(remaining - take).toFixed(2);
        }

        // На случай погрешности округления возвращаем остаток обратно в аванс
        if (remaining > 0.009) {
            if (!Array.isArray(c.directPayments)) c.directPayments = [];
            c.directPayments.push({
                createdAt: Date.now(),
                date: nowStr,
                amount: remaining,
                docNum: docLabel,
                note: 'Остаток свободного аванса'
            });
        }

        safeStorageSet('b2b_orders', orders);
        syncClientBalance(c);
        safeStorageSet('b2b_clients', clients);

        renderOrdersTable();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (window.crmUpdateStats) window.crmUpdateStats();
        if (window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined && typeof renderClientCard === 'function') {
            renderClientCard();
        }
        showNotice(`Зачтено ${actuallyMoved.toFixed(2)} BYN из аванса по документам: ${closedParts.join(', ')}.`, 'Аванс зачтён', '✅');
    }

    function ensureEditPayAccountSelect(defaultAccountId, fallbackCurr) {
        const noteEl = document.getElementById('editPayNote');
        if (!noteEl) return null;
        let wrap = document.getElementById('editPayAccountWrap');
        if (!wrap) {
            wrap = document.createElement('div');
            wrap.className = 'form-group';
            wrap.id = 'editPayAccountWrap';
            wrap.style.marginTop = '8px';
            wrap.innerHTML = '<label for="editPayAccountSelect">Счёт / способ оплаты</label><select id="editPayAccountSelect"></select>';
            const grid = noteEl.closest('.grid-2');
            if (grid && grid.parentElement) {
                grid.parentElement.insertBefore(wrap, grid.nextSibling);
            }
        }
        const sel = document.getElementById('editPayAccountSelect');
        if (sel) {
            const fs = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
            const accs = Array.isArray(fs.accounts) ? fs.accounts : [];
            sel.innerHTML = accs.map(a =>
                `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${escapeHtml(a.currency)})</option>`
            ).join('') + '<option value="Взаимозачёт">Взаимозачёт</option>';
            if (defaultAccountId && (accs.some(a => a.id === defaultAccountId) || defaultAccountId === 'Взаимозачёт')) {
                sel.value = defaultAccountId;
            } else if (typeof _finFindAccountIdByCurrency === 'function' && accs.length) {
                sel.value = _finFindAccountIdByCurrency(accs, fallbackCurr || 'BYN');
            }
        }
        return sel;
    }

    function openEditPaymentModal(orderId, paymentIdx) {
        const order = orders.find(o => o.id === orderId);


        if (!order) return;

        if (paymentIdx === -1) {
            order.payments = [{
                date: order.date,
                amount: +(Number(order.totalWithVat) || 0).toFixed(2),
                docNum: 'п/п',
                note: 'Оплата по счёту'
            }];
            paymentIdx = 0;
        }

        const p = order.payments && order.payments[paymentIdx];
        if (!p) return;

        editingPaymentCtx = { mode: 'order', orderId: order.id, paymentIdx };
        const __epAllocHide = document.getElementById('editPayAllocSection'); if (__epAllocHide) { __epAllocHide.style.display = 'none'; __epAllocHide.innerHTML = ''; }
        document.getElementById('editPayOrderTitle').textContent = `по счёту № ${order.invoiceNum}`;
        document.getElementById('editPayAmount').value = Number(p.amount).toFixed(2);
        _upgradeDateInputsToCalendar(); document.getElementById('editPayDate').value = _ruDateToIso(p.date || '') || _todayIsoDate();
        document.getElementById('editPayDocNum').value = p.docNum || 'п/п';
        document.getElementById('editPayNote').value = p.note || '';
        const _epClient = findClientForOrder(order);
        const _epCurr = p.currency || order.currency || (_epClient && ['BYN', 'RUB', 'EUR'].includes(_epClient.currency) ? _epClient.currency : 'BYN');
        const _epAmtLbl = document.getElementById('editPayAmount')?.parentElement?.querySelector('label');
        if (_epAmtLbl) _epAmtLbl.textContent = `Сумма оплаты (${_epCurr}) *`;
        ensureEditPayAccountSelect(p.accountId || '', _epCurr);
        const _epModal = document.getElementById('editPaymentModal');
        const _epContent = _epModal ? _epModal.querySelector('.modal-content') : null;
        if (_epContent) {
            let _epStrip = document.getElementById('editPayInfoStrip');
            if (!_epStrip) {
                _epStrip = document.createElement('div');
                _epStrip.id = 'editPayInfoStrip';
                _epStrip.style.cssText = 'display:grid; grid-template-columns:repeat(4,1fr); gap:10px; background:#f8fafd; border:1px solid #e2e8f0; border-radius:10px; padding:12px 14px; margin-bottom:16px; font-size:12.5px;';
                const _hdr = _epContent.querySelector('h3')?.parentElement;
                if (_hdr && _hdr.parentNode) _hdr.parentNode.insertBefore(_epStrip, _hdr.nextSibling);
            }
            const _pi = getOrderPaidInfo(order);
            _epStrip.innerHTML =
                `<div><div style="color:#64748b; font-size:11px;">Покупатель</div><strong style="color:#0f172a;">${escapeHtml(order.clientName || '—')}</strong></div>` +
                `<div><div style="color:#64748b; font-size:11px;">Всего по счёту</div><strong>${_pi.total.toFixed(2)}${BYN_ICON}</strong></div>` +
                `<div><div style="color:#64748b; font-size:11px;">Всего оплачено</div><strong style="color:#059669;">${_pi.paid.toFixed(2)}${BYN_ICON}</strong></div>` +
                `<div><div style="color:#64748b; font-size:11px;">Остаток долга</div><strong style="color:${_pi.left > 0.009 ? '#dc2626' : '#059669'};">${_pi.left.toFixed(2)}${BYN_ICON}</strong></div>`;
        }
        _epModal.style.display = 'flex';
    }

    function updateEditPayModalHeader(stripHtml, amountCurr, accountId) {
        const _epModal = document.getElementById('editPaymentModal');
        const _epContent = _epModal ? _epModal.querySelector('.modal-content') : null;
        if (_epContent) {
            let _epStrip = document.getElementById('editPayInfoStrip');
            if (!_epStrip) {
                _epStrip = document.createElement('div');
                _epStrip.id = 'editPayInfoStrip';
                _epStrip.style.cssText = 'display:grid; grid-template-columns:repeat(4,1fr); gap:10px; background:#f8fafd; border:1px solid #e2e8f0; border-radius:10px; padding:12px 14px; margin-bottom:16px; font-size:12.5px;';
                const _hdr = _epContent.querySelector('h3')?.parentElement;
                if (_hdr && _hdr.parentElement) _hdr.parentElement.insertBefore(_epStrip, _hdr.nextSibling);
            }
            _epStrip.innerHTML = stripHtml || '';
        }
        const amtInp = document.getElementById('editPayAmount');
        const amtLbl = amtInp && amtInp.parentElement ? amtInp.parentElement.querySelector('label') : null;
        if (amtLbl) amtLbl.textContent = `Сумма оплаты (${amountCurr || 'BYN'}) *`;
        if (typeof ensureEditPayAccountSelect === 'function') {
            ensureEditPayAccountSelect(accountId || '', amountCurr || 'BYN');
        }
    }

    function _ensureEditPayAllocContainer() {
        let box = document.getElementById('editPayAllocSection');
        if (box) return box;
        const accSel = document.getElementById('editPayAccountSelect');
        const anchorEl = accSel ? (accSel.closest('div') || accSel.parentElement) : null;
        if (!anchorEl || !anchorEl.parentElement) return null;
        box = document.createElement('div');
        box.id = 'editPayAllocSection';
        box.style.cssText = 'display:none; margin-top:12px; padding:12px; background:#f8fafd; border:1px solid #cbd5e1; border-radius:10px;';
        anchorEl.parentElement.insertBefore(box, anchorEl.nextSibling);
        return box;
    }

    function _renderEditPayAllocSection(c, dp, curr) {
        const box = _ensureEditPayAllocContainer();
        if (!box) return;
        const amtEl = document.getElementById('editPayAmount');
        if (amtEl && !amtEl.dataset.allocWired) {
            amtEl.addEventListener('input', () => updateEditPayAllocSummary());
            amtEl.dataset.allocWired = '1';
        }
        const unpaid = (typeof getClientUnpaidOrdersForAllocation === 'function')
            ? getClientUnpaidOrdersForAllocation(c)
            : [];
        if (unpaid.length === 0) {
            box.style.display = 'block';
            box.innerHTML =
                '<div style="font-size:12.5px; font-weight:700; color:#1e293b; margin-bottom:4px;">Разнести оплату по счетам</div>' +
                '<div style="font-size:12px; color:#64748b;">У клиента нет неоплаченных счетов или накладных — вся сумма останется в свободном авансе.</div>';
            return;
        }
        const rowsHtml = unpaid.map(u => {
            const o = u.order;
            const kind = o.isShipped ? 'Накл.' : 'Счёт';
            const left = +Number(u.left || 0).toFixed(2);
            const total = +Number(o.totalWithVat || 0).toFixed(2);
            const ordCurr = (typeof getOrderCurrency === 'function') ? getOrderCurrency(o) : (curr || 'BYN');
            return `<div style="display:flex; align-items:center; gap:8px; padding:6px 8px; background:#fff; border:1px solid #e2e8f0; border-radius:8px; font-size:12px;">` +
                `<input type="checkbox" class="ep-alloc-chk" data-order-id="${o.id}" onchange="onEditPayAllocCheck(this)" style="width:16px; height:16px; min-width:16px; min-height:16px; max-width:16px; max-height:16px; flex:0 0 16px; accent-color:#9b6f5c; margin:0; cursor:pointer;">` +
                `<div style="flex:1; min-width:0;">` +
                    `<strong>${kind} № ${escapeHtml(String(o.invoiceNum))}</strong> <span style="color:#64748b;">от ${escapeHtml(String(o.date || '').split(',')[0])}</span>` +
                    `<div style="font-size:11px; color:#64748b;">Сумма: ${total.toFixed(2)} ${escapeHtml(ordCurr)} • Остаток: <strong style="color:#dc2626;">${left.toFixed(2)} ${escapeHtml(ordCurr)}</strong></div>` +
                `</div>` +
                `<input type="number" step="0.01" min="0" max="${left.toFixed(2)}" class="ep-alloc-inp" data-order-id="${o.id}" data-max="${left.toFixed(2)}" placeholder="0.00" oninput="updateEditPayAllocSummary()" style="width:96px; min-height:30px; padding:3px 6px; text-align:right; font-weight:700; font-size:12.5px; border:1px solid #cbd5e1; border-radius:6px; box-sizing:border-box;">` +
            `</div>`;
        }).join('');

        box.style.display = 'block';
        box.innerHTML =
            `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">` +
                `<div style="font-size:12.5px; font-weight:700; color:#1e293b;">Разнести оплату по счетам / накладным</div>` +
                `<button type="button" class="btn btn-outline" onclick="autoFillEditPayAllocFifo()" style="padding:3px 10px; font-size:11.5px; font-weight:600;">⚡ Авто (FIFO)</button>` +
            `</div>` +
            `<div style="display:flex; flex-direction:column; gap:6px; max-height:190px; overflow-y:auto;">${rowsHtml}</div>` +
            `<div id="editPayAllocSummary" style="margin-top:8px; font-size:12px; color:#475569; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;"></div>`;
        updateEditPayAllocSummary();
    }

    function _getEditPayAllocValues() {
        const box = document.getElementById('editPayAllocSection');
        if (!box || box.style.display === 'none') return [];
        const out = [];
        box.querySelectorAll('.ep-alloc-inp').forEach(inp => {
            const val = parseFloat(String(inp.value || '').replace(',', '.')) || 0;
            if (val > 0) {
                out.push({
                    orderId: parseInt(inp.dataset.orderId, 10),
                    amount: +val.toFixed(2),
                    max: +(parseFloat(inp.dataset.max) || 0).toFixed(2)
                });
            }
        });
        return out;
    }

    function updateEditPayAllocSummary() {
        const sumEl = document.getElementById('editPayAllocSummary');
        if (!sumEl) return;
        const payAmt = parseFloat(String(document.getElementById('editPayAmount')?.value || '').replace(',', '.')) || 0;
        const allocs = _getEditPayAllocValues();
        const totalAlloc = +allocs.reduce((s, a) => s + a.amount, 0).toFixed(2);
        const leftAdv = +(payAmt - totalAlloc).toFixed(2);
        const box = document.getElementById('editPayAllocSection');
        if (box) {
            box.querySelectorAll('.ep-alloc-chk').forEach(chk => {
                const inp = box.querySelector(`.ep-alloc-inp[data-order-id="${chk.dataset.orderId}"]`);
                chk.checked = Boolean(inp && (parseFloat(String(inp.value || '').replace(',', '.')) || 0) > 0);
            });
        }
        const over = leftAdv < -0.009;
        sumEl.innerHTML =
            `<span>Разнесено: <strong style="color:${over ? '#dc2626' : '#0f172a'};">${totalAlloc.toFixed(2)}</strong> из ${payAmt.toFixed(2)}</span>` +
            `<span>${over ? `<strong style="color:#dc2626;">Превышение на ${Math.abs(leftAdv).toFixed(2)}!</strong>` : `Останется в авансе: <strong style="color:#059669;">${Math.max(0, leftAdv).toFixed(2)}</strong>`}</span>`;
    }

    function onEditPayAllocCheck(chk) {
        const box = document.getElementById('editPayAllocSection');
        if (!box || !chk) return;
        const inp = box.querySelector(`.ep-alloc-inp[data-order-id="${chk.dataset.orderId}"]`);
        if (!inp) return;
        if (!chk.checked) {
            inp.value = '';
        } else {
            const payAmt = parseFloat(String(document.getElementById('editPayAmount')?.value || '').replace(',', '.')) || 0;
            const otherAlloc = _getEditPayAllocValues()
                .filter(a => String(a.orderId) !== String(chk.dataset.orderId))
                .reduce((s, a) => s + a.amount, 0);
            const avail = Math.max(0, +(payAmt - otherAlloc).toFixed(2));
            const max = +(parseFloat(inp.dataset.max) || 0).toFixed(2);
            const fill = Math.min(avail, max);
            inp.value = fill > 0 ? fill.toFixed(2) : '';
        }
        updateEditPayAllocSummary();
    }

    function autoFillEditPayAllocFifo() {
        const box = document.getElementById('editPayAllocSection');
        if (!box) return;
        let rem = parseFloat(String(document.getElementById('editPayAmount')?.value || '').replace(',', '.')) || 0;
        box.querySelectorAll('.ep-alloc-inp').forEach(inp => {
            const max = +(parseFloat(inp.dataset.max) || 0).toFixed(2);
            const take = rem > 0 ? Math.min(rem, max) : 0;
            inp.value = take > 0 ? take.toFixed(2) : '';
            rem = +(rem - take).toFixed(2);
        });
        updateEditPayAllocSummary();
    }

    function openEditDirectPaymentModal(directIdx) {
        const c = clients[window.activeClientCardIdx];
        if (!c || !Array.isArray(c.directPayments) || !c.directPayments[directIdx]) return;
        const dp = c.directPayments[directIdx];

        editingPaymentCtx = { mode: 'direct', clientIdx: window.activeClientCardIdx, directIdx };
        document.getElementById('editPayOrderTitle').textContent = '(аванс клиента)';
        document.getElementById('editPayAmount').value = Number(dp.amount).toFixed(2);
        _upgradeDateInputsToCalendar(); document.getElementById('editPayDate').value = _ruDateToIso(dp.date || '') || _todayIsoDate();
        document.getElementById('editPayDocNum').value = dp.docNum || 'п/п';
        document.getElementById('editPayNote').value = dp.note || '';
        const _dcCurr = dp.currency || (c.currency && ['BYN', 'RUB', 'EUR'].includes(c.currency) ? c.currency : 'BYN');
        const _dcSaldo = getClientRealSaldo(c);
        const _dcFreeAdv = getClientFreeAdvance(c);
        updateEditPayModalHeader(
            `<div><div style="color:#64748b; font-size:11px;">Покупатель</div><strong style="color:#0f172a;">${escapeHtml(c.name || '—')}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Валюта</div><strong>${escapeHtml(_dcCurr)}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Свободный аванс</div><strong style="color:#059669;">${_dcFreeAdv.toFixed(2)} ${escapeHtml(_dcCurr)}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Сальдо</div><strong>${_dcSaldo.toFixed(2)} ${escapeHtml(_dcCurr)}</strong></div>`,
            _dcCurr,
            dp.accountId || ''
        );
        _renderEditPayAllocSection(c, dp, _dcCurr);
        document.getElementById('editPaymentModal').style.display = 'flex';
    }

    function closeEditPaymentModal() {
        const _epStrip = document.getElementById('editPayInfoStrip');
        if (_epStrip) _epStrip.innerHTML = '';
        const _epAlloc = document.getElementById('editPayAllocSection');
        if (_epAlloc) { _epAlloc.style.display = 'none'; _epAlloc.innerHTML = ''; }
        document.getElementById('editPaymentModal').style.display = 'none';
        editingPaymentCtx = null;
    }

    function recalcOrderAfterPaymentEdit(order) {
        const sumPaid = +(order.payments || []).reduce((s, item) => s + (Number(item.amount) || 0), 0).toFixed(2);
        const total = +(Number(order.totalWithVat) || 0).toFixed(2);
        order.paidAmount = sumPaid;
        if (order.status !== 'deleted' && order.status !== 'cancelled') {
            if (sumPaid >= total - 0.009 && total > 0) {
                order.status = 'paid';
            } else if (order.status === 'paid') {
                order.status = 'reserved';
            }
        }
    }

    function saveEditedPayment() {
        if (!editingPaymentCtx) return;
        const newAmt = parseFloat(String(document.getElementById('editPayAmount').value).replace(',', '.'));
        const newDate = _anyDateToRu(document.getElementById('editPayDate').value);
        const newDoc = document.getElementById('editPayDocNum').value.trim() || 'п/п';
        const newNote = document.getElementById('editPayNote').value.trim();
        const _epAccRaw = document.getElementById('editPayAccountSelect')?.value || '';
        const _epFs = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
        const _epSelAcc = (_epFs.accounts || []).find(a => a.id === _epAccRaw) || null;
        const _epAccId = _epSelAcc ? _epSelAcc.id : (_epAccRaw === 'Взаимозачёт' ? '' : '');
        const _epMethod = _epSelAcc ? `${_epSelAcc.name} (${_epSelAcc.currency})` : (_epAccRaw === 'Взаимозачёт' ? 'Взаимозачёт' : '');

        if (isNaN(newAmt) || newAmt <= 0) {
            showNotice('Укажите корректную сумму платежа больше 0.', 'Ошибка суммы', '⚠️');
            return;
        }
        if (!newDate) {
            showNotice('Укажите дату платежа.', 'Заполните дату', '⚠️');
            return;
        }

        if (editingPaymentCtx.mode === 'order') {
            const order = orders.find(o => o.id === editingPaymentCtx.orderId);
            if (!order || !order.payments[editingPaymentCtx.paymentIdx]) return;

            const oldAmt = Number(order.payments[editingPaymentCtx.paymentIdx].amount) || 0;
            const total = +(Number(order.totalWithVat) || 0).toFixed(2);
            const otherPaid = +((order.payments || []).reduce((s, it, i) => i === editingPaymentCtx.paymentIdx ? s : s + (Number(it.amount) || 0), 0)).toFixed(2);
            const maxAllowed = Math.max(0, +(total - otherPaid).toFixed(2));

            if (newAmt > maxAllowed + 0.01) {
                showNotice(`Сумма по этому счёту не может превышать ${maxAllowed.toFixed(2)} BYN (с учётом других оплат).`, 'Превышена сумма счёта', '⚠️');
                return;
            }

            if (order.status === 'deleted' && order.refundedToBalance > 0) {
                const clientObj = findClientForOrder(order);
                const diff = +(newAmt - oldAmt).toFixed(2);
                order.refundedToBalance = Math.max(0, +((Number(order.refundedToBalance) || 0) + diff).toFixed(2));
                if (clientObj) {
                    syncClientBalance(clientObj);
                    safeStorageSet('b2b_clients', clients);
                }
            }

            const _prevOrdPay = order.payments[editingPaymentCtx.paymentIdx] || {};
            order.payments[editingPaymentCtx.paymentIdx] = {
                date: newDate,
                amount: +newAmt.toFixed(2),
                docNum: newDoc,
                accountId: _epAccRaw ? _epAccId : (_prevOrdPay.accountId || ''),
                method: _epMethod || _prevOrdPay.method || 'Безнал (р/с)',
                currency: _epSelAcc ? _epSelAcc.currency : (_prevOrdPay.currency || order.currency || 'BYN'),
                note: newNote || 'Оплата по счёту'
            };
            recalcOrderAfterPaymentEdit(order);
            safeStorageSet('b2b_orders', orders);
            const cl = findClientForOrder(order);
            if (cl) { syncClientBalance(cl); safeStorageSet('b2b_clients', clients); }
        } else if (editingPaymentCtx.mode === 'direct') {
            const c = clients[editingPaymentCtx.clientIdx];
            if (!c || !c.directPayments[editingPaymentCtx.directIdx]) return;
            const prevDp = c.directPayments[editingPaymentCtx.directIdx];
            const finalAccId = _epAccRaw ? _epAccId : (prevDp.accountId || '');
            const finalMethod = _epMethod || prevDp.method || 'Безнал (р/с)';
            const finalCurr = _epSelAcc ? _epSelAcc.currency : (prevDp.currency || c.currency || 'BYN');

            const allocs = _getEditPayAllocValues();
            const totalAlloc = +allocs.reduce((s, a) => s + a.amount, 0).toFixed(2);
            if (totalAlloc > newAmt + 0.01) {
                showNotice(`Сумма разнесения по счетам (${totalAlloc.toFixed(2)}) превышает сумму платежа (${newAmt.toFixed(2)}).`, 'Превышение суммы', '⚠️');
                return;
            }
            for (const al of allocs) {
                if (al.amount > al.max + 0.01) {
                    const ordErr = orders.find(o => o.id === al.orderId);
                    showNotice(`По ${ordErr ? `№ ${ordErr.invoiceNum}` : 'счёту'} сумма (${al.amount.toFixed(2)}) превышает остаток долга (${al.max.toFixed(2)}).`, 'Превышение остатка', '⚠️');
                    return;
                }
            }

            if (allocs.length > 0) {
                allocs.forEach(al => {
                    const ord = orders.find(o => o.id === al.orderId);
                    if (!ord) return;
                    if (!Array.isArray(ord.payments)) ord.payments = [];
                    ord.payments.push({
                        date: newDate,
                        amount: +al.amount.toFixed(2),
                        docNum: newDoc,
                        accountId: finalAccId,
                        method: finalMethod,
                        currency: finalCurr,
                        note: newNote || `Зачёт аванса (п/п ${newDoc})`
                    });
                    recalcOrderAfterPaymentEdit(ord);
                });
                safeStorageSet('b2b_orders', orders);
                const remaining = +(newAmt - totalAlloc).toFixed(2);
                if (remaining > 0.009) {
                    c.directPayments[editingPaymentCtx.directIdx] = {
                        createdAt: prevDp.createdAt || parseRuDateToTs(newDate, Date.now()),
                        date: newDate,
                        amount: remaining,
                        docNum: newDoc,
                        accountId: finalAccId,
                        method: finalMethod,
                        currency: finalCurr,
                        note: newNote || 'Остаток аванса'
                    };
                } else {
                    c.directPayments.splice(editingPaymentCtx.directIdx, 1);
                }
            } else {
                c.directPayments[editingPaymentCtx.directIdx] = {
                    createdAt: prevDp.createdAt || parseRuDateToTs(newDate, Date.now()),
                    date: newDate,
                    amount: +newAmt.toFixed(2),
                    docNum: newDoc,
                    accountId: finalAccId,
                    method: finalMethod,
                    currency: finalCurr,
                    note: newNote || 'Предоплата по договору'
                };
            }
            syncClientBalance(c);
            safeStorageSet('b2b_clients', clients);
        } else if (editingPaymentCtx.mode === 'sup_order') {
            const sup = supplies.find(x => x.id === editingPaymentCtx.supplyId);
            if (!sup || !sup.payments[editingPaymentCtx.paymentIdx]) return;
            const total = +(Number(sup.totalAmount) || 0).toFixed(2);
            const otherPaid = +(sup.payments.reduce((acc, it, idx) => idx === editingPaymentCtx.paymentIdx ? acc : acc + (Number(it.amount) || 0), 0)).toFixed(2);
            const maxAllowed = Math.max(0, +(total - otherPaid).toFixed(2));
            if (newAmt > maxAllowed + 0.01) {
                showNotice(`Сумма оплаты по этой поставке не может превышать ${maxAllowed.toFixed(2)} ${sup.currency || 'EUR'}.`, 'Превышена сумма поставки', '⚠️');
                return;
            }
            const _prevSupPay = sup.payments[editingPaymentCtx.paymentIdx] || {};
            sup.payments[editingPaymentCtx.paymentIdx] = {
                date: newDate,
                amount: +newAmt.toFixed(2),
                docNum: newDoc,
                accountId: _epAccRaw ? _epAccId : (_prevSupPay.accountId || ''),
                method: _epMethod || _prevSupPay.method || 'Безнал (р/с)',
                currency: _epSelAcc ? _epSelAcc.currency : (_prevSupPay.currency || sup.currency || 'EUR'),
                note: newNote || 'Оплата по поставке'
            };
            sup.paidAmount = Math.min(total, +(otherPaid + newAmt).toFixed(2));
            safeStorageSet('b2b_supplies', supplies);
        } else if (editingPaymentCtx.mode === 'sup_direct') {
            const s = suppliers[editingPaymentCtx.supplierIdx];
            if (!s || !s.directPayments[editingPaymentCtx.directIdx]) return;
            const prevSupDp = s.directPayments[editingPaymentCtx.directIdx];
            s.directPayments[editingPaymentCtx.directIdx] = {
                createdAt: prevSupDp.createdAt || parseRuDateToTs(newDate, Date.now()),
                date: newDate,
                amount: +newAmt.toFixed(2),
                docNum: newDoc,
                accountId: _epAccRaw ? _epAccId : (prevSupDp.accountId || ''),
                method: _epMethod || prevSupDp.method || 'Безнал (р/с)',
                currency: _epSelAcc ? _epSelAcc.currency : (prevSupDp.currency || s.currency || 'EUR'),
                note: newNote || 'Предоплата поставщику'
            };
            safeStorageSet('b2b_suppliers', suppliers);
        }

        const editedMode = editingPaymentCtx.mode;
        closeEditPaymentModal();
        renderOrdersTable();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
        if (typeof renderSuppliersTable === 'function') renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if ((editedMode === 'sup_order' || editedMode === 'sup_direct') && typeof renderSupplierCard === 'function') renderSupplierCard();
        if ((editedMode === 'order' || editedMode === 'direct') && typeof renderClientCard === 'function') renderClientCard();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice('Изменения по платёжному документу сохранены!', 'Платёж обновлён', '✅');
    }




        async function deleteEditedPayment() {
        if (!editingPaymentCtx) return;
        const pass = await showPrompt(
            'Для удаления записи об оплате введите пароль администратора. Статус счёта и сальдо клиента будут пересчитаны:',
            'Удаление платежа',
            'password',
            'Введите пароль администратора'
        );
        if (pass === null) return;
        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }


        if (editingPaymentCtx.mode === 'order') {
            const order = orders.find(o => o.id === editingPaymentCtx.orderId);
            if (order && order.payments[editingPaymentCtx.paymentIdx]) {
                const removed = order.payments.splice(editingPaymentCtx.paymentIdx, 1)[0];
                if (order.status === 'deleted' && order.refundedToBalance > 0) {
                    const rAmt = Number(removed.amount) || 0;
                    order.refundedToBalance = Math.max(0, +((Number(order.refundedToBalance) || 0) - rAmt).toFixed(2));
                }
                recalcOrderAfterPaymentEdit(order);
                safeStorageSet('b2b_orders', orders);
                const clientObj = findClientForOrder(order);
                if (clientObj) { syncClientBalance(clientObj); safeStorageSet('b2b_clients', clients); }
            }
        } else if (editingPaymentCtx.mode === 'direct') {
            const c = clients[editingPaymentCtx.clientIdx];
            if (c && c.directPayments[editingPaymentCtx.directIdx]) {
                c.directPayments.splice(editingPaymentCtx.directIdx, 1);
                syncClientBalance(c);
                safeStorageSet('b2b_clients', clients);
            }
        }

                            if (editingPaymentCtx.mode === 'sup_order') {
            const sup = supplies.find(x => x.id === editingPaymentCtx.supplyId);
            if (sup && sup.payments[editingPaymentCtx.paymentIdx]) {
                sup.payments.splice(editingPaymentCtx.paymentIdx, 1);
                sup.paidAmount = +(sup.payments.reduce((acc, it) => acc + (Number(it.amount) || 0), 0)).toFixed(2);
                safeStorageSet('b2b_supplies', supplies);
            }
        } else if (editingPaymentCtx.mode === 'sup_direct') {
            const s = suppliers[editingPaymentCtx.supplierIdx];
            if (s && s.directPayments[editingPaymentCtx.directIdx]) {
                s.directPayments.splice(editingPaymentCtx.directIdx, 1);
                safeStorageSet('b2b_suppliers', suppliers);
            }
        }

                closeEditPaymentModal();
        renderOrdersTable();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
        if (typeof renderSuppliersTable === 'function') renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        if (window.crmUpdateStats) window.crmUpdateStats();
        renderClientCard();
        showNotice('Платёж удалён, расчёты обновлены.', 'Удалено', '🗑️');
    }



    async function deleteClientRefund(refundIdx) {
        const c = clients[window.activeClientCardIdx];
        if (!c || !Array.isArray(c.refundHistory) || !c.refundHistory[refundIdx]) return;
        const pass = await showPrompt('Для удаления записи о возврате введите пароль администратора:', 'Удаление возврата', 'password', 'Введите пароль администратора');
        if (pass === null) return;
        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }
        c.refundHistory.splice(refundIdx, 1);
        syncClientBalance(c);
        safeStorageSet('b2b_clients', clients);
        renderClientsTable();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
        if (window.crmUpdateStats) window.crmUpdateStats();
        renderClientCard();
        showNotice('Запись о возврате удалена, расчёты пересчитаны.', 'Удалено', '🗑️');
    }

    function renderPaymentsTable() {

        const tbody = document.getElementById('paymentsTableBody');
        const clientSel = document.getElementById('paymentClientFilter');
        if (!tbody) return;

        if (clientSel) {
            const prevVal = clientSel.value;
            const names = [...new Set([...(clients || []).map(c => String(c.name || '').trim()), ...(orders || []).map(o => String(o.clientName || '').trim())].filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
            clientSel.innerHTML = '<option value="">Все покупатели</option>' + names.map(n => `<option value="${n.replace(/"/g, '&quot;')}">${n}</option>`).join('');
            if (names.includes(prevVal)) clientSel.value = prevVal;
        }

        const list = [];
        let totalIncome = 0;
        let totalRefund = 0;

                      (orders || []).forEach(o => {
            if (Array.isArray(o.payments) && o.payments.length > 0) {
                o.payments.forEach((p, pIdx) => {
                    const amt = +(Number(p.amount) || 0).toFixed(2);
                    if (amt <= 0) return;
                    if (String(p.date || '').includes('зачёт')) return;
                    totalIncome = +(totalIncome + amt).toFixed(2);
                    list.push({
                        sortId: parseRuDateToTs(p.date, o.id + pIdx * 0.01),
                        kind: 'order_pay',
                        badge: '<span class="badge badge-green">Плат</span>',
                        date: p.date || o.date,
                        clientName: o.clientName,
                        invoiceNum: o.invoiceNum,
                        orderId: o.id,
                        paymentIdx: pIdx,
                        docNum: p.docNum || 'п/п',
                        amount: amt,
                        isNegative: false,
                        isOffset: false,
                        note: o.status === 'deleted' ? 'Оплата по аннулированному счёту (в предоплату)' : (p.note || 'Оплата по счёту')
                    });
                });
            } else if (o.status === 'paid') {



                const amt = +(Number(o.totalWithVat) || 0).toFixed(2);
                totalIncome = +(totalIncome + amt).toFixed(2);
                list.push({
                    sortId: o.id,
                    kind: 'order_pay',
                    badge: '<span class="badge badge-green">Плат</span>',
                    date: o.date,
                    clientName: o.clientName,
                    invoiceNum: o.invoiceNum,
                    orderId: o.id,
                    paymentIdx: -1,
                    docNum: 'п/п',
                    amount: amt,
                    isNegative: false,
                    isOffset: false,
                    note: 'Оплата по счёту'
                });
            }
        });

        (clients || []).forEach((c, cIdx) => {
            if (Array.isArray(c.directPayments)) {
                c.directPayments.forEach((dp, dpIdx) => {
                    const amt = +(Number(dp.amount) || 0).toFixed(2);
                    if (amt <= 0) return;
                    totalIncome = +(totalIncome + amt).toFixed(2);
                    list.push({
                        sortId: dp.createdAt || parseRuDateToTs(dp.date, (Number(c.id) || 0) + dpIdx * 0.01),
                        kind: 'direct',
                        badge: '<span class="badge" style="background:#d1fae5; color:#065f46;">Предопл</span>',
                        date: dp.date || '',

                        clientName: c.name,
                        invoiceNum: null,
                        clientIdx: cIdx,
                        directIdx: dpIdx,
                        docNum: dp.docNum || 'п/п',
                        amount: amt,
                        isNegative: false,
                        isOffset: false,
                        note: dp.note || 'Предоплата по договору'
                    });
                });
            }
            if (Array.isArray(c.refundHistory)) {
                c.refundHistory.forEach((r, rIdx) => {
                    const amt = +(Number(r.amount) || 0).toFixed(2);
                    if (amt <= 0) return;
                    totalRefund = +(totalRefund + amt).toFixed(2);
                    list.push({
                        sortId: r.createdAt || parseRuDateToTs(r.date, (Number(c.id) || 0) + 100 + rIdx * 0.01),
                        kind: 'refund',
                        badge: '<span class="badge crm-badge-red">Возвр</span>',
                        date: r.date || '',
                        clientName: c.name,
                        invoiceNum: null,
                        docNum: 'Возвр.',
                        amount: amt,
                        isNegative: true,
                        isOffset: false,
                        note: r.note || 'Возврат переплаты на счёт'
                    });
                });
            }
        });

        const summaryBar = document.getElementById('paymentsSummaryBar');
        if (summaryBar) {
            const net = +(totalIncome - totalRefund).toFixed(2);
            summaryBar.innerHTML =
                `<span>Поступило: <strong class="crm-success">+${totalIncome.toFixed(2)}${BYN_ICON}</strong></span>` +
                `<span>Возвраты: <strong class="crm-danger">-${totalRefund.toFixed(2)}${BYN_ICON}</strong></span>` +
                `<span>Чистый приход: <strong class="crm-primary">${net.toFixed(2)}${BYN_ICON}</strong></span>`;
        }

        const search = (document.getElementById('paymentSearchInput')?.value || '').trim().toLowerCase();
        const clientFilter = (clientSel?.value || '').trim();
        const typeFilter = document.getElementById('paymentTypeFilter')?.value || 'all';
        const sortMode = document.getElementById('paymentSort')?.value || 'newest';

        let filtered = list.filter(item => {
            const matchText = !search ||
                String(item.clientName || '').toLowerCase().includes(search) ||
                String(item.invoiceNum || '').includes(search) ||
                String(item.docNum || '').toLowerCase().includes(search) ||
                String(item.note || '').toLowerCase().includes(search);
            const matchClient = !clientFilter || String(item.clientName || '').trim() === clientFilter;
            let matchType = true;
            if (typeFilter === 'income') matchType = !item.isNegative && !item.isOffset;
            else if (typeFilter === 'order_pay') matchType = item.kind === 'order_pay';
            else if (typeFilter === 'direct') matchType = item.kind === 'direct';
            else if (typeFilter === 'offset') matchType = item.kind === 'offset';
            else if (typeFilter === 'refund') matchType = item.kind === 'refund';
            const matchDate = isDateStrInRange(item.date, document.getElementById('paymentDateFrom')?.value || '', document.getElementById('paymentDateTo')?.value || '');
            return matchText && matchClient && matchType && matchDate;
        });

        if (sortMode === 'oldest') filtered.sort((a, b) => a.sortId - b.sortId);
        else if (sortMode === 'sum_desc') filtered.sort((a, b) => b.amount - a.amount);
        else if (sortMode === 'sum_asc') filtered.sort((a, b) => a.amount - b.amount);
        else filtered.sort((a, b) => b.sortId - a.sortId);

        window._lastFilteredPayments = filtered;
        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:20px;">Платежи не найдены</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map(item => {
            const cIdx = clients.findIndex(c => String(c.name).trim() === String(item.clientName).trim());
            const clientCell = cIdx >= 0
                ? `<button type="button" class="crm-link-btn" onclick="openClientCard(${cIdx})" style="font-size:13px; text-align:left;" title="Открыть карточку клиента">${escapeHtml(item.clientName)}</button>`
                : escapeHtml(item.clientName);

            let baseCell = '—';
            if (item.orderId) {
                baseCell = `<a class="crm-doc-link-ok" href="javascript:void(0)" onclick="openEditPaymentModal(${item.orderId}, ${item.paymentIdx})" title="Редактировать платёж">Счёт № ${escapeHtml(item.invoiceNum)}</a>`;
            } else if (item.kind === 'direct' && item.directIdx !== undefined) {
                baseCell = `<a class="crm-doc-link-ok" href="javascript:void(0)" onclick="window.activeClientCardIdx=${item.clientIdx}; openEditDirectPaymentModal(${item.directIdx})" title="Редактировать предоплату">Предоплата по договору</a>`;
            } else if (item.kind === 'refund') {
                baseCell = 'Возврат переплаты';
            }

            const sumColor = item.isNegative ? 'var(--danger)' : (item.isOffset ? '#92400e' : 'var(--success)');
            const sumPrefix = item.isNegative ? '-' : (item.isOffset ? '' : '+');

            return `<tr>
                <td>${item.badge}</td>
                <td>${baseCell}</td>
                <td class="crm-nowrap-sm">${escapeHtml(item.date)}</td>
                <td>${clientCell}</td>
                <td class="crm-fs-12">${escapeHtml(item.docNum)}</td>
                <td class="price-cell" style="text-align:right; color:${sumColor}; font-weight:700;">${sumPrefix}${item.amount.toFixed(2)}${BYN_ICON}</td>
                <td class="crm-muted-sm">${escapeHtml(item.note)}</td>
            </tr>`;

        }).join('');
    }




    let _supplierSaldoFilter = 'all';
    function setSupplierSaldoFilter(mode) {
        _supplierSaldoFilter = mode || 'all';
        renderSuppliersTable();
    }
    function ensureSupplierSaldoFilterBar() {
        const tbody = document.getElementById('suppliersTableBody');
        if (!tbody) return;
        const tbl = tbody.closest('table');
        const tblWrap = tbl && tbl.parentElement ? tbl.parentElement : tbl;
        if (!tblWrap || !tblWrap.parentElement) return;
        let bar = document.getElementById('supplierSaldoFilterBar');
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'supplierSaldoFilterBar';
            bar.style.cssText = 'display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:10px;';
            bar.innerHTML =
                `<button type="button" class="btn btn-outline crm-btn-sm" data-ssf="all" onclick="setSupplierSaldoFilter('all')">Все</button>` +
                `<button type="button" class="btn btn-outline crm-btn-sm" data-ssf="debt" onclick="setSupplierSaldoFilter('debt')">Наш долг</button>` +
                `<button type="button" class="btn btn-outline crm-btn-sm" data-ssf="advance" onclick="setSupplierSaldoFilter('advance')">Наш аванс</button>` +
                `<span id="supplierSaldoFilterCount" style="margin-left:auto; font-size:12px; color:var(--text-muted); font-weight:600;"></span>`;
            tblWrap.parentElement.insertBefore(bar, tblWrap);
        }
        bar.querySelectorAll('button[data-ssf]').forEach(btn => {
            const act = btn.dataset.ssf === _supplierSaldoFilter;
            btn.className = act ? 'btn' : 'btn btn-outline';
        });
    }

    function renderSuppliersTable() {
        const tbody = document.getElementById('suppliersTableBody');
        if (!tbody) return;
        ensureSupplierSaldoFilterBar();
        const search = (document.getElementById('supplierSearchInput')?.value || '').trim().toLowerCase();
        const currFilter = document.getElementById('supplierCurrencyFilter')?.value || 'all';
        const sortMode = document.getElementById('supplierSort')?.value || 'default';

        let list = suppliers.map((s, idx) => ({ s, idx })).filter(({ s }) => {
            const matchText = !search ||
                String(s.name || '').toLowerCase().includes(search) ||
                String(s.unp || '').toLowerCase().includes(search) ||
                String(s.contact || '').toLowerCase().includes(search) ||
                String(s.phone || '').toLowerCase().includes(search);
            const matchCurr = currFilter === 'all' || (s.currency || 'EUR') === currFilter;
            const saldo = getSupplierRealSaldo(s);
            let matchSaldo = true;
            if (_supplierSaldoFilter === 'debt') matchSaldo = saldo < -0.009;
            else if (_supplierSaldoFilter === 'advance') matchSaldo = saldo > 0.009;
            return matchText && matchCurr && matchSaldo;
        });
        const cntEl = document.getElementById('supplierSaldoFilterCount');
        if (cntEl) cntEl.textContent = `Показано: ${list.length} из ${(suppliers || []).length}`;

        if (sortMode === 'name_asc') list.sort((a, b) => a.s.name.localeCompare(b.s.name, 'ru'));
        else if (sortMode === 'delay_desc') list.sort((a, b) => (b.s.delayDays || 0) - (a.s.delayDays || 0));

        if (list.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:20px;">Поставщики не найдены</td></tr>';
            return;
        }

        tbody.innerHTML = list.map(({ s, idx }) => {
            const saldo = getSupplierRealSaldo(s);
            const curr = escapeHtml(s.currency || 'EUR');
            let saldoHtml = `<span style="color:var(--text-muted); font-size:12px;">0.00 ${curr}</span>`;
            if (saldo < -0.009) {
                saldoHtml = `<span class="badge crm-badge-red">Наш долг: ${Math.abs(saldo).toFixed(2)} ${curr}</span>`;
            } else if (saldo > 0.009) {
                saldoHtml = `<span class="badge badge-green">Предоплата: +${saldo.toFixed(2)} ${curr}</span>`;
            }
            const contactText = [s.contact, s.phone].filter(Boolean).join(' • ') || '—';

            return `<tr>
                <td><button type="button" class="crm-link-btn" onclick="openSupplierCard(${idx})" style="font-size:14px; text-align:left;" title="Открыть карточку поставщика">${escapeHtml(s.name)}</button></td>
                <td><span class="badge badge-yellow">${curr}</span></td>
                <td>${s.delayDays || 0} дн.</td>
                <td class="crm-muted-sm">${escapeHtml(contactText)}</td>
                <td>${saldoHtml}</td>
                <td><div style="display:flex; gap:6px; align-items:center;">
                    <button type="button" class="btn btn-outline crm-btn-sm" onclick="editSupplier(${idx})">Изменить</button>
                </div></td>
            </tr>`;
        }).join('');
    }


    function ensureSupplierContractField() {
        if (document.getElementById('newSupplierContract')) return;
        const unpEl = document.getElementById('newSupplierUnp');
        if (!unpEl || !unpEl.parentNode || !unpEl.parentNode.parentNode) return;
        const wrap = document.createElement('div');
        wrap.innerHTML = '<label>Номер договора (для автоподбора из выписки)</label><input type="text" id="newSupplierContract" placeholder="Например: 01/2025 или B/5343">';
        unpEl.parentNode.parentNode.insertBefore(wrap, unpEl.parentNode.nextSibling);
    }

        function openNewSupplierModal() {
        if (typeof stripUsdFromSupplierCurrencySelect === "function") stripUsdFromSupplierCurrencySelect();
        ensureSupplierContractField();
        document.getElementById('editSupplierId').value = '';
        ['newSupplierName', 'newSupplierUnp', 'newSupplierContract', 'newSupplierBank', 'newSupplierLegalAddr', 'newSupplierContact', 'newSupplierPhone', 'newSupplierNote'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        document.getElementById('newSupplierCurrency').value = 'EUR';
        document.getElementById('newSupplierDelay').value = 0;
        document.getElementById('saveSupplierBtn').textContent = 'Добавить';
        document.getElementById('supplierFormModalTitle').textContent = '🏭 Новый поставщик';
        const delBtn = document.getElementById('modalDeleteSupplierBtn');
        if (delBtn) delBtn.style.display = 'none';
        document.getElementById('supplierFormModal').style.display = 'flex';
    }

    function editSupplier(idx) {
        if (typeof stripUsdFromSupplierCurrencySelect === "function") stripUsdFromSupplierCurrencySelect();
        ensureSupplierContractField();
        const s = suppliers[idx];
        if (!s) return;
        document.getElementById('editSupplierId').value = s.id;
        document.getElementById('newSupplierName').value = s.name || '';
        document.getElementById('newSupplierUnp').value = s.unp || '';
        const cEl = document.getElementById('newSupplierContract');
        if (cEl) cEl.value = s.contractNum || '';
        document.getElementById('newSupplierBank').value = s.bankAccount || '';
        document.getElementById('newSupplierLegalAddr').value = s.legalAddress || '';
        document.getElementById('newSupplierContact').value = s.contact || '';
        document.getElementById('newSupplierPhone').value = s.phone || '';
        document.getElementById('newSupplierCurrency').value = s.currency || 'EUR';
        document.getElementById('newSupplierDelay').value = s.delayDays || 0;
        document.getElementById('newSupplierNote').value = s.note || '';
        document.getElementById('saveSupplierBtn').textContent = 'Сохранить';
        document.getElementById('supplierFormModalTitle').textContent = `🏭 Редактирование поставщика: ${s.name}`;
        const delBtn = document.getElementById('modalDeleteSupplierBtn');
        if (delBtn) delBtn.style.display = 'inline-flex';
        document.getElementById('supplierFormModal').style.display = 'flex';
    }

    function closeSupplierFormModal() {
        document.getElementById('supplierFormModal').style.display = 'none';
    }

    async function deleteSupplierFromEditModal() {
        const editId = document.getElementById('editSupplierId').value;
        const idx = suppliers.findIndex(s => String(s.id) === String(editId));
        if (idx < 0) return;
        closeSupplierFormModal();
        await deleteSupplier(idx);
    }

    function saveSupplier() {
        const editId = document.getElementById('editSupplierId').value;
        const name = document.getElementById('newSupplierName').value.trim();
        if (!name) {
            showNotice('Укажите название организации или фабрики поставщика!', 'Заполните поле', '⚠️');
            return;
        }
        const data = {
            name,
            unp: document.getElementById('newSupplierUnp').value.trim(),
            contractNum: (document.getElementById('newSupplierContract')?.value || '').trim(),
            bankAccount: document.getElementById('newSupplierBank').value.trim(),
            legalAddress: document.getElementById('newSupplierLegalAddr').value.trim(),
            contact: document.getElementById('newSupplierContact').value.trim(),
            phone: document.getElementById('newSupplierPhone').value.trim(),
            currency: document.getElementById('newSupplierCurrency').value || 'EUR',
            delayDays: parseInt(document.getElementById('newSupplierDelay').value, 10) || 0,
            note: document.getElementById('newSupplierNote').value.trim()
        };

        if (editId) {
            const idx = suppliers.findIndex(x => String(x.id) === String(editId));
            if (idx >= 0) {
                const existing = suppliers[idx];
                const oldName = String(existing.name || '').trim();
                suppliers[idx] = { ...existing, ...data };
                if (oldName !== name) {
                    let supUpdated = false;
                    supplies.forEach(x => {
                        if ((x.supplierId !== undefined && String(x.supplierId) === String(existing.id)) || String(x.supplierName || '').trim() === oldName) {
                            x.supplierId = existing.id;
                            x.supplierName = name;
                            supUpdated = true;
                        }
                    });
                    if (supUpdated) safeStorageSet('b2b_supplies', supplies);
                }
            }
        } else {
            suppliers.push({ id: Date.now(), ...data });
        }

        safeStorageSet('b2b_suppliers', suppliers);
        renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (window.activeSupplierCardIdx !== null && window.activeSupplierCardIdx !== undefined) renderSupplierCard();
        closeSupplierFormModal();
    }

    async function deleteSupplier(idx) {
        const s = suppliers[idx];
        if (!s) return;
        const linkedCount = supplies.filter(x => isSupplyForSupplier(x, s) && x.status !== 'deleted').length;
        const warnExtra = linkedCount > 0 ? ` У поставщика есть ${linkedCount} поставок в журнале.` : '';
        const pass = await showPrompt(
            `Для безвозвратного удаления поставщика «${s.name}» введите пароль администратора:${warnExtra}`,
            'Удаление поставщика',
            'password',
            'Введите пароль администратора'
        );
        if (pass === null) return;
        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }
        suppliers.splice(idx, 1);
        safeStorageSet('b2b_suppliers', suppliers);
        if (window.crmNavigate) window.crmNavigate('admin-suppliers');
        else renderSuppliersTable();
        showNotice(`Поставщик «${s.name}» удалён.`, 'Удалено', '🗑️');
    }


    function openSupplierCard(idx) {
        if (!suppliers || !suppliers[idx]) return;
        window.activeSupplierCardIdx = idx;
        document.querySelectorAll('.crm-nav button[data-page]').forEach(b => {
            b.classList.toggle('active', b.dataset.page === 'admin-suppliers');
        });
        const adminRoot = document.getElementById('adminView');
        const adminPages = adminRoot ? adminRoot.querySelector(':scope > .crm-pages') : null;
        if (adminPages) {
            adminPages.querySelectorAll('.crm-page').forEach(p => {
                const active = p.dataset.page === 'admin-supplier-card';
                p.classList.toggle('is-current', active);
                p.style.display = active ? 'block' : 'none';
            });
        }
        renderSupplierCard();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

        function getSupplierPaidInfo(sup) {
        const total = +(Number(sup.totalAmount) || 0).toFixed(2);
        let rawPaid = 0;
        if (Array.isArray(sup.payments)) {
            rawPaid = sup.payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
        } else {
            rawPaid = Number(sup.paidAmount) || 0;
        }
        const paid = Math.min(total, +rawPaid.toFixed(2));
        const left = Math.max(0, +(total - paid).toFixed(2));
        const isFull = left <= 0.009 && total > 0;
        const isPartial = paid > 0 && !isFull;
        return { total, paid, left, isFull, isPartial };
    }

    function buildSupplierLedger(s) {
        if (!s) return { ops: [], paidTotal: 0, receivedTotal: 0, saldo: 0 };
        const supList = supplies.filter(x => isSupplyForSupplier(x, s) && x.status !== 'deleted');
        const ops = [];
        let paidTotal = 0, receivedTotal = 0;
        supList.forEach(x => {
            if (x.status === 'received') {
                const v = +(Number(x.totalAmount) || 0).toFixed(2);
                receivedTotal = +(receivedTotal + v).toFixed(2);
                ops.push({ sortId: parseRuDateToTs(x.receivedAt || x.date, x.id + 0.5), kind: 'receipt', supply: x, amount: v });
            }
            if (Array.isArray(x.payments) && x.payments.length > 0) {
                x.payments.forEach((p, pIdx) => {
                    const pv = +(Number(p.amount) || 0).toFixed(2);
                    if (pv <= 0) return;
                    paidTotal = +(paidTotal + pv).toFixed(2);
                    ops.push({ sortId: parseRuDateToTs(p.date, x.id + 0.1 + pIdx * 0.01), kind: 'sup_pay', supply: x, payment: p, paymentIdx: pIdx, amount: pv });
                });
            } else if (x.paidAmount > 0) {
                const pv = +(Number(x.paidAmount) || 0).toFixed(2);
                paidTotal = +(paidTotal + pv).toFixed(2);
                ops.push({ sortId: parseRuDateToTs(x.date, x.id + 0.1), kind: 'sup_pay_legacy', supply: x, amount: pv });
            }
        });
        if (Array.isArray(s.directPayments)) {
            s.directPayments.forEach((dp, dpIdx) => {
                const dv = +(Number(dp.amount) || 0).toFixed(2);
                if (dv <= 0) return;
                paidTotal = +(paidTotal + dv).toFixed(2);
                ops.push({ sortId: dp.createdAt || parseRuDateToTs(dp.date, dpIdx), kind: 'sup_direct_pay', payment: dp, directIdx: dpIdx, amount: dv });
            });
        }
        if (Array.isArray(s.refundHistory)) {
            s.refundHistory.forEach((r, rIdx) => {
                const rv = +(Number(r.amount) || 0).toFixed(2);
                if (rv <= 0) return;
                receivedTotal = +(receivedTotal + rv).toFixed(2);
                ops.push({ sortId: r.createdAt || parseRuDateToTs(r.date, rIdx), kind: 'sup_refund', refund: r, refundIdx: rIdx, amount: rv });
            });
        }
        return { ops, paidTotal, receivedTotal, saldo: +(paidTotal - receivedTotal).toFixed(2) };
    }

    function getSupplierRealSaldo(s) {
        return buildSupplierLedger(s).saldo;
    }

    function renderSupplierCard() {
        const container = document.getElementById('adminSupplierCardContainer');
        const idx = window.activeSupplierCardIdx;
        if (!container || idx === null || idx === undefined || !suppliers[idx]) return;

        const s = suppliers[idx];
        const curr = escapeHtml(s.currency || 'EUR');
        const supList = supplies.filter(x => isSupplyForSupplier(x, s));

        const topDocs = supList
            .filter(x => x.status === 'in_transit' || x.status === 'deleted')
            .sort((a, b) => b.id - a.id);

        let inTransitSum = 0;
        const topRowsHtml = topDocs.map(x => {
            const { paid, isFull, isPartial } = getSupplierPaidInfo(x);
            if (x.status === 'in_transit') {
                inTransitSum = +(inTransitSum + (Number(x.totalAmount) || 0)).toFixed(2);
            }

            let stateBadge = '';
            let noteText = x.note || '';
            if (x.status === 'deleted') {
                stateBadge = `<span class="badge crm-badge-red" role="button" tabindex="0" style="cursor:pointer;" onclick="viewSupplyDetails(${x.id})" title="Открыть аннулированную поставку">Удал</span>`;
                noteText = x.deleteReason || 'Аннулирован';
            } else {
                stateBadge = `<span class="badge badge-yellow" role="button" tabindex="0" style="cursor:pointer;" onclick="viewSupplyDetails(${x.id})" title="Открыть и редактировать поставку">В пути</span>`;
                if (isFull) noteText = `Оплачен полностью${noteText ? ' • ' + noteText : ''}`;
                else if (isPartial) noteText = `Предоплата ${paid.toFixed(2)} ${curr}${noteText ? ' • ' + noteText : ''}`;
                else if (!noteText) noteText = 'Ожидает поступления на склад';
            }

            let rowBtns = '';
            if (x.status === 'deleted') {
                rowBtns += `<button type="button" class="btn btn-outline" style="padding:3px 7px; font-size:11px;" onclick="restoreSupplyToTransit(${x.id})" title="Вернуть поставку в «Заказ в пути»">♻️ Восстановить</button>`;
            } else {
                if (!isFull) {
                    rowBtns += `<button type="button" class="btn btn-success" style="padding:3px 7px; font-size:11px;" onclick="confirmSupplyPaid(${x.id})">${isPartial ? 'Доплата' : 'Оплата'}</button>`;
                }
                if (x.status === 'in_transit') {
                    rowBtns += `<button type="button" class="btn" style="padding:3px 7px; font-size:11px;" onclick="receiveSupplyToStock(${x.id})">Оприходовать</button>`;
                }
            }



            const rowBg = x.status === 'deleted' ? 'background:#fff9f9; opacity:0.78;' : '';

                        return `<tr style="${rowBg}">` +
                `<td>${stateBadge}</td>` +
                `<td><a class="crm-doc-link" href="javascript:void(0)" onclick="viewSupplyDetails(${x.id})" title="Открыть и редактировать поставку">№ ${escapeHtml(x.docNum || x.id)}</a></td>` +
                `<td class="crm-nowrap-sm">${escapeHtml(x.date)}</td>` +

                `<td class="price-cell crm-text-right"><strong>${Number(x.totalAmount || 0).toFixed(2)} ${curr}</strong></td>` +
                `<td class="price-cell" style="text-align:right; color:var(--success);">${paid > 0 ? paid.toFixed(2) + ' ' + curr : '—'}</td>` +
                `<td class="crm-muted-sm">${escapeHtml(noteText)}</td>` +
                `<td><div style="display:flex; gap:4px; justify-content:flex-end; flex-wrap:wrap;">${rowBtns}</div></td>` +
            `</tr>`;
        }).join('');
        const ledger = buildSupplierLedger(s);
        const totalPaidOut = ledger.paidTotal;
        const totalReceivedIn = ledger.receivedTotal;
        const ops = ledger.ops.map(item => {
            if (item.kind === 'receipt') {
                const x = item.supply;
                const { isFull, left } = getSupplierPaidInfo(x);
                return {
                    sortId: item.sortId,
                    type: 'Приход',
                    badgeStyle: 'background:#dbeafe; color:#2C2C2C;',
                    badgeClick: `viewSupplyDetails(${x.id})`,
                    badgeTitle: 'Открыть и редактировать приходную накладную',
                    docTitle: `<a class="crm-doc-link" href="javascript:void(0)" onclick="viewSupplyDetails(${x.id})" title="Открыть и редактировать приходную накладную">№ ${escapeHtml(x.docNum || x.id)}</a>`,
                    docNum: x.docNum || '—',
                    date: x.receivedAt || x.date,
                    paidSum: 0,
                    supplySum: item.amount,
                    note: isFull ? 'Оплачена' : `Наш долг: ${left.toFixed(2)} ${curr}`,
                    canPay: !isFull,
                    supplyId: x.id
                };
            }
            if (item.kind === 'sup_pay') {
                const x = item.supply;
                const p = item.payment;
                return {
                    sortId: item.sortId,
                    type: 'Плат',
                    badgeStyle: 'background:#d1fae5; color:#065f46;',
                    badgeClick: `openEditSupplierPaymentModal(${x.id}, ${item.paymentIdx})`,
                    badgeTitle: 'Редактировать платёж',
                    docTitle: `<a class="crm-doc-link-ok" href="javascript:void(0)" onclick="openEditSupplierPaymentModal(${x.id}, ${item.paymentIdx})" title="Редактировать платёж">№ ${escapeHtml(x.docNum || x.id)}</a>`,
                    docNum: p.docNum || 'п/п',
                    date: p.date,
                    paidSum: item.amount,
                    supplySum: 0,
                    note: p.note || 'Оплата поставщику',
                    canPay: false
                };
            }
            if (item.kind === 'sup_pay_legacy') {
                const x = item.supply;
                return {
                    sortId: item.sortId,
                    type: 'Плат',
                    badgeStyle: 'background:#d1fae5; color:#065f46;',
                    badgeClick: `viewSupplyDetails(${x.id})`,
                    badgeTitle: 'Открыть поставку',
                    docTitle: `<a class="crm-doc-link-ok" href="javascript:void(0)" onclick="viewSupplyDetails(${x.id})">№ ${escapeHtml(x.docNum || x.id)}</a>`,
                    docNum: 'п/п',
                    date: x.date,
                    paidSum: item.amount,
                    supplySum: 0,
                    note: 'Оплата по поставке',
                    canPay: false
                };
            }
            if (item.kind === 'sup_direct_pay') {
                const dp = item.payment;
                return {
                    sortId: item.sortId,
                    type: 'Плат',
                    badgeStyle: 'background:#d1fae5; color:#065f46;',
                    badgeClick: `openEditSupplierDirectPayModal(${item.directIdx})`,
                    badgeTitle: 'Редактировать предоплату',
                    docTitle: `<a class="crm-doc-link-ok" href="javascript:void(0)" onclick="openEditSupplierDirectPayModal(${item.directIdx})" title="Редактировать предоплату">Предопл.</a>`,
                    docNum: dp.docNum || 'п/п',
                    date: dp.date,
                    paidSum: item.amount,
                    supplySum: 0,
                    note: dp.note || 'Предоплата поставщику по договору',
                    canPay: false
                };
            }
            // sup_refund
            const r = item.refund;
            return {
                sortId: item.sortId,
                type: 'Возвр',
                badgeStyle: 'background:#fee2e2; color:#991b1b;',
                badgeClick: `deleteSupplierRefund(${item.refundIdx})`,
                badgeTitle: 'Удалить запись о возврате',
                docTitle: `<a href="javascript:void(0)" onclick="deleteSupplierRefund(${item.refundIdx})" style="color:var(--danger); font-weight:700; text-decoration:none;" title="Удалить запись о возврате">Удалить</a>`,
                docNum: 'Возвр.',
                date: r.date,
                paidSum: 0,
                supplySum: item.amount,
                isRefund: true,
                note: r.note || 'Возврат предоплаты от поставщика',
                canPay: false
            };
        });

        ops.sort((a, b) => b.sortId - a.sortId);
        const bottomRowsHtml = ops.map(op => {
            const payBtn = '';
            return '<tr>' +
                `<td><span class="badge" role="button" tabindex="0" style="${op.badgeStyle} cursor:pointer;" onclick="${op.badgeClick}" title="${op.badgeTitle}">${op.type}</span></td>` +
                `<td>${op.docTitle}</td>` +
                `<td class="crm-fs-12">${escapeHtml(op.docNum)}</td>` +
                `<td class="crm-nowrap-sm">${escapeHtml(op.date || '')}</td>` +
                `<td class="price-cell" style="text-align:right; color:var(--success); font-weight:700;">${op.paidSum > 0 ? '+' + op.paidSum.toFixed(2) + ' ' + curr : ''}</td>` +
                `<td class="price-cell" style="text-align:right; color:${op.isRefund ? 'var(--danger)' : '#1e40af'}; font-weight:700;">${op.supplySum > 0 ? (op.isRefund ? '-' : '') + op.supplySum.toFixed(2) + ' ' + curr : ''}</td>` +
                `<td class="crm-muted-sm">${escapeHtml(op.note)}</td>` +
                `<td class="crm-text-right">${payBtn}</td>` +
            '</tr>';
        }).join('');

        const saldo = ledger.saldo;
        const saldoLabel = saldo > 0.009
            ? `<span class="crm-success">Наша предоплата у поставщика: +${saldo.toFixed(2)} ${curr}</span>`
            : (saldo < -0.009
                ? `<span class="crm-danger">Наш долг поставщику: ${Math.abs(saldo).toFixed(2)} ${curr}</span>`
                : `<span class="crm-muted">0.00 ${curr} (расчёты закрыты)</span>`);

        const freeSupAdvForBtn = getSupplierFreeAdvance(s);
        const unpaidSupForBtn = getSupplierUnpaidSuppliesForAllocation(s);
        const canApplySupAdvance = freeSupAdvForBtn > 0.009 && unpaidSupForBtn.length > 0;
        const maxApplySupAmt = canApplySupAdvance ? Math.min(freeSupAdvForBtn, unpaidSupForBtn.reduce((sum, u) => sum + u.left, 0)) : 0;

        const reqParts = [
            s.unp ? `УНП ${s.unp}` : '',
            s.bankAccount ? `Р/с ${s.bankAccount}` : '',
            s.legalAddress || '',
            s.contact ? `Контакт: ${s.contact}` : '',
            s.phone ? `Тел: ${s.phone}` : ''
        ].filter(Boolean);

        container.innerHTML =
            '<div class="crm-page-heading"><div>' +
                `<h1>${escapeHtml(s.name)}</h1>` +
                `<p>${escapeHtml(reqParts.join(' • ') || 'Реквизиты поставщика не заполнены')}</p>` +
            '</div></div>' +
            '<div class="card" style="padding:14px 20px; margin-bottom:14px;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">' +
                    '<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">' +
                        '<button type="button" class="btn btn-outline" style="padding:6px 12px; font-size:12px;" data-page="admin-suppliers">← К списку</button>' +
                        `<span class="badge badge-yellow">Валюта: ${curr}</span>` +
                        `<span class="badge badge-green">Отсрочка: ${s.delayDays || 0} дн.</span>` +
                    '</div>' +
                        '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
                        `<button type="button" class="btn btn-success" onclick="openAdminNewSupplyModal(${idx})">+ Новая поставка</button>` +
                        `<button type="button" class="btn" onclick="openAdminSupplierPayModal(${idx})">💳 Внести платёж</button>` +
                        `<button type="button" class="btn btn-outline" onclick="exportSupplierReconciliationExcel(${idx})">📊 Сверка Excel</button>` +
                        (canApplySupAdvance ? `<button type="button" class="btn btn-outline" style="color:var(--primary); border-color:var(--primary);" onclick="applySupplierAdvanceToUnpaid(${idx})">⚡ Зачесть аванс (${maxApplySupAmt.toFixed(2)} ${curr})</button>` : '') +
                        (saldo > 0.009 ? `<button type="button" class="btn btn-outline crm-danger" onclick="refundSupplierBalance(${idx}, ${saldo.toFixed(2)})">Возврат предоплаты</button>` : '') +
                    '</div>' +

                '</div>' +
            '</div>' +
            '<div class="card" style="padding:16px 20px; margin-bottom:14px;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
                    '<h3 style="margin:0; font-size:15px;">1. Заказы поставщику в пути и аннулированные</h3>' +
                    `<span class="crm-fs-13">Заказы в пути: <strong style="color:var(--primary); font-size:15px;">${inTransitSum.toFixed(2)} ${curr}</strong></span>` +
                '</div>' +
                '<div style="max-height:240px; overflow-y:auto; border:1px solid var(--border); border-radius:8px;">' +
                    '<table>' +
                        '<thead><tr><th style="width:70px;">Сост.</th><th>Накладная</th><th>Дата</th><th class="crm-text-right">Сумма, ${curr}</th><th class="crm-text-right">Оплачено, ${curr}</th><th>Примечание</th><th class="crm-text-right">Действия</th></tr></thead>' +
                        `<tbody>${topRowsHtml || '<tr><td class="crm-table-empty" colspan="7">Нет заказов в пути или аннулированных</td></tr>'}</tbody>` +
                    '</table>' +
                '</div>' +
            '</div>' +
            '<div class="card" style="padding:16px 20px; margin-bottom:0;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
                    '<h3 style="margin:0; font-size:15px;">2. Приходные накладные и оплаты (Движение по поставщику)</h3>' +
                '</div>' +
                '<div style="max-height:270px; overflow-y:auto; border:1px solid var(--border); border-radius:8px; margin-bottom:12px;">' +
                    '<table>' +
                        '<thead><tr><th style="width:65px;">Вид</th><th>Документ</th><th>Док. / п/п</th><th>Дата док.</th><th class="crm-text-right">Оплачено нами, ${curr}</th><th class="crm-text-right">Приход товара, ${curr}</th><th>Примечание</th><th></th></tr></thead>' +
                        `<tbody>${bottomRowsHtml || '<tr><td class="crm-table-empty" colspan="8">Приходных накладных и оплат пока нет</td></tr>'}</tbody>` +
                    '</table>' +
                '</div>' +
                '<div style="display:flex; justify-content:flex-end; align-items:center; gap:24px; flex-wrap:wrap; background:#f8fafd; padding:10px 16px; border-radius:10px; border:1px solid var(--border); font-size:14px;">' +
                    `<span>Оплачено: <strong class="crm-success">${totalPaidOut.toFixed(2)} ${curr}</strong></span>` +
                    `<span>Поставлено: <strong style="color:#2C2C2C;">${totalReceivedIn.toFixed(2)} ${curr}</strong></span>` +
                    `<span style="font-size:15px;">Сальдо: <strong>${saldoLabel}</strong></span>` +
                '</div>' +
            '</div>';
    }
    async function receiveSupplyToStock(supplyId) {
        const sup = supplies.find(x => x.id === supplyId);
        if (!sup || sup.status === 'received') return;
        const ok = await showConfirm(
            `Оприходовать поставку № ${sup.docNum || sup.id} от «${sup.supplierName}» на склад? Остатки товаров будут увеличены.`,
            'Оприходование поставки',
            '📦',
            'Оприходовать'
        );
        if (!ok) return;

        (sup.items || []).forEach(it => {
            const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
            if (prod) {
                if (!isServiceProduct(prod)) prod.stock = (Number(prod.stock) || 0) + (Number(it.qty) || 0);
                if (it.cost > 0) { const _nc = +Number(it.cost).toFixed(3); if (Number(prod.lastCostPrice) > 0 && Math.abs(Number(prod.lastCostPrice) - _nc) > 0.009) prod.prevCostPrice = +Number(prod.lastCostPrice).toFixed(2); prod.lastCostPrice = _nc; }
            }
        });
        sup.status = 'received';
        if (!sup.receivedAt) sup.receivedAt = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

        safeStorageSet('b2b_supplies', supplies);
        safeStorageSet('b2b_products', products);
        renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderCatalog === 'function') renderCatalog(false);
                renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        const supSkus = new Set((sup.items || []).map(it => String(it.sku || '').trim().toLowerCase()).filter(Boolean));
        const affectedPreorders = (orders || []).filter(o => {
            if (!o || o.isShipped || o.status === 'deleted' || o.status === 'cancelled') return false;
            const info = getPreorderReadyInfo(o);
            if (!info.hasPreorder || info.readyCount === 0) return false;
            return (o.items || []).some(it => Number(it.preorderQty) > 0 && supSkus.has(String(it.sku || '').trim().toLowerCase()));
        });
        if (affectedPreorders.length > 0) {
            const listTxt = affectedPreorders.slice(0, 8).map(o => {
                const inf = getPreorderReadyInfo(o);
                return `• № ${o.invoiceNum || o.id} (${o.clientName || 'Клиент'}) — ${inf.allReady ? 'готов к отгрузке' : `на складе ${inf.readyCount}/${inf.totalPreorderCount} поз.`}`;
            }).join('\n');
            showNotice(
                `Поставка № ${sup.docNum || sup.id} оприходована!\n\nПоступили товары по предзаказам:\n${listTxt}`,
                'Предзаказы готовы к отгрузке',
                '📦'
            );
        } else {
            showNotice(`Поставка № ${sup.docNum || sup.id} оприходована, складские остатки обновлены!`, 'Товар на складе', '✅');
        }
    }


    function getSupplyDeletionLockInfo(sup) {
        if (!sup || sup.status !== 'received') return { locked: false, shippedHits: [], reserveHits: [] };
        const supIdStr = String(sup.id);
        const shippedHits = [];
        const reserveHits = [];

        // 1. Проверяем отгруженные накладные с привязкой к этой поставке (batchAllocations)
        (orders || []).forEach(o => {
            if (!o || o.status === 'deleted' || !o.isShipped) return;
            (o.items || []).forEach(it => {
                if (!Array.isArray(it.batchAllocations)) return;
                const matchedQty = it.batchAllocations
                    .filter(a => a && String(a.supplyId) === supIdStr && (Number(a.qty) || 0) > 0)
                    .reduce((sum, a) => sum + (Number(a.qty) || 0), 0);
                if (matchedQty > 0) {
                    shippedHits.push({
                        orderId: o.id,
                        sku: it.sku,
                        qty: matchedQty,
                        unit: it.unit || 'шт.'
                    });
                }
            });
        });

        // 2. Проверяем активные резервы по позициям этого прихода
        const now = Date.now();
        const activeReserves = (orders || []).filter(o =>
            o && o.status === 'reserved' && !o.isShipped && o.expiresAt > now
        );
        const seenSkus = new Set();
        (sup.items || []).forEach(it => {
            const sku = String(it.sku || '').trim();
            const key = sku.toLowerCase();
            if (!key || seenSkus.has(key)) return;
            seenSkus.add(key);

            const matchingOrders = [];
            let reservedQty = 0;
            activeReserves.forEach(o => {
                const _oMatches = (o.items || []).filter(i => String(i.sku || '').trim().toLowerCase() === key);
                const oItem = _oMatches.length ? { qty: _oMatches.reduce((ss, x) => ss + (Number(x.qty) || 0), 0), stockQty: _oMatches.reduce((ss, x) => ss + (x.stockQty !== undefined ? Number(x.stockQty) : Number(x.qty)), 0) } : null;
                if (!oItem) return;
                const lockedQty = oItem.stockQty !== undefined ? Number(oItem.stockQty) : Number(oItem.qty);
                if (lockedQty > 0) {
                    reservedQty += lockedQty;
                    matchingOrders.push({ orderId: o.id, qty: lockedQty, unit: oItem.unit || it.unit || 'шт.' });
                }
            });

            if (reservedQty > 0) {
                const otherRemaining = (typeof getAvailableSupplyBatchesForSku === 'function'
                    ? getAvailableSupplyBatchesForSku(sku)
                    : []
                )
                    .filter(b => String(b.supplyId) !== supIdStr)
                    .reduce((sum, b) => sum + (Number(b.remainingQty) || 0), 0);
                if (otherRemaining < reservedQty) {
                    reserveHits.push({
                        sku,
                        reservedQty,
                        otherRemaining,
                        orders: matchingOrders
                    });
                }
            }
        });

        return {
            locked: shippedHits.length > 0 || reserveHits.length > 0,
            shippedHits,
            reserveHits
        };
    }

    function formatSupplyLockMessage(sup, lockInfo, actionLabel) {
        const lines = [];
        lines.push(`Нельзя ${actionLabel} приходную накладную № ${sup.docNum || sup.id}:`);
        if (lockInfo.shippedHits.length > 0) {
            const preview = lockInfo.shippedHits.slice(0, 6)
                .map(h => `• Отгружено: накладная № ${h.orderId} — ${h.sku} (${h.qty} ${h.unit})`)
                .join('\n');
            lines.push(preview + (lockInfo.shippedHits.length > 6 ? `\n• ...и ещё ${lockInfo.shippedHits.length - 6} поз.` : ''));
        }
        if (lockInfo.reserveHits.length > 0) {
            const preview = lockInfo.reserveHits.slice(0, 6)
                .map(r => {
                    const ordList = r.orders.map(o => `№ ${o.orderId} (${o.qty})`).join(', ');
                    return `• В резерве: ${r.sku} — ${r.reservedQty} (счета: ${ordList})`;
                })
                .join('\n');
            lines.push(preview + (lockInfo.reserveHits.length > 6 ? `\n• ...и ещё ${lockInfo.reserveHits.length - 6} поз.` : ''));
        }
        lines.push('Сначала отмените/измените связанные отгрузки или снимите резервы.');
        return lines.join('\n');
    }

    async function deleteSupplyWithAdminPass(supplyId) {
        const sup = supplies.find(x => x.id === supplyId);
        if (!sup) return;
        const lockInfo = getSupplyDeletionLockInfo(sup);
        if (lockInfo.locked) {
            showNotice(formatSupplyLockMessage(sup, lockInfo, 'удалить'), 'Операция заблокирована', '🔒');
            return;
        }
        const pass = await showPrompt('Для аннулирования документа поставки введите пароль администратора:', 'Аннулирование поставки', 'password', 'Введите пароль администратора');
        if (pass === null) return;
        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }
        const reason = await showPrompt('Укажите причину аннулирования:', 'Причина', 'text', 'Причина удаления', 'Ошибка при оформлении');
        if (reason === null) return;

        if (sup.status === 'received') {
            (sup.items || []).forEach(it => {
                const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
                if (prod) prod.stock = Math.max(0, (Number(prod.stock) || 0) - (Number(it.qty) || 0));
            });
            safeStorageSet('b2b_products', products);
        }
        sup.status = 'deleted';
        sup.deleteReason = reason.trim() || 'Ошибка при оформлении';
        safeStorageSet('b2b_supplies', supplies);
        renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
                renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        showNotice(`Документ поставки № ${sup.docNum || sup.id} аннулирован.`, 'Аннулировано', '🗑️');
    }

    function openAdminSupplierPayModal(supIdx = null, supplyId = null) {
        if (!suppliers || suppliers.length === 0) return;
        const sel = document.getElementById('supPaySupplierSelect');
        if (!sel) return;
        sel.innerHTML = suppliers.map((s, i) => `<option value="${i}">${s.name} (${s.currency || 'EUR'})</option>`).join('');
        if (supIdx !== null && supIdx !== undefined && suppliers[supIdx]) sel.value = String(supIdx);
        else if (window.activeSupplierCardIdx !== null && window.activeSupplierCardIdx !== undefined) sel.value = String(window.activeSupplierCardIdx);
        else sel.value = '0';

        _upgradeDateInputsToCalendar(); document.getElementById('supPayDate').value = _todayIsoDate();
        const _supMethodEl = document.getElementById('supPayMethod');
        if (_supMethodEl) _supMethodEl.dataset.pendingReset = '1';
        document.getElementById('supPayDocNum').value = '';
        document.getElementById('supPayNote').value = '';

        onSupPaySupplierChange(supplyId);
        document.getElementById('adminSupplierPayModal').style.display = 'flex';
    }

    function closeAdminSupplierPayModal() {
        document.getElementById('adminSupplierPayModal').style.display = 'none';
    }

    function getSupplierFreeAdvance(s) {
        if (!s) return 0;
        const freeAdvance = Array.isArray(s.directPayments)
            ? s.directPayments.reduce((sum, dp) => sum + Math.max(0, Number(dp.amount) || 0), 0)
            : 0;
        const alreadyRefunded = Array.isArray(s.refundHistory)
            ? s.refundHistory.reduce((sum, r) => sum + Math.max(0, Number(r.amount) || 0), 0)
            : 0;
        return Math.max(0, +(freeAdvance - alreadyRefunded).toFixed(2));
    }

    function getSupplierUnpaidSuppliesForAllocation(s) {
        if (!s) return [];
        const supList = supplies.filter(x => isSupplyForSupplier(x, s) && x.status !== 'deleted');
        const list = [];
        supList.forEach(x => {
            const info = getSupplierPaidInfo(x);
            if (info.left <= 0.009) return;
            const isReceived = x.status === 'received';
            list.push({
                supply: x,
                total: info.total,
                paid: info.paid,
                left: info.left,
                priority: isReceived ? 1 : 2,
                sortTs: parseRuDateToTs(isReceived ? (x.receivedAt || x.date) : x.date, x.id)
            });
        });
        list.sort((a, b) => (a.priority - b.priority) || (a.sortTs - b.sortTs) || (a.supply.id - b.supply.id));
        return list;
    }

    function applyPaymentToSupply(supply, amount, meta) {
        const payVal = +Number(amount).toFixed(2);
        if (!supply || payVal <= 0.009) return { applied: 0, becameFull: false };
        if (!Array.isArray(supply.payments)) supply.payments = [];
        supply.payments.push({
            amount: payVal,
            date: meta.date,
            docNum: meta.docNum || 'п/п',
            method: meta.method || 'Безнал (р/с)',
            accountId: meta.accountId || '',
            currency: meta.currency || '',
            note: meta.note || ''
        });
        const info = getSupplierPaidInfo(supply);
        supply.paidAmount = info.paid;
        return { applied: payVal, becameFull: info.isFull, left: info.left };
    }

    function ensureSupplierPaymentAllocationUI() {
        if (document.getElementById('supPayAllocWrap')) return;
        const docNumEl = document.getElementById('supPayDocNum');
        if (!docNumEl || !docNumEl.parentElement || !docNumEl.parentElement.parentElement) return;
        const grid = docNumEl.parentElement.parentElement;
        const wrap = document.createElement('div');
        wrap.id = 'supPayAllocWrap';
        wrap.style.gridColumn = '1 / -1';
        wrap.innerHTML =
            '<label>Распределение оплаты</label>' +
            '<select id="supPayAllocMode" onchange="onSupPayAllocChange()">' +
                '<option value="fifo">Автоматически закрывать неоплаченные (FIFO)</option>' +
                '<option value="supply">Конкретная поставка / накладная</option>' +
                '<option value="advance">Без привязки (в свободный аванс)</option>' +
            '</select>' +
            '<div id="supPayDocSelectWrap" style="display:none; margin-top:8px;">' +
                '<label class="crm-fs-12">Выберите поставку или приходную накладную</label>' +
                '<select id="supPayDocSelect" onchange="onSupPayDocChange()"></select>' +
            '</div>' +
            '<div id="supPayAllocHint" style="margin-top:6px; font-size:11px; color:var(--text-muted);"></div>';
        grid.appendChild(wrap);
    }

    function updateSupPayAllocHint() {
        const hintEl = document.getElementById('supPayAllocHint');
        if (!hintEl) return;
        const idx = parseInt(document.getElementById('supPaySupplierSelect')?.value, 10);
        const s = suppliers[idx];
        if (!s) return;
        const curr = s.currency || 'EUR';
        const mode = document.getElementById('supPayAllocMode')?.value || 'fifo';
        const unpaid = getSupplierUnpaidSuppliesForAllocation(s);
        const freeAdv = getSupplierFreeAdvance(s);

        if (mode === 'advance') {
            hintEl.textContent = `Вся сумма зачислится в свободную предоплату поставщику (текущий свободный аванс: ${freeAdv.toFixed(2)} ${curr}).`;
        } else if (mode === 'supply') {
            const supId = parseInt(document.getElementById('supPayDocSelect')?.value, 10);
            const target = unpaid.find(u => u.supply.id === supId);
            if (target) {
                const kind = target.supply.status === 'received' ? 'приходную накладную' : 'заказ в пути';
                hintEl.textContent = `Оплата пойдёт на ${kind} № ${target.supply.docNum || target.supply.id} (остаток ${target.left.toFixed(2)} ${curr}). Излишек — в свободный аванс.`;
            } else {
                hintEl.textContent = 'Неоплаченных поставок нет — вся сумма пойдёт в свободный аванс.';
            }
        } else {
            if (unpaid.length > 0) {
                const totalUnpaid = unpaid.reduce((sum, u) => sum + u.left, 0);
                hintEl.textContent = `Сначала закроются оприходованные накладные, затем заказы в пути (всего ${unpaid.length} шт. на ${totalUnpaid.toFixed(2)} ${curr}). Остаток — в свободный аванс.`;
            } else {
                hintEl.textContent = 'У поставщика нет неоплаченных поставок — сумма зачислится в свободный аванс.';
            }
        }
    }

    function onSupPayAllocChange() {
        const mode = document.getElementById('supPayAllocMode')?.value || 'fifo';
        const docWrap = document.getElementById('supPayDocSelectWrap');
        if (docWrap) docWrap.style.display = mode === 'supply' ? 'block' : 'none';
        updateSupPayAllocHint();
    }

    function onSupPaySupplierChange() {
        ensureSupplierPaymentAllocationUI();
        const idx = parseInt(document.getElementById('supPaySupplierSelect')?.value, 10);
        const s = suppliers[idx];
        if (!s) return;
        const curr = s.currency || 'EUR';
        const lbl = document.getElementById('supPayCurrLabel');
        if (lbl) lbl.textContent = curr;
        const methodSel = document.getElementById('supPayMethod');
        if (methodSel) {
            const finState = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
            const accs = Array.isArray(finState.accounts) ? finState.accounts : [];
            const defaultAccId = typeof _finFindAccountIdByCurrency === 'function' && accs.length
                ? _finFindAccountIdByCurrency(accs, curr)
                : '';
            const optsHtml = accs.map(a =>
                `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${escapeHtml(a.currency)})</option>`
            ).join('') + '<option value="Взаимозачёт">Взаимозачёт</option>';
            methodSel.innerHTML = optsHtml;
            methodSel.value = defaultAccId || (accs[0] ? accs[0].id : 'Взаимозачёт');
            delete methodSel.dataset.pendingReset;
        }

        const saldo = getSupplierRealSaldo(s);
        const ourDebt = saldo < -0.009 ? Math.abs(saldo) : 0;
        const unpaid = getSupplierUnpaidSuppliesForAllocation(s);

        const docSel = document.getElementById('supPayDocSelect');
        if (docSel) {
            if (unpaid.length === 0) {
                docSel.innerHTML = '<option value="">Нет неоплаченных поставок</option>';
            } else {
                docSel.innerHTML = unpaid.map(u => {
                    const kind = u.supply.status === 'received' ? 'Приход' : 'В пути';
                    return `<option value="${u.supply.id}">${kind} № ${escapeHtml(u.supply.docNum || u.supply.id)} от ${escapeHtml(u.supply.date || '')} — ост. ${u.left.toFixed(2)} ${curr} (из ${u.total.toFixed(2)})</option>`;
                }).join('');
            }
        }

        const modeSel = document.getElementById('supPayAllocMode');
        if (modeSel) {
            modeSel.value = unpaid.length > 0 ? 'fifo' : 'advance';
        }
        onSupPayAllocChange();

        const amtInp = document.getElementById('supPayAmount');
        if (amtInp) {
            if (ourDebt > 0) amtInp.value = ourDebt.toFixed(2);
            else if (unpaid.length > 0) amtInp.value = unpaid[0].left.toFixed(2);
            else amtInp.value = '';
        }
    }

    function onSupPayDocChange() {
        const idx = parseInt(document.getElementById('supPaySupplierSelect')?.value, 10);
        const s = suppliers[idx];
        const supId = parseInt(document.getElementById('supPayDocSelect')?.value, 10);
        if (s && supId) {
            const target = getSupplierUnpaidSuppliesForAllocation(s).find(u => u.supply.id === supId);
            const amtInp = document.getElementById('supPayAmount');
            if (target && amtInp) amtInp.value = target.left.toFixed(2);
        }
        updateSupPayAllocHint();
    }

    async function submitAdminSupplierPayment() {
        const idx = parseInt(document.getElementById('supPaySupplierSelect')?.value, 10);
        const s = suppliers[idx];
        if (!s) return;
        const rawAmt = parseFloat(String(document.getElementById('supPayAmount').value).replace(',', '.'));
        if (isNaN(rawAmt) || rawAmt <= 0) {
            showNotice('Укажите сумму платежа больше 0.', 'Ошибка суммы', '⚠️');
            return;
        }
        const paySum = +rawAmt.toFixed(2);
        const curr = s.currency || 'EUR';
        const methodRaw = document.getElementById('supPayMethod').value || 'Взаимозачёт';
        const finState = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
        const selectedAcc = (finState.accounts || []).find(a => a.id === methodRaw) || null;
        const methodLabel = selectedAcc ? `${selectedAcc.name} (${selectedAcc.currency})` : methodRaw;
        const selectedAccountId = selectedAcc ? selectedAcc.id : '';
        if (selectedAccountId && typeof confirmFinanceNegativeBalance === 'function') {
            const okSupBal = await confirmFinanceNegativeBalance(selectedAccountId, paySum, `Оплата поставщику ${s.name}`);
            if (!okSupBal) return;
        }
        const docNum = (document.getElementById('supPayDocNum').value || '').trim() || (methodRaw === 'Взаимозачёт' ? 'Акт' : 'п/п');
        const customNote = (document.getElementById('supPayNote').value || '').trim();
        const dateStr = _anyDateToRu(document.getElementById('supPayDate').value || '') || new Date().toLocaleDateString('ru-RU');
        const allocMode = document.getElementById('supPayAllocMode')?.value || 'fifo';

        let remaining = paySum;
        let touchedSupplies = false;
        const allocatedParts = [];

        if (allocMode === 'fifo') {
            const unpaid = getSupplierUnpaidSuppliesForAllocation(s);
            for (const item of unpaid) {
                if (remaining <= 0.009) break;
                const take = +Math.min(remaining, item.left).toFixed(2);
                const note = customNote ? `${methodLabel}: ${customNote}` : `${methodLabel}: Автозачёт`;
                applyPaymentToSupply(item.supply, take, { date: dateStr, docNum, method: methodLabel, accountId: selectedAccountId, currency: curr, note });
                allocatedParts.push(`№${item.supply.docNum || item.supply.id} (${take.toFixed(2)} ${curr})`);
                remaining = +(remaining - take).toFixed(2);
                touchedSupplies = true;
            }
        } else if (allocMode === 'supply') {
            const supId = parseInt(document.getElementById('supPayDocSelect')?.value, 10);
            const target = getSupplierUnpaidSuppliesForAllocation(s).find(u => u.supply.id === supId);
            if (target && target.left > 0.009) {
                const take = +Math.min(remaining, target.left).toFixed(2);
                const note = customNote ? `${methodLabel}: ${customNote}` : `${methodLabel}: Оплата поставке`;
                applyPaymentToSupply(target.supply, take, { date: dateStr, docNum, method: methodLabel, accountId: selectedAccountId, currency: curr, note });
                allocatedParts.push(`№${target.supply.docNum || target.supply.id} (${take.toFixed(2)} ${curr})`);
                remaining = +(remaining - take).toFixed(2);
                touchedSupplies = true;
            }
        }

        if (remaining > 0.009) {
            if (!Array.isArray(s.directPayments)) s.directPayments = [];
            s.directPayments.push({
                createdAt: Date.now(),
                date: dateStr,
                amount: remaining,
                docNum,
                accountId: selectedAccountId,
                method: methodLabel,
                currency: curr,
                note: customNote
                    ? `${methodLabel}: ${customNote}${allocatedParts.length ? ' (остаток в аванс)' : ''}`
                    : `${methodLabel}: ${allocatedParts.length ? 'Остаток в аванс' : 'Оплата / аванс'}`
            });
        }

        if (touchedSupplies) safeStorageSet('b2b_supplies', supplies);
        safeStorageSet('b2b_suppliers', suppliers);
        closeAdminSupplierPayModal();
        renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();

        const msgParts = [];
        if (allocatedParts.length) msgParts.push(`Закрыто по поставкам: ${allocatedParts.join(', ')}.`);
        if (remaining > 0.009) msgParts.push(`В свободный аванс: ${remaining.toFixed(2)} ${curr}.`);
        showNotice(`Оплата поставщику «${s.name}» на сумму ${paySum.toFixed(2)} ${curr} проведена. ${msgParts.join(' ')}`, 'Платёж проведён', '✅');
    }

    async function applySupplierAdvanceToUnpaid(idx) {
        const s = suppliers[idx];
        if (!s) return;
        const curr = s.currency || 'EUR';
        const freeAdv = getSupplierFreeAdvance(s);
        const unpaid = getSupplierUnpaidSuppliesForAllocation(s);
        if (freeAdv <= 0.009 || unpaid.length === 0) {
            showNotice('Нет свободного аванса или неоплаченных поставок для зачёта.', 'Нечего зачесть', 'ℹ️');
            return;
        }
        const totalUnpaid = +unpaid.reduce((sum, u) => sum + u.left, 0).toFixed(2);
        const toApply = +Math.min(freeAdv, totalUnpaid).toFixed(2);

        const ok = await showConfirm(
            `Зачесть ${toApply.toFixed(2)} ${curr} из свободного аванса у поставщика «${s.name}» в счёт закрытия неоплаченных поставок (${unpaid.length} шт., оприходованные накладные в приоритете)? Общее сальдо не изменится.`,
            'Зачёт аванса поставщику',
            '✅'
        );
        if (!ok) return;

        let toDeduct = toApply;
        const srcDocNums = [];
        if (Array.isArray(s.directPayments)) {
            s.directPayments.sort((a, b) => (a.createdAt || parseRuDateToTs(a.date, 0)) - (b.createdAt || parseRuDateToTs(b.date, 0)));
            for (let i = 0; i < s.directPayments.length && toDeduct > 0.009; i++) {
                const dp = s.directPayments[i];
                const amt = +(Number(dp.amount) || 0).toFixed(2);
                if (amt <= 0.009) continue;
                const take = +Math.min(toDeduct, amt).toFixed(2);
                dp.amount = +(amt - take).toFixed(2);
                if (dp.docNum && !srcDocNums.includes(dp.docNum)) srcDocNums.push(dp.docNum);
                toDeduct = +(toDeduct - take).toFixed(2);
            }
            s.directPayments = s.directPayments.filter(dp => (Number(dp.amount) || 0) > 0.009);
        }

        const actuallyMoved = +(toApply - toDeduct).toFixed(2);
        let remaining = actuallyMoved;
        const nowStr = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        const docLabel = srcDocNums.length ? srcDocNums.join(', ') : 'Аванс';
        const closedParts = [];

        for (const item of unpaid) {
            if (remaining <= 0.009) break;
            const take = +Math.min(remaining, item.left).toFixed(2);
            applyPaymentToSupply(item.supply, take, {
                date: nowStr,
                docNum: docLabel,
                method: 'Взаимозачёт',
                note: 'Перенос из свободного аванса'
            });
            closedParts.push(`№${item.supply.docNum || item.supply.id} (${take.toFixed(2)} ${curr})`);
            remaining = +(remaining - take).toFixed(2);
        }

        if (remaining > 0.009) {
            if (!Array.isArray(s.directPayments)) s.directPayments = [];
            s.directPayments.push({
                createdAt: Date.now(),
                date: nowStr,
                amount: remaining,
                docNum: docLabel,
                note: 'Остаток свободного аванса'
            });
        }

        safeStorageSet('b2b_supplies', supplies);
        safeStorageSet('b2b_suppliers', suppliers);

        renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        showNotice(`Зачтено ${actuallyMoved.toFixed(2)} ${curr} из аванса по поставкам: ${closedParts.join(', ')}.`, 'Аванс зачтён', '✅');
    }

    async function refundSupplierBalance(idx, maxSum) {
        const s = suppliers[idx];
        if (!s) return;
        const curr = s.currency || 'EUR';
        const rawVal = await showPrompt(
            `У поставщика «${s.name}» числится ваша предоплата ${Number(maxSum).toFixed(2)} ${curr}. Укажите сумму возврата от поставщика:`,
            'Возврат предоплаты от поставщика',
            'number',
            `Сумма в ${curr}`,
            Number(maxSum).toFixed(2)
        );
        if (rawVal === null) return;
        const refSum = parseFloat(String(rawVal).replace(',', '.'));
        if (isNaN(refSum) || refSum <= 0 || refSum > Number(maxSum) + 0.01) {
            showNotice(`Укажите сумму от 0.01 до ${Number(maxSum).toFixed(2)} ${curr}.`, 'Ошибка суммы', '⚠️');
            return;
        }
        if (!Array.isArray(s.refundHistory)) s.refundHistory = [];
        const _fsRefSup = typeof ensureFinanceState === 'function' ? ensureFinanceState() : { accounts: [] };
        const _refSupAccId = (typeof _finFindAccountIdByCurrency === 'function' && _fsRefSup.accounts.length)
            ? _finFindAccountIdByCurrency(_fsRefSup.accounts, curr) : '';
        s.refundHistory.push({
            createdAt: Date.now(),
            date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            amount: +refSum.toFixed(2),
            accountId: _refSupAccId,
            currency: curr,
            note: `возврат от поставщика (${curr})`
        });
        safeStorageSet('b2b_suppliers', suppliers);
        renderSuppliersTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        showNotice(`Возврат ${refSum.toFixed(2)} ${curr} от поставщика зафиксирован.`, 'Возврат учтён', '✅');
    }

    function exportSupplierReconciliationExcel(idx) {
        if (!requireXlsx()) return;
        const s = suppliers[idx];
        if (!s) return;
        const curr = s.currency || 'EUR';
        const rows = [
            ['АКТ СВЕРКИ ВЗАИМОРАСЧЕТОВ С ПОСТАВЩИКОМ'],
            [`Покупатель: ${settings.companyName || ''}`],
            [`Поставщик: ${s.name} ${s.unp ? '(УНП ' + s.unp + ')' : ''}`],
            [`Валюта расчётов: ${curr} • Дата: ${new Date().toLocaleDateString('ru-RU')}`],
            [''],
            ['Дата', 'Документ / Операция', '№ Документа', `Оплачено нами (${curr})`, `Поставлено товара / Возвраты (${curr})`]
        ];
        const ledger = buildSupplierLedger(s);
        const paidSum = ledger.paidTotal;
        const recSum = ledger.receivedTotal;
        const saldo = ledger.saldo;

        ledger.ops
            .slice()
            .sort((a, b) => a.sortId - b.sortId)
            .forEach(item => {
                if (item.kind === 'receipt') {
                    const x = item.supply;
                    rows.push([x.receivedAt || x.date, 'Приходная накладная', `№ ${x.docNum || x.id}`, '', item.amount]);
                } else if (item.kind === 'sup_pay') {
                    const x = item.supply;
                    const p = item.payment;
                    rows.push([p.date || x.date, p.note || 'Оплата по поставке', p.docNum || 'п/п', item.amount, '']);
                } else if (item.kind === 'sup_pay_legacy') {
                    const x = item.supply;
                    rows.push([x.date, 'Оплата по поставке', `№ ${x.docNum || x.id}`, item.amount, '']);
                } else if (item.kind === 'sup_direct_pay') {
                    const dp = item.payment;
                    rows.push([dp.date || '', dp.note || 'Предоплата по договору', dp.docNum || 'п/п', item.amount, '']);
                } else if (item.kind === 'sup_refund') {
                    const r = item.refund;
                    rows.push([r.date || '', r.note || 'Возврат предоплаты от поставщика', 'Возвр.', '', item.amount]);
                }
            });

        rows.push(['ИТОГО ОБОРОТЫ:', '', '', paidSum, recSum]);
        rows.push([
            saldo >= 0 ? 'САЛЬДО (Наша предоплата):' : 'САЛЬДО (Наш долг поставщику):',
            '', '',
            saldo >= 0 ? Math.abs(saldo) : '',
            saldo < 0 ? Math.abs(saldo) : ''
        ]);

        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 18 }, { wch: 32 }, { wch: 16 }, { wch: 24 }, { wch: 30 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Сверка с поставщиком');
        XLSX.writeFile(wb, `Sverka_Postavshik_${s.name.replace(/[^a-zA-Zа-яА-Я0-9]/g, '_')}.xlsx`);
    }

    let adminSupplyCart = {};

    function openAdminNewSupplyModal(supIdx = null) {
        if (!suppliers || suppliers.length === 0) {
            showNotice('Сначала добавьте хотя бы одного поставщика.', 'Нет поставщиков', '⚠️');
            return;
        }
        const sel = document.getElementById('supplySupplierSelect');
        if (!sel) return;
        sel.innerHTML = suppliers.map((s, i) => `<option value="${i}">${s.name} (${s.currency || 'EUR'})</option>`).join('');
        if (supIdx !== null && supIdx !== undefined && suppliers[supIdx]) sel.value = String(supIdx);
        else if (window.activeSupplierCardIdx !== null && window.activeSupplierCardIdx !== undefined) sel.value = String(window.activeSupplierCardIdx);
        else sel.value = '0';

        adminSupplyCart = {};
        window._lastSupplyImportOrder = null;
        window._pendingSupplyNewProducts = {};
        window._pendingSupplyProductUpdates = {};
        document.getElementById('supplyStatusSelect').value = 'in_transit';
        document.getElementById('supplyDocNumInput').value = '';
        _upgradeDateInputsToCalendar(); document.getElementById('supplyDateInput').value = _todayIsoDate();
        document.getElementById('supplyNoteInput').value = '';
        document.getElementById('supplyProdSearch').value = '';
        onSupplySupplierChange();
        document.getElementById('adminNewSupplyModal').style.display = 'flex';
    }

    function closeAdminNewSupplyModal() {
        window._pendingSupplyNewProducts = {};
        window._pendingSupplyProductUpdates = {};
        window._lastSupplyImportOrder = null;
        document.getElementById('adminNewSupplyModal').style.display = 'none';
    }

    function onSupplySupplierChange() {
        const idx = parseInt(document.getElementById('supplySupplierSelect')?.value, 10);
        const s = suppliers[idx];
        const curr = s ? (s.currency || 'EUR') : 'EUR';
        const lbl = document.getElementById('supplyCurrLabel');
        if (lbl) lbl.textContent = curr;
        renderSupplyProductsList();
        updateSupplyTotals();
    }

    function renderSupplyProductsList() {
        const tbody = document.getElementById('supplyProductsBody');
        if (!tbody) return;
        const idx = parseInt(document.getElementById('supplySupplierSelect')?.value, 10);
        const curr = suppliers[idx]?.currency || 'EUR';
        const sTbl = tbody.closest('table');
        const sHeadRow = sTbl ? sTbl.querySelector('thead tr') : null;
        if (sHeadRow) {
            sHeadRow.innerHTML =
                '<th style="width:140px;">Артикул</th>' +
                '<th style="width:30%; max-width:320px;">Наименование</th>' +
                '<th style="text-align:center; width:78px;">Уп. норма</th>' +
                '<th style="text-align:center; width:115px;">Текущий остаток</th>' +
                '<th style="text-align:right; width:108px;">Цена закупки</th>' +
                '<th style="text-align:center; width:104px;">Кол-во прихода</th>' +
                '<th style="text-align:right; width:124px;">Итого</th>';
        }
        if (sTbl && !sTbl.querySelector('#supplyTableFooterRow')) {
            let tfoot = sTbl.querySelector('tfoot');
            if (!tfoot) {
                tfoot = document.createElement('tfoot');
                sTbl.appendChild(tfoot);
            }
            tfoot.innerHTML =
                '<tr id="supplyTableFooterRow" style="position:sticky; bottom:0; background:#f8fafd; border-top:2px solid #cbd5e1; z-index:2;">' +
                    '<td colspan="5" style="text-align:right; font-weight:700; font-size:13px; color:#334155; padding:10px 12px;">Итого по инвойсу:</td>' +
                    '<td id="supplyTableTotalUnits" style="text-align:center; font-weight:700; font-size:13px; color:#0f172a; padding:10px 8px; font-variant-numeric:tabular-nums;">0</td>' +
                    '<td id="supplyTableTotalSum" style="text-align:right; font-weight:700; font-size:13.5px; color:#2C2C2C; padding:10px 12px; white-space:nowrap; font-variant-numeric:tabular-nums;">0.00 EUR</td>' +
                '</tr>';
        }
        if (typeof ensureNewSupplyAddSkuButton === 'function') ensureNewSupplyAddSkuButton();
        const search = (document.getElementById('supplyProdSearch')?.value || '').trim().toLowerCase();
        const _pendingList = Object.values(window._pendingSupplyNewProducts || {});
        const _combinedSupplyProducts = (products || []).concat(_pendingList);
        let allMatches = _combinedSupplyProducts.filter(p =>
            String(p.sku || '').toLowerCase().includes(search) || String(p.name || '').toLowerCase().includes(search)
        );
        if (Array.isArray(window._lastSupplyImportOrder) && window._lastSupplyImportOrder.length > 0) {
            const ordMap = {};
            window._lastSupplyImportOrder.forEach((sk, i) => { ordMap[String(sk).toLowerCase()] = i; });
            allMatches = allMatches.slice().sort((a, b) => {
                const ia = Object.prototype.hasOwnProperty.call(ordMap, String(a.sku).toLowerCase()) ? ordMap[String(a.sku).toLowerCase()] : 999999;
                const ib = Object.prototype.hasOwnProperty.call(ordMap, String(b.sku).toLowerCase()) ? ordMap[String(b.sku).toLowerCase()] : 999999;
                return ia - ib;
            });
        }
        const filtered = allMatches.slice(0, 60);
        const moreRow = allMatches.length > 60
            ? `<tr><td colspan="7" style="text-align:center; font-size:12px; color:var(--text-muted); background:#f8fafd; padding:10px;">Показано 60 из ${allMatches.length} найденных позиций — уточните поиск, чтобы увидеть остальные.</td></tr>`
            : (allMatches.length === 0 ? `<tr><td colspan="7" style="text-align:center; font-size:13px; color:var(--text-muted); padding:16px;">Товары не найдены <button type="button" class="btn btn-outline crm-btn-xs" style="margin-left:8px;" onclick="openNewSupplySkuModal(document.getElementById('supplyProdSearch')?.value || '')">+ Добавить артикул${search ? ` «${escapeHtml(document.getElementById('supplyProdSearch')?.value.trim() || '')}»` : ''}</button></td></tr>` : '');

        tbody.innerHTML = filtered.map(p => {
            const safeSku = escapeJsStr(p.sku);
            const entry = adminSupplyCart[p.sku] || { qty: '', cost: Number(p.lastCostPrice ?? 0).toFixed(3) };
            const qtyNum = parseInt(entry.qty, 10) || 0;
            const costNum = parseFloat(entry.cost) || 0;
            const rowSum = qtyNum > 0 ? qtyNum * costNum : 0;
            return '<tr>' +
                `<td><strong>${escapeHtml(p.sku)}</strong>${p._isDraftNew ? ' <span class="badge" style="background:#eef2ff;color:#4338ca;font-size:10px;padding:1px 5px;vertical-align:middle;" title="Попадёт в прайс-лист только после нажатия «Провести документ»">Новый</span>' : ''}</td>` +
                `<td style="max-width:320px; word-break:break-word;">${escapeHtml(p.name)}</td>` +
                `<td class="crm-text-center">${formatPackQtyBadge(p)}</td>` +
                `<td class="crm-text-center"><span class="badge badge-green">${p.stock || 0} ${escapeHtml(p.unit || 'шт.')}</span></td>` +
                `<td class="crm-text-right"><input type="number" step="0.001" min="0" value="${entry.cost}" oninput="setSupplyItemCost('${safeSku}', this.value, this, false)" onchange="setSupplyItemCost('${safeSku}', this.value, this, true)" style="width:94px; min-height:30px; padding:3px 6px; text-align:right;"></td>` +
                `<td class="crm-text-center"><input type="number" class="qty-input" min="0" value="${entry.qty}" placeholder="0" oninput="setSupplyItemQty('${safeSku}', this.value, this, false)" onchange="setSupplyItemQty('${safeSku}', this.value, this, true)" onkeydown="handleNewSupplyQtyKey(event, '${safeSku}', this)"></td>` +
                `<td class="crm-text-right supply-row-total" style="font-weight:600; white-space:nowrap; font-variant-numeric:tabular-nums; color:${rowSum > 0 ? '#0f172a' : 'var(--text-muted)'};">${rowSum > 0 ? `${rowSum.toFixed(2)} ${escapeHtml(curr)}` : '—'}</td>` +
            '</tr>';
        }).join('') + moreRow;
        updateSupplyTotals();
    }

    function ensureNewSupplyAddSkuButton() {
        if (document.getElementById('supplyAddNewSkuBtn')) return;
        const sInp = document.getElementById('supplyProdSearch');
        if (!sInp || !sInp.parentElement) return;
        const lbl = sInp.parentElement.querySelector('label');
        if (lbl) {
            lbl.style.display = 'flex';
            lbl.style.justifyContent = 'space-between';
            lbl.style.alignItems = 'center';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'supplyAddNewSkuBtn';
            btn.className = 'btn btn-outline';
            btn.style.cssText = 'padding:1px 8px; font-size:11px; min-height:22px; line-height:1.2; font-weight:600;';
            btn.textContent = '+ Артикул';
            btn.onclick = () => openNewSupplySkuModal(sInp.value || '');
            lbl.appendChild(btn);
        }
    }

    function openNewSupplySkuModal(prefill) {
        let modal = document.getElementById('newSupplySkuModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'newSupplySkuModal';
            modal.className = 'modal';
            modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2100; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
            document.body.appendChild(modal);
        }
        const idx = parseInt(document.getElementById('supplySupplierSelect')?.value, 10);
        const curr = (suppliers[idx] && suppliers[idx].currency) ? suppliers[idx].currency : 'EUR';
        const pf = String(prefill || '').trim();
        modal.innerHTML =
            `<div class="modal-content" style="background:#fff; border-radius:12px; max-width:520px; width:95vw; padding:20px 22px;">` +
                `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">` +
                    `<h3 style="margin:0; font-size:17px;">+ Новый артикул в поставку</h3>` +
                    `<button type="button" class="btn btn-outline crm-btn-xs" onclick="document.getElementById('newSupplySkuModal').style.display='none'">✕</button>` +
                `</div>` +
                `<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">` +
                    `<div><label style="font-size:12px; font-weight:600;">Артикул *</label><input type="text" id="nssSku" value="${escapeHtml(pf)}" placeholder="например: B01102.50.93"></div>` +
                    `<div><label style="font-size:12px; font-weight:600;">Ед. изм.</label><input type="text" id="nssUnit" value="шт." placeholder="шт. / компл"></div>` +
                    `<div style="grid-column:1/-1;"><label style="font-size:12px; font-weight:600;">Наименование *</label><input type="text" id="nssName" placeholder="Название товара"></div>` +
                    `<div><label style="font-size:12px; font-weight:600;">Закупочная цена (${escapeHtml(curr)})</label><input type="number" step="0.001" min="0" id="nssCost" value="0.00"></div>` +
                    `<div><label style="font-size:12px; font-weight:600;">Количество *</label><input type="number" step="1" min="1" id="nssQty" value="1"></div>` +
                    `<div><label style="font-size:12px; font-weight:600;">Норма упаковки</label><input type="number" step="1" min="0" id="nssPackQty" placeholder="0"></div>` +
                    `<div><label style="font-size:12px; font-weight:600;">Категория</label><input type="text" id="nssCategory" placeholder="Общий каталог"></div>` +
                `</div>` +
                `<div style="font-size:11.5px; color:#767676; margin-bottom:14px;">Товар добавится в текущую поставку со значком <b>«Новый»</b>, а в прайс-лист попадёт после нажатия <b>«Провести документ»</b>.</div>` +
                `<div style="display:flex; justify-content:flex-end; gap:8px;">` +
                    `<button type="button" class="btn btn-outline" onclick="document.getElementById('newSupplySkuModal').style.display='none'">Отмена</button>` +
                    `<button type="button" class="btn btn-success" onclick="submitNewSupplySkuModal()">Добавить в поставку</button>` +
                `</div>` +
            `</div>`;
        modal.style.display = 'flex';
        setTimeout(() => document.getElementById(pf ? 'nssName' : 'nssSku')?.focus(), 50);
    }

    function submitNewSupplySkuModal() {
        const sku = (document.getElementById('nssSku')?.value || '').trim();
        const name = (document.getElementById('nssName')?.value || '').trim();
        const unit = (document.getElementById('nssUnit')?.value || 'шт.').trim() || 'шт.';
        const cost = Math.max(0, parseFloat(String(document.getElementById('nssCost')?.value || '0').replace(',', '.')) || 0);
        const qty = Math.max(1, parseInt(document.getElementById('nssQty')?.value, 10) || 1);
        const packQty = Math.max(0, parseInt(document.getElementById('nssPackQty')?.value, 10) || 0);
        const category = (document.getElementById('nssCategory')?.value || '').trim() || 'Общий каталог';
        if (!sku || !name) {
            showNotice('Укажите артикул и наименование товара.', 'Заполните поля', '⚠️');
            return;
        }
        const skuKey = sku.toLowerCase();
        if (!window._pendingSupplyNewProducts) window._pendingSupplyNewProducts = {};
        const existsInProd = (products || []).some(p => String(p.sku || '').trim().toLowerCase() === skuKey);
        const existsInDraft = Boolean(window._pendingSupplyNewProducts[skuKey]);
        if (existsInProd || existsInDraft) {
            showNotice(`Артикул «${sku}» уже есть в списке. Найдите его через поиск.`, 'Дубликат артикула', '⚠️');
            return;
        }
        window._pendingSupplyNewProducts[skuKey] = {
            sku,
            name,
            unit,
            price: +cost.toFixed(3),
            lastCostPrice: +cost.toFixed(3),
            stock: 0,
            weight: 0,
            packQty,
            category,
            _isDraftNew: true
        };
        adminSupplyCart[sku] = { qty, cost: cost.toFixed(3) };
        if (!Array.isArray(window._lastSupplyImportOrder)) window._lastSupplyImportOrder = [];
        window._lastSupplyImportOrder.unshift(sku);
        document.getElementById('newSupplySkuModal').style.display = 'none';
        const sInp = document.getElementById('supplyProdSearch');
        if (sInp) sInp.value = '';
        renderSupplyProductsList();
    }

    function updateSupplyRowTotalCell(sku, inputEl) {
        const row = inputEl ? inputEl.closest('tr') : null;
        const cell = row ? row.querySelector('.supply-row-total') : null;
        if (!cell) return;
        const idx = parseInt(document.getElementById('supplySupplierSelect')?.value, 10);
        const curr = suppliers[idx]?.currency || 'EUR';
        const entry = adminSupplyCart[sku];
        const qty = entry ? (parseInt(entry.qty, 10) || 0) : 0;
        const cost = entry ? (parseFloat(entry.cost) || 0) : 0;
        const rowSum = qty > 0 ? qty * cost : 0;
        cell.textContent = rowSum > 0 ? `${rowSum.toFixed(2)} ${curr}` : '—';
        cell.style.color = rowSum > 0 ? '#0f172a' : 'var(--text-muted)';
    }

    function setSupplyItemCost(sku, val, inputEl, finalize = true) {
        const raw = String(val ?? '').replace(',', '.');
        const cost = Math.max(0, parseFloat(raw) || 0);
        const storedCost = finalize ? cost.toFixed(3) : raw;
        if (!adminSupplyCart[sku]) {
            adminSupplyCart[sku] = { qty: 0, cost: storedCost };
        } else {
            adminSupplyCart[sku].cost = storedCost;
        }
        updateSupplyRowTotalCell(sku, inputEl);
        updateSupplyTotals();
    }

    function setSupplyItemQty(sku, val, inputEl, finalize = true) {
        const qty = Math.max(0, parseInt(val, 10) || 0);
        if (qty <= 0) {
            delete adminSupplyCart[sku];
            if (finalize && inputEl) inputEl.value = '';
        } else {
            const p = products.find(x => x.sku === sku) || (window._pendingSupplyNewProducts && window._pendingSupplyNewProducts[String(sku).toLowerCase()]);
            const prevCost = adminSupplyCart[sku]?.cost ?? Number(p?.lastCostPrice ?? 0).toFixed(3);
            adminSupplyCart[sku] = { qty, cost: prevCost };
        }
        updateSupplyRowTotalCell(sku, inputEl);
        updateSupplyTotals();
    }

    function updateSupplyTotals() {
        const idx = parseInt(document.getElementById('supplySupplierSelect')?.value, 10);
        const curr = suppliers[idx]?.currency || 'EUR';
        let count = 0, units = 0, sum = 0;
        for (const entry of Object.values(adminSupplyCart)) {
            if ((entry.qty || 0) <= 0) continue;
            count++;
            units += entry.qty;
            sum += entry.qty * (parseFloat(entry.cost) || 0);
        }
        const sumText = `${sum.toFixed(2)} ${curr}`;
        document.getElementById('supplyItemsCount').textContent = count;
        document.getElementById('supplyTotalUnits').textContent = units;
        document.getElementById('supplyTotalSum').textContent = sumText;
        document.getElementById('saveSupplyBtn').disabled = count === 0;
        const tUnits = document.getElementById('supplyTableTotalUnits');
        const tSum = document.getElementById('supplyTableTotalSum');
        if (tUnits) tUnits.textContent = units;
        if (tSum) tSum.textContent = sumText;
    }

    function submitAdminNewSupply() {
        const idx = parseInt(document.getElementById('supplySupplierSelect')?.value, 10);
        const s = suppliers[idx];
        if (!s) return;
        const status = document.getElementById('supplyStatusSelect').value || 'in_transit';
        const docNum = (document.getElementById('supplyDocNumInput').value || '').trim() || String((supplies.length || 0) + 1);
        const dateStr = _anyDateToRu(document.getElementById('supplyDateInput').value || '') || new Date().toLocaleDateString('ru-RU');
        const note = (document.getElementById('supplyNoteInput').value || '').trim();
        const curr = s.currency || 'EUR';

        const items = [];
        let totalAmount = 0;
        let _supCartEntries = Object.entries(adminSupplyCart);
        if (Array.isArray(window._lastSupplyImportOrder) && window._lastSupplyImportOrder.length > 0) {
            const _ordMap = {};
            window._lastSupplyImportOrder.forEach((sk, idx) => { _ordMap[String(sk).toLowerCase()] = idx; });
            _supCartEntries.sort((a, b) => {
                const ia = Object.prototype.hasOwnProperty.call(_ordMap, String(a[0]).toLowerCase()) ? _ordMap[String(a[0]).toLowerCase()] : 999999;
                const ib = Object.prototype.hasOwnProperty.call(_ordMap, String(b[0]).toLowerCase()) ? _ordMap[String(b[0]).toLowerCase()] : 999999;
                return ia - ib;
            });
        }
        let productsChangedOnSubmit = false;
        const _pendingNewMap = window._pendingSupplyNewProducts || {};
        const _pendingUpdMap = window._pendingSupplyProductUpdates || {};

        for (const [sku, entry] of _supCartEntries) {
            if ((entry.qty || 0) <= 0) continue;
            const skuKey = String(sku || '').trim().toLowerCase();
            let prod = products.find(p => String(p.sku || '').trim().toLowerCase() === skuKey);
            if (!prod && _pendingNewMap[skuKey]) {
                const draftProd = { ..._pendingNewMap[skuKey] };
                delete draftProd._isDraftNew;
                draftProd.stock = 0; // На склад попадает только при статусе 'received' или через «Оприходовать»
                products.push(draftProd);
                prod = draftProd;
                productsChangedOnSubmit = true;
            }
            if (!prod) continue;
            if (_pendingUpdMap[skuKey]) {
                if (_pendingUpdMap[skuKey].packQty > 0 && Number(prod.packQty) !== _pendingUpdMap[skuKey].packQty) {
                    prod.packQty = _pendingUpdMap[skuKey].packQty;
                    productsChangedOnSubmit = true;
                }
                if (_pendingUpdMap[skuKey].unit && !prod.unit) {
                    prod.unit = _pendingUpdMap[skuKey].unit;
                    productsChangedOnSubmit = true;
                }
            }
            const cost = +(parseFloat(entry.cost) || 0).toFixed(3);
            totalAmount += cost * entry.qty;
            items.push({ sku: prod.sku, name: prod.name, unit: prod.unit || 'шт.', qty: entry.qty, cost });
            if (status === 'received') {
                prod.stock = (Number(prod.stock) || 0) + entry.qty;
                if (Number(prod.lastCostPrice) > 0 && Math.abs(Number(prod.lastCostPrice) - cost) > 0.009) prod.prevCostPrice = +Number(prod.lastCostPrice).toFixed(2);
                prod.lastCostPrice = cost;
                productsChangedOnSubmit = true;
            }
        }

        supplies.unshift({
            id: Date.now(),
            docNum,
            date: dateStr,
            receivedAt: status === 'received' ? dateStr : '',
            supplierId: s.id,
            supplierName: s.name,
            currency: curr,
            status,
            items,
            totalAmount: +totalAmount.toFixed(2),
            paidAmount: 0,
            payments: [],
            note
        });

        safeStorageSet('b2b_supplies', supplies);
        if (productsChangedOnSubmit) {
            safeStorageSet('b2b_products', products);
            if (typeof populateCategories === 'function') populateCategories();
            renderAdminProducts();
            if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
            if (currentClient && typeof renderCatalog === 'function') renderCatalog(false);
        }
                closeAdminNewSupplyModal();
        renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        showNotice(`Документ № ${docNum} на сумму ${totalAmount.toFixed(2)} ${curr} проведён!${status === 'received' ? ' Остатки на складе пополнены.' : ''}`, 'Поставка оформлена', '✅');
    }

let editingSupplyDraft = null;

    function viewSupplyDetails(supplyId) {
        const sup = supplies.find(x => x.id === supplyId);
        if (!sup) return;

        editingSupplyDraft = {
            supplyId: sup.id,
            docNum: sup.docNum || String(sup.id),
            date: sup.date || '',
            receivedAt: sup.receivedAt || '',
            supplierName: sup.supplierName,
            currency: sup.currency || 'EUR',
            status: sup.status || 'received',
            note: sup.note || '',
            gtdNum: sup.gtdNum || '',
            costs: {
                allocMode: (sup.costs && sup.costs.allocMode) || 'sum',
                gtdRate: Number(sup.costs && sup.costs.gtdRate) || Number(settings.eurRate) || 3.5,
                freight: Number(sup.costs && sup.costs.freight) || 0,
                customs: Number(sup.costs && sup.costs.customs) || 0,
                insurance: Number(sup.costs && sup.costs.insurance) || 0,
                certification: Number(sup.costs && sup.costs.certification) || 0,
                other: Number(sup.costs && sup.costs.other) || 0,
                currencies: Object.assign({
                    freight: sup.currency || 'EUR',
                    customs: sup.currency || 'EUR',
                    insurance: sup.currency || 'EUR',
                    certification: sup.currency || 'EUR',
                    other: sup.currency || 'EUR'
                }, (sup.costs && sup.costs.currencies) || {}),
                note: (sup.costs && sup.costs.note) || ''
            },
            items: (sup.items || []).map(it => {
                const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
                return {
                    sku: it.sku,
                    name: it.name,
                    unit: it.unit || (prod ? prod.unit : 'шт.') || 'шт.',
                    reqQty: it.reqQty !== undefined ? Number(it.reqQty) : Number(it.qty),
                    qty: Number(it.qty),
                    cost: Number(it.cost) || 0,
                    dutyPct: Number(it.dutyPct) || 0
                };
            })
        };

        renderSupplyDetailEditor();
        document.getElementById('supplyDetailModal').style.display = 'flex';
    }

    function closeSupplyDetailModal() {
        document.getElementById('supplyDetailModal').style.display = 'none';
        editingSupplyDraft = null;
    }

    function renderSupplyDetailEditor() {
        const d = editingSupplyDraft;
        if (!d) return;
        const _prevScrollEl = document.getElementById('supplyDetailScrollWrap');
        const _prevScrollTop = _prevScrollEl ? _prevScrollEl.scrollTop : 0;

        const isReceived = d.status === 'received';
        const isLocked = d.status === 'deleted';
        const curr = d.currency || 'EUR';

        const titleEl = document.getElementById('supplyDetailTitle');
        if (titleEl) {
            const docLabel = isLocked ? 'Аннулированная поставка' : (isReceived ? 'Приходная накладная' : 'Заказ поставщику в пути');
            titleEl.textContent = `${docLabel} № ${d.docNum}`;
        }

        let totalSum = 0, totalUnits = 0;
        d.items.forEach(it => {
            const activeQty = isReceived ? (Number(it.qty) || 0) : (Number(it.reqQty) || 0);
            totalSum += it.cost * activeQty;
            totalUnits += activeQty;
        });
        totalSum = +totalSum.toFixed(2);

        const disAttr = isLocked ? 'disabled' : '';
        const reqDisAttr = (isLocked || isReceived) ? 'disabled' : '';
        const recDisAttr = (isLocked || !isReceived) ? 'disabled' : '';

                     const canReturnToTransit = isLocked || isReceived;
        const statusPills =
            `<button type="button" onclick="restoreDraftSupplyFromModal()" ${!canReturnToTransit ? 'disabled' : ''} style="border:1px solid ${!isReceived && !isLocked ? '#f59e0b' : (canReturnToTransit ? '#cbd9ee' : 'transparent')}; background:${!isReceived && !isLocked ? '#fef3c7' : (canReturnToTransit ? '#fff' : '#f1f5f9')}; color:${!isReceived && !isLocked ? '#92400e' : (canReturnToTransit ? '#1769e8' : '#94a3b8')}; border-radius:999px; padding:4px 11px; font-size:12px; font-weight:700; cursor:${canReturnToTransit ? 'pointer' : 'default'};" title="${canReturnToTransit ? 'Вернуть поставку в «Заказ в пути»' : ''}">Заказ в пути</button>` +
            `<button type="button" onclick="convertDraftSupplyToReceived()" ${isReceived || isLocked ? 'disabled' : ''} style="border:1px solid ${isReceived && !isLocked ? '#3b82f6' : '#cbd9ee'}; background:${isReceived && !isLocked ? '#dbeafe' : '#fff'}; color:${isReceived && !isLocked ? '#1e40af' : '#1769e8'}; border-radius:999px; padding:4px 11px; font-size:12px; font-weight:700; cursor:${isReceived || isLocked ? 'default' : 'pointer'};" title="Оприходовать товар на склад">Приход на склад</button>` +
            `<button type="button" onclick="deleteDraftSupplyFromModal()" ${isLocked ? 'disabled' : ''} style="border:1px solid ${isLocked ? '#ef4444' : '#fecaca'}; background:${isLocked ? '#fee2e2' : '#fff'}; color:#991b1b; border-radius:999px; padding:4px 11px; font-size:12px; font-weight:700; cursor:${isLocked ? 'default' : 'pointer'};" title="Аннулировать поставку">Удалён</button>`;

        const rowsHtml = d.items.map((it, i) => {
            const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
            const stockNow = prod ? (Number(prod.stock) || 0) : 0;
            const activeQty = isReceived ? (Number(it.qty) || 0) : (Number(it.reqQty) || 0);
            const rowSum = +(it.cost * activeQty).toFixed(2);

            const reqStyle = isReceived
                ? 'width:70px; min-height:30px; padding:3px 6px; text-align:center; background:#f8fafc; color:#64748b; border-color:#e2e8f0;'
                : 'width:70px; min-height:30px; padding:3px 6px; text-align:center; font-weight:700; color:#2C2C2C;';
            const recStyle = !isReceived
                ? 'width:70px; min-height:30px; padding:3px 6px; text-align:center; background:#f8fafc; color:#94a3b8; border-color:#e2e8f0;'
                : 'width:70px; min-height:30px; padding:3px 6px; text-align:center; font-weight:700; color:#111b35;';

            return `<tr>` +
                `<td style="text-align:center; color:var(--text-muted);">${i + 1}</td>` +
                `<td><strong>${escapeHtml(it.sku)}</strong></td>` +
                `<td style="max-width:260px;">${escapeHtml(it.name)}</td>` +
                `<td class="crm-text-center">${escapeHtml(it.unit)}${getProductPackQty(it.sku) > 0 ? `<div style="font-size:10px; color:#64748b; margin-top:2px;" title="Норма упаковки">уп: ${getProductPackQty(it.sku)}</div>` : ''}</td>` +
                `<td class="crm-text-center"><input type="number" id="draftSupReqQty_${i}" min="0" value="${it.reqQty}" ${reqDisAttr} onchange="updateDraftSupplyReqQty(${i}, this.value)" onkeydown="handleDraftQtyEnter(event, true)" style="${reqStyle}"></td>` +
                `<td class="crm-text-center"><input type="number" id="draftSupQty_${i}" min="0" value="${isReceived ? it.qty : ''}" placeholder="—" ${recDisAttr} onchange="updateDraftSupplyQty(${i}, this.value)" onkeydown="handleDraftQtyEnter(event, true)" style="${recStyle}"></td>` +
                `<td style="text-align:center; cursor:pointer; user-select:none;" title="Двойной клик — движение по артикулу" ondblclick="openSkuMovementModal('${escapeJsStr(it.sku)}')"><span class="badge badge-green" style="font-size:11px;">${stockNow}</span></td>` +
                `<td style="text-align:right; white-space:nowrap;"><input type="number" id="draftSupCost_${i}" step="0.001" min="0" value="${it.cost.toFixed(3)}" ${disAttr} onchange="updateDraftSupplyCost(${i}, this.value)" onkeydown="handleDraftSupCostKey(event, ${i})" style="width:92px; min-height:30px; padding:3px 6px; text-align:right; font-weight:700; color:var(--primary);"></td>` +
                `<td style="text-align:right; font-weight:700; white-space:nowrap;">${rowSum.toFixed(2)} ${curr}</td>` +
                `<td class="crm-text-center">${!isLocked ? `<button type="button" onclick="removeDraftSupplyItem(${i})" style="background:none; border:none; color:var(--danger); cursor:pointer; font-weight:bold;" title="Удалить строку">✕</button>` : ''}</td>` +
            `</tr>`;
        }).join('');
        const addOpts = '<option value="">+ Добавить товар в поставку...</option>' +
            (products || []).slice(0, 300).map(p => `<option value="${escapeHtml(p.sku)}">${escapeHtml(p.sku)} — ${escapeHtml(p.name)} (ост: ${p.stock || 0})</option>`).join('');

        const supCostsCalc = calcSupplyLandedCosts(d);
        document.getElementById('supplyDetailBody').innerHTML =
            `<div style="background:#f8fafd; border:1px solid var(--border); border-radius:10px; padding:12px 16px; margin-bottom:12px;">` +
                `<div style="display:grid; grid-template-columns: 1.5fr 1fr; gap:16px; align-items:start;">` +
                    `<div>` +
                        `<div style="display:flex; gap:6px; align-items:center; margin-bottom:10px;">${statusPills} <span style="font-size:12px; color:var(--text-muted); margin-left:8px;">Склад: <strong>${isReceived ? 'Оприходован' : 'Не оприходован'}</strong></span></div>` +
                        `<div style="display:grid; grid-template-columns: 1fr 1fr 1.25fr; gap:8px 12px; font-size:12px;">` +
                            `<div><span class="crm-muted">Поставщик:</span> <strong>${escapeHtml(d.supplierName)}</strong></div>` +
                            `<div style="grid-column: 2 / 4;"><span class="crm-muted">Получатель:</span> <strong>${escapeHtml(settings.companyName || '')}</strong></div>` +
                            `<div><label style="font-size:11px; margin-bottom:2px;">№ Накладной / инвойса</label><input type="text" id="draftSupDocNum" value="${escapeHtml(d.docNum)}" ${disAttr} style="min-height:30px; padding:3px 8px; font-size:13px;"></div>` +
                            `<div><label style="font-size:11px; margin-bottom:2px;">Дата документа</label><input type="date" id="draftSupDate" value="${escapeHtml(_ruDateToIso(d.date))}" ${disAttr} style="min-height:30px; padding:3px 8px; font-size:13px;"></div>` +
                            `<div><label style="font-size:11px; margin-bottom:2px;">№ ГТД</label><input type="text" id="draftSupGtdNum" value="${escapeHtml(d.gtdNum || '')}" ${disAttr} placeholder="14325/301126/0011779" style="min-height:30px; padding:3px 8px; font-size:13px;"></div>` +
                            `<div></div>` +
                            `<div><label style="font-size:11px; margin-bottom:2px;">Дата прихода</label><input type="date" id="draftSupReceivedDate" value="${escapeHtml(_ruDateToIso(d.receivedAt))}" ${disAttr} style="min-height:30px; padding:3px 8px; font-size:13px;"></div>` +
                            `<div></div>` +
                        `</div>` +
                    `</div>` +
                    `<div style="background:#fff; border:1px solid var(--border); border-radius:8px; padding:10px 14px; font-size:13px;">` +
                        `<div class="crm-summary-row"><span class="crm-muted">Позиций в накладной:</span><strong>${d.items.length}</strong></div>` +
                        `<div class="crm-summary-row"><span class="crm-muted">Всего единиц:</span><strong>${totalUnits}</strong></div>` +
                        `<div class="crm-summary-row"><span class="crm-muted">Затраты и пошлины:</span><strong>${supCostsCalc.allCostsTotal > 0 ? '+' + supCostsCalc.allCostsTotal.toFixed(2) + ' ' + curr : '—'}</strong></div>` +
                        `<div style="display:flex; justify-content:space-between; padding-top:6px; border-top:1px dashed var(--border); font-size:15px;"><span><strong>Итого по поставке:</strong></span><strong class="crm-primary">${totalSum.toFixed(2)} ${curr}</strong></div>` +
                        (supCostsCalc.allCostsTotal > 0 ? `<div style="display:flex; justify-content:space-between; margin-top:4px; font-size:12px; color:#065f46;"><span>Себестоимость партии (+${supCostsCalc.markupPct.toFixed(1)}%):</span><strong>${supCostsCalc.grandTotal.toFixed(2)} ${curr}</strong></div>` : '') +
                        `<div style="margin-top:8px; display:flex; gap:6px; justify-content:flex-end; flex-wrap:wrap;">` +
                            (!isLocked ? `<button type="button" class="btn btn-outline" style="padding:4px 10px; font-size:12px;" onclick="document.getElementById('draftSupplyExcelInput').click()" title="Загрузить позиции из Excel: Артикул, Кол-во, Цена (наименование и норма упаковки берутся из каталога)">📥 Из Excel</button><input type="file" id="draftSupplyExcelInput" accept=".xlsx,.xls,.csv" style="display:none;" onchange="importDraftSupplyFromExcel(event)">` : '') +
                            `<button type="button" class="btn btn-outline" style="padding:4px 12px; font-size:12px; border-color:var(--primary); color:var(--primary);" onclick="openSupplyCostsModal()">💸 Затраты и пошлины</button>` +
                        `</div>` +
                    `</div>` +
                `</div>` +
            `</div>` +
            (!isLocked ? buildProductComboHtml('supplyAddCombo', 'Начните вводить артикул или название...', true) : '') +
            `<div id="supplyDetailScrollWrap" style="max-height: 36vh; overflow-y: auto; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 10px;">` +
                `<table class="crm-fs-12">` +
                    `<thead><tr><th style="width:36px; text-align:center;">№</th><th>Артикул</th><th>Наименование</th><th class="crm-text-center">Ед.</th><th class="crm-text-center">Заказ</th><th class="crm-text-center">Приход</th><th class="crm-text-center">На складе</th><th class="crm-text-right">Цена, ${curr}</th><th class="crm-text-right">Сумма, ${curr}</th><th style="width:32px;"></th></tr></thead>` +
                    `<tbody>${rowsHtml || '<tr><td colspan="10" style="text-align:center; padding:14px; color:var(--text-muted);">Нет позиций в поставке</td></tr>'}</tbody>` +
                `</table>` +
            `</div>` +
            `<div><label style="font-size:11px; margin-bottom:2px;">Примечание к поставке</label><input type="text" id="draftSupNote" value="${escapeHtml(d.note)}" ${disAttr} placeholder="Комментарий, номер машины, ГТД..." style="min-height:34px; font-size:13px;"></div>`;
        const _newScrollEl = document.getElementById('supplyDetailScrollWrap');
        if (_newScrollEl && _prevScrollTop > 0) _newScrollEl.scrollTop = _prevScrollTop;

        const footerEl = document.getElementById('supplyDetailFooter');
        if (footerEl) {
            footerEl.innerHTML =
                (!isLocked ? `<button type="button" class="btn btn-success" onclick="saveAdminSupplyChanges()">💾 Сохранить изменения</button>` : '') +
                `<button type="button" class="btn btn-outline" onclick="closeSupplyDetailModal()">Закрыть</button>`;
        }
    }
    function syncDraftSupplyMeta() {
        if (!editingSupplyDraft) return;
        const docEl = document.getElementById('draftSupDocNum');
        const dateEl = document.getElementById('draftSupDate');
        const gtdEl = document.getElementById('draftSupGtdNum');
        if (gtdEl) editingSupplyDraft.gtdNum = gtdEl.value.trim();
        const noteEl = document.getElementById('draftSupNote');
        if (docEl) editingSupplyDraft.docNum = docEl.value.trim();
        const recDateEl = document.getElementById('draftSupReceivedDate');
        if (dateEl) editingSupplyDraft.date = _anyDateToRu(dateEl.value);
        if (recDateEl) editingSupplyDraft.receivedAt = _anyDateToRu(recDateEl.value);
        if (noteEl) editingSupplyDraft.note = noteEl.value.trim();
    }

    function updateDraftSupplyReqQty(idx, val) {
        if (!editingSupplyDraft || !editingSupplyDraft.items[idx] || editingSupplyDraft.status === 'received') return;
        syncDraftSupplyMeta();
        const q = Math.max(0, parseInt(val, 10) || 0);
        editingSupplyDraft.items[idx].reqQty = q;
        editingSupplyDraft.items[idx].qty = q;
        renderSupplyDetailEditor();
    }

    function updateDraftSupplyQty(idx, val) {
        if (!editingSupplyDraft || !editingSupplyDraft.items[idx] || editingSupplyDraft.status !== 'received') return;
        syncDraftSupplyMeta();
        editingSupplyDraft.items[idx].qty = Math.max(0, parseInt(val, 10) || 0);
        renderSupplyDetailEditor();
    }

    function updateDraftSupplyCost(idx, val, focusNextIdx = null) {
        if (!editingSupplyDraft || !editingSupplyDraft.items[idx]) return;
        syncDraftSupplyMeta();
        const c = Math.max(0, parseFloat(String(val).replace(',', '.')) || 0);
        editingSupplyDraft.items[idx].cost = +c.toFixed(3);
        renderSupplyDetailEditor();
        if (focusNextIdx !== null) {
            const nxt = document.getElementById(`draftSupCost_${focusNextIdx}`);
            if (nxt) { nxt.focus(); nxt.select(); }
        }
    }

    function handleDraftSupCostKey(e, idx) {
        if (!e || !editingSupplyDraft) return;
        if (e.key === 'Enter' || e.key === 'Tab') {
            e.preventDefault();
            const dir = (e.key === 'Tab' && e.shiftKey) ? -1 : 1;
            const targetIdx = idx + dir;
            const hasTarget = targetIdx >= 0 && targetIdx < (editingSupplyDraft.items || []).length;
            updateDraftSupplyCost(idx, e.target.value, hasTarget ? targetIdx : null);
        }
    }

    function removeDraftSupplyItem(idx) {
        if (!editingSupplyDraft) return;
        syncDraftSupplyMeta();
        editingSupplyDraft.items.splice(idx, 1);
        renderSupplyDetailEditor();
    }

    function addDraftSupplyItem(sel) {
        if (!editingSupplyDraft || !sel.value) return;
        syncDraftSupplyMeta();
        const prod = products.find(p => String(p.sku) === String(sel.value));
        sel.value = '';
        if (!prod) return;
        editingSupplyDraft.items.push({
            sku: prod.sku,
            name: prod.name,
            unit: prod.unit || 'шт.',
            reqQty: 0,
            qty: 0,
            cost: +(Number(prod.lastCostPrice ?? 0)).toFixed(3)
        });
        renderSupplyDetailEditor();
    }

    async function convertDraftSupplyToReceived() {
        if (!editingSupplyDraft || editingSupplyDraft.status !== 'in_transit') return;
        syncDraftSupplyMeta();
        const sup = supplies.find(x => x.id === editingSupplyDraft.supplyId);
        if (!sup) return;

        editingSupplyDraft.items.forEach(it => {
            it.qty = Number(it.reqQty) || 0;
        });
        saveAdminSupplyChanges(true);
        await receiveSupplyToStock(sup.id);
        viewSupplyDetails(sup.id);
    }

       async function deleteDraftSupplyFromModal() {
        if (!editingSupplyDraft) return;
        const supId = editingSupplyDraft.supplyId;
        await deleteSupplyWithAdminPass(supId);
        const updated = supplies.find(x => x.id === supId);
        if (updated && updated.status === 'deleted') {
            viewSupplyDetails(supId);
        }
    }

       async function restoreDraftSupplyFromModal() {
        if (!editingSupplyDraft || (editingSupplyDraft.status !== 'deleted' && editingSupplyDraft.status !== 'received')) return;
        const supId = editingSupplyDraft.supplyId;
        await restoreSupplyToTransit(supId);
        const updated = supplies.find(x => x.id === supId);
        if (updated && updated.status === 'in_transit') {
            viewSupplyDetails(supId);
        }
    }



    function saveAdminSupplyChanges(silent = false) {
        const d = editingSupplyDraft;
        if (!d) return;
        syncDraftSupplyMeta();
        const sup = supplies.find(x => x.id === d.supplyId);
        if (!sup) return;

        const isRec = d.status === 'received';
        const cleanItems = d.items.filter(it => (isRec ? Number(it.qty) : Number(it.reqQty)) > 0);
        if (cleanItems.length === 0) {
            showNotice('В поставке должна остаться хотя бы одна позиция с количеством больше 0.', 'Пустой документ', '⚠️');
            return;
        }

        if (sup.status === 'received') {
            (sup.items || []).forEach(oldIt => {
                const prod = products.find(p => String(p.sku).trim() === String(oldIt.sku).trim());
                if (prod && !isServiceProduct(prod)) {
                    prod.stock = Math.max(0, (Number(prod.stock) || 0) - (Number(oldIt.qty) || 0));
                }
            });
        }

        let totalAmount = 0;
        sup.items = cleanItems.map(it => {
            const finalQty = isRec ? (Number(it.qty) || 0) : (Number(it.reqQty) || 0);
            const cost = +(Number(it.cost) || 0).toFixed(3);
            totalAmount += cost * finalQty;

            if (sup.status === 'received') {
                const prod = products.find(p => String(p.sku).trim() === String(it.sku).trim());
                if (prod) {
                    if (!isServiceProduct(prod)) prod.stock = (Number(prod.stock) || 0) + finalQty;
                    if (cost > 0) prod.lastCostPrice = cost;
                }
            }
            return {
                sku: it.sku,
                name: it.name,
                unit: it.unit,
                reqQty: it.reqQty,
                qty: finalQty,
                cost: cost,
                dutyPct: Number(it.dutyPct) || 0
            };
        });

        sup.docNum = d.docNum || String(sup.id);
        sup.date = d.date;
        if (d.receivedAt) sup.receivedAt = d.receivedAt; else delete sup.receivedAt;
        sup.gtdNum = d.gtdNum || '';
        sup.note = d.note;
        sup.costs = d.costs ? {
            allocMode: d.costs.allocMode || 'sum',
            gtdRate: Number(d.costs.gtdRate) || Number(settings.eurRate) || 3.5,
            freight: Number(d.costs.freight) || 0,
            customs: Number(d.costs.customs) || 0,
            insurance: Number(d.costs.insurance) || 0,
            certification: Number(d.costs.certification) || 0,
            other: Number(d.costs.other) || 0,
            currencies: Object.assign({}, d.costs.currencies || {}),
            note: d.costs.note || ''
        } : null;
        sup.totalAmount = +totalAmount.toFixed(2);

        if (sup.status === 'received') {
            safeStorageSet('b2b_products', products);
            renderAdminProducts();
            if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
            if (typeof renderCatalog === 'function') renderCatalog(false);
        }
                safeStorageSet('b2b_supplies', supplies);
        renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        if (!silent) {
            viewSupplyDetails(sup.id);
            showNotice(`Изменения по поставке № ${sup.docNum} сохранены!`, 'Поставка обновлена', '✅');
        }
    }

     function openEditSupplierPaymentModal(supplyId, paymentIdx) {
        const sup = supplies.find(x => x.id === supplyId);
        if (!sup || !Array.isArray(sup.payments) || !sup.payments[paymentIdx]) return;
        const p = sup.payments[paymentIdx];
        const curr = sup.currency || 'EUR';

        editingPaymentCtx = { mode: 'sup_order', supplyId: sup.id, paymentIdx };
        document.getElementById('editPayOrderTitle').textContent = `по поставке № ${sup.docNum || sup.id} (${curr})`;
        document.getElementById('editPayAmount').value = Number(p.amount).toFixed(2);
        _upgradeDateInputsToCalendar(); document.getElementById('editPayDate').value = _ruDateToIso(p.date || '') || _todayIsoDate();
        document.getElementById('editPayDocNum').value = p.docNum || 'п/п';
        document.getElementById('editPayNote').value = p.note || '';
        const _supInfo = typeof getSupplierPaidInfo === 'function' ? getSupplierPaidInfo(sup) : { total: Number(sup.totalAmount) || 0, paid: Number(sup.paidAmount) || 0, left: 0 };
        const _supObj = (suppliers || []).find(sp => (typeof isSupplyForSupplier === 'function' ? isSupplyForSupplier(sup, sp) : String(sp.name || '').trim() === String(sup.supplierName || '').trim()));
        const _supName = (_supObj && _supObj.name) ? _supObj.name : (sup.supplierName || '—');
        const _payCurr = p.currency || curr;
        updateEditPayModalHeader(
            `<div><div style="color:#64748b; font-size:11px;">Поставщик</div><strong style="color:#0f172a;">${escapeHtml(_supName)}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Всего по поставке</div><strong>${_supInfo.total.toFixed(2)} ${escapeHtml(curr)}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Всего оплачено</div><strong style="color:#059669;">${_supInfo.paid.toFixed(2)} ${escapeHtml(curr)}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Остаток долга</div><strong style="color:${_supInfo.left > 0.009 ? '#dc2626' : '#059669'};">${_supInfo.left.toFixed(2)} ${escapeHtml(curr)}</strong></div>`,
            _payCurr,
            p.accountId || ''
        );
        document.getElementById('editPaymentModal').style.display = 'flex';
    }

    function openEditSupplierDirectPayModal(directIdx) {
        const s = suppliers[window.activeSupplierCardIdx];
        if (!s || !Array.isArray(s.directPayments) || !s.directPayments[directIdx]) return;
        const dp = s.directPayments[directIdx];
        const curr = s.currency || 'EUR';

        editingPaymentCtx = { mode: 'sup_direct', supplierIdx: window.activeSupplierCardIdx, directIdx };
        document.getElementById('editPayOrderTitle').textContent = `(предоплата поставщику, ${curr})`;
        document.getElementById('editPayAmount').value = Number(dp.amount).toFixed(2);
        _upgradeDateInputsToCalendar(); document.getElementById('editPayDate').value = _ruDateToIso(dp.date || '') || _todayIsoDate();
        document.getElementById('editPayDocNum').value = dp.docNum || 'п/п';
        document.getElementById('editPayNote').value = dp.note || '';
        const _sdCurr = dp.currency || curr;
        const _sdSaldo = typeof getSupplierRealSaldo === 'function' ? getSupplierRealSaldo(s) : 0;
        const _sdAdv = typeof getSupplierFreeAdvance === 'function' ? getSupplierFreeAdvance(s) : 0;
        updateEditPayModalHeader(
            `<div><div style="color:#64748b; font-size:11px;">Поставщик</div><strong style="color:#0f172a;">${escapeHtml(s.name || '—')}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Валюта</div><strong>${escapeHtml(_sdCurr)}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Свободный аванс</div><strong style="color:#059669;">${_sdAdv.toFixed(2)} ${escapeHtml(_sdCurr)}</strong></div>` +
            `<div><div style="color:#64748b; font-size:11px;">Сальдо</div><strong style="color:${_sdSaldo < -0.009 ? '#dc2626' : '#059669'};">${_sdSaldo.toFixed(2)} ${escapeHtml(_sdCurr)}</strong></div>`,
            _sdCurr,
            dp.accountId || ''
        );
        document.getElementById('editPaymentModal').style.display = 'flex';
    }

    async function deleteSupplierRefund(refundIdx) {
        const s = suppliers[window.activeSupplierCardIdx];
        if (!s || !Array.isArray(s.refundHistory) || !s.refundHistory[refundIdx]) return;
        const pass = await showPrompt('Для удаления записи о возврате от поставщика введите пароль администратора:', 'Удаление возврата', 'password', 'Введите пароль администратора');
        if (pass === null) return;
        if (!(await isValidAdminPass(pass))) {
            showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
            return;
        }
        s.refundHistory.splice(refundIdx, 1);
        safeStorageSet('b2b_suppliers', suppliers);
        renderSuppliersTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        showNotice('Запись о возврате удалена, расчёты пересчитаны.', 'Удалено', '🗑️');
    }

        let activeSupplyStatus = 'all';
    function setSupplyStatusFilter(st) {
        activeSupplyStatus = String(st || 'all').trim();
        document.querySelectorAll('#supplyStatusTabs [data-sup-st]').forEach(btn => {
            const isAct = btn.getAttribute('data-sup-st') === activeSupplyStatus;
            btn.className = isAct ? 'btn' : 'btn btn-outline';
        });
        renderSuppliesTable();
    }

    document.addEventListener('click', function(e) {
        const tabBtn = e.target.closest('#supplyStatusTabs [data-sup-st]');
        if (!tabBtn) return;
        e.preventDefault();
        e.stopPropagation();
        setSupplyStatusFilter(tabBtn.getAttribute('data-sup-st'));
    }, true);

    function renderSuppliesTable() {
        const tbody = document.getElementById('suppliesTableBody');
        const supSel = document.getElementById('supplySupplierFilter');
        if (!tbody) return;

        const supTable = tbody.closest('table');
        if (supTable) {
            const ths = supTable.querySelectorAll('thead th');
            if (ths[4] && ths[4].textContent.trim() === 'Позиции') {
                ths[4].textContent = '№ ГТД';
            }
            if (ths[5]) {
                const curSet = new Set((supplies || []).map(s => (s.currency || 'EUR').trim()));
                ths[5].textContent = curSet.size === 1 ? `Сумма, ${[...curSet][0]}` : 'Сумма, EUR';
            }
        }
        const supSearchEl = document.getElementById('supplySearchInput');
        if (supSearchEl && !supSearchEl.placeholder.includes('ГТД')) {
            supSearchEl.placeholder = 'Поиск по № накладной, ГТД, поставщику или артикулу...';
        }

        if (supSel) {
            const prevVal = supSel.value;
            const names = [...new Set([...(suppliers || []).map(s => String(s.name || '').trim()), ...(supplies || []).map(x => String(x.supplierName || '').trim())].filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
            supSel.innerHTML = '<option value="">Все поставщики</option>' + names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
            if (names.includes(prevVal)) supSel.value = prevVal;
        }

        const search = (document.getElementById('supplySearchInput')?.value || '').trim().toLowerCase();
        const supFilter = (supSel?.value || '').trim();
        const stFilter = activeSupplyStatus;
        const sortMode = document.getElementById('supplySort')?.value || 'newest';

        let filtered = (supplies || []).filter(x => {
            const itemsText = (x.items || []).map(i => `${i.sku} ${i.name}`).join(' ').toLowerCase();
            const matchText = !search ||
                String(x.docNum || x.id).toLowerCase().includes(search) ||
                String(x.supplierName || '').toLowerCase().includes(search) ||
                itemsText.includes(search) ||
                (String(x.note || '').toLowerCase().includes(search) || String(x.gtdNum || '').toLowerCase().includes(search));
            const matchSup = !supFilter || String(x.supplierName || '').trim() === supFilter;

            let matchSt = true;
            if (stFilter === 'received') matchSt = x.status === 'received';
            else if (stFilter === 'in_transit') matchSt = x.status === 'in_transit';
            else if (stFilter === 'deleted') matchSt = x.status === 'deleted';

            return matchText && matchSup && matchSt;
        });

        if (sortMode === 'oldest') filtered.sort((a, b) => a.id - b.id);
        else if (sortMode === 'sum_desc') filtered.sort((a, b) => (Number(b.totalAmount) || 0) - (Number(a.totalAmount) || 0));
        else if (sortMode === 'sum_asc') filtered.sort((a, b) => (Number(a.totalAmount) || 0) - (Number(b.totalAmount) || 0));
        else filtered.sort((a, b) => b.id - a.id);

        let supCountBadge = document.getElementById('supplyFilterCount');
        const supTabsBox = document.getElementById('supplyStatusTabs');
        if (supTabsBox && !supCountBadge) {
            supCountBadge = document.createElement('span');
            supCountBadge.id = 'supplyFilterCount';
            supCountBadge.style.cssText = 'margin-left:auto; font-size:12px; color:var(--text-muted); font-weight:600;';
            supTabsBox.appendChild(supCountBadge);
        }
        if (supCountBadge) {
            supCountBadge.textContent = `Показано: ${filtered.length} из ${(supplies || []).length}`;
        }

        window._lastFilteredSupplies = filtered;
        if (filtered.length === 0) {

            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; color:var(--text-muted); padding:20px;">Поставки не найдены</td></tr>';
            return;
        }

        tbody.innerHTML = filtered.map(x => {
            const curr = escapeHtml(x.currency || 'EUR');
            const sIdx = findSupplierIdxForSupply(x);
            const supCell = sIdx >= 0
                ? `<button type="button" class="crm-link-btn" onclick="openSupplierCard(${sIdx})" style="font-size:13px; text-align:left;" title="Открыть карточку поставщика">${escapeHtml(x.supplierName)}</button>`
                : escapeHtml(x.supplierName);

            const itemsSummary = (x.items || []).map(i => `${escapeHtml(i.sku)} (${i.qty} ${escapeHtml(i.unit || 'шт.')})`).join(', ');
            const noteHint = x.note ? `<div style="font-size:11px; color:var(--text-muted); margin-top:3px;">${escapeHtml(x.note)}</div>` : '';
            const { paid, left, isFull, isPartial } = getSupplierPaidInfo(x);

            let kindBadge = '';
            let statusHtml = '';
            let actionsHtml = '';

            if (x.status === 'deleted') {
    kindBadge = `<span class="badge crm-badge-red" role="button" tabindex="0" style="cursor:pointer;" onclick="viewSupplyDetails(${x.id})" title="Открыть аннулированную поставку">Удал</span>`;
    statusHtml = `<span class="badge crm-badge-red">Аннулирован</span><div style="font-size:11px; color:#b91c1c; margin-top:3px;">${escapeHtml(x.deleteReason || '')}</div>`;
    actionsHtml = `<span style="color:var(--text-muted); font-size:11px;">Удалён</span>` +
        `<button type="button" class="btn btn-outline crm-btn-xs" onclick="restoreSupplyToTransit(${x.id})" title="Вернуть в заказ в пути">♻️ Восстановить</button>`;

            } else {
                kindBadge = x.status === 'received'
                    ? `<span class="badge crm-badge-blue" role="button" tabindex="0" style="cursor:pointer;" onclick="viewSupplyDetails(${x.id})" title="Открыть приходную накладную">Приход</span>`
                    : `<span class="badge badge-yellow" role="button" tabindex="0" style="cursor:pointer;" onclick="viewSupplyDetails(${x.id})" title="Открыть поставку в пути">В пути</span>`;

                const stPill = x.status === 'received'
                    ? '<span class="badge crm-badge-blue">На складе</span>'
                    : '<span class="badge badge-yellow">В пути</span>';

                let payPill = '';
                let leftHint = '';
                if (isFull) {
                    payPill = '<span class="badge badge-green">Оплачен</span>';
                } else if (isPartial) {
                    payPill = `<span class="badge" style="background:#fef3c7; color:#92400e;">Предопл. ${paid.toFixed(2)} ${curr}</span>`;
                    leftHint = `<div style="font-size:11px; color:#b45309; margin-top:3px;">Остаток к оплате: <strong>${left.toFixed(2)} ${curr}</strong></div>`;
                } else {
                    payPill = '<span class="badge crm-badge-red">Не оплачен</span>';
                }

                                statusHtml = `<div class="crm-flex-badges">${stPill}${payPill}</div>${leftHint}`;

                if (!isFull) {
                    actionsHtml += `<button type="button" class="btn btn-success crm-btn-xs" onclick="confirmSupplyPaid(${x.id})">${isPartial ? 'Доплата' : 'Оплата'}</button>`;
                }
                if (x.status === 'in_transit') {
                    actionsHtml += `<button type="button" class="btn crm-btn-xs" onclick="receiveSupplyToStock(${x.id})">Оприходовать</button>`;
                }
                actionsHtml += `<button type="button" class="btn btn-outline crm-btn-xs" onclick="copySupplyToNewModal(${x.id})" title="Скопировать эту поставку в новую (заказ в пути)">Копия</button>`;
            }



            const rowStyle = x.status === 'deleted' ? 'style="opacity: 0.72; background: #fafafa;"' : '';
            return `<tr ${rowStyle}>` +
                `<td>${kindBadge}</td>` +
                `<td><a class="crm-doc-link" href="javascript:void(0)" onclick="viewSupplyDetails(${x.id})" title="Открыть поставку">№ ${escapeHtml(x.docNum || x.id)}</a></td>` +
                `<td class="crm-nowrap-sm">${escapeHtml(x.date)}</td>` +
                `<td>${supCell}</td>` +
                `<td style="font-size:12px; max-width:260px; white-space:nowrap;" title="${escapeHtml(itemsSummary)}">${x.gtdNum ? `<strong>${escapeHtml(x.gtdNum)}</strong>` : '<span class="crm-muted">—</span>'}${noteHint}</td>` +
                `<td class="price-cell"><strong>${Number(x.totalAmount || 0).toFixed(2)} ${curr}</strong></td>` +
                `<td>${statusHtml}</td>` +
                `<td><div style="display:flex; gap:6px; align-items:center; justify-content:flex-end; flex-wrap:wrap;">${actionsHtml}</div></td>` +
            `</tr>`;
        }).join('');
    }

    async function confirmSupplyPaid(supplyId) {
        const sup = supplies.find(x => x.id === supplyId);
        if (!sup || sup.status === 'deleted') return;
        const curr = sup.currency || 'EUR';
        const { total, paid, left } = getSupplierPaidInfo(sup);
        if (left <= 0) {
            showNotice(`Поставка № ${sup.docNum || sup.id} уже полностью оплачена.`, 'Оплата не требуется', 'ℹ️');
            return;
        }
        const promptText = paid > 0
            ? `Поставка № ${sup.docNum || sup.id} на сумму ${total.toFixed(2)} ${curr}. Оплачено: ${paid.toFixed(2)} ${curr}. Укажите сумму доплаты (остаток: ${left.toFixed(2)} ${curr}):`
            : `Поставка № ${sup.docNum || sup.id} на сумму ${total.toFixed(2)} ${curr}. Укажите сумму оплаты поставщику:`;
        const rawVal = await showPrompt(promptText, 'Оплата по поставке', 'number', `Сумма в ${curr}`, left.toFixed(2));
        if (rawVal === null) return;
        const addSum = parseFloat(String(rawVal).replace(',', '.'));
        if (isNaN(addSum) || addSum <= 0) { showNotice('Укажите корректную сумму больше 0.', 'Ошибка суммы', '⚠️'); return; }
        if (addSum > left + 0.01) { showNotice(`Сумма (${addSum.toFixed(2)} ${curr}) превышает остаток (${left.toFixed(2)} ${curr}).`, 'Превышена сумма', '⚠️'); return; }

        if (!Array.isArray(sup.payments)) sup.payments = [];
        sup.payments.push({
            date: new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            amount: +addSum.toFixed(2),
            docNum: 'п/п',
            note: 'Оплата по накладной'
        });
        sup.paidAmount = Math.min(total, +(paid + addSum).toFixed(2));
        safeStorageSet('b2b_supplies', supplies);
        renderSuppliersTable();
        if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
        if (typeof renderSupplierCard === 'function') renderSupplierCard();
        showToast(`Оплата ${addSum.toFixed(2)} ${curr} по поставке № ${sup.docNum || sup.id} проведена`, 'success');
    }

    // === ДВИЖЕНИЕ ТОВАРА ПО АРТИКУЛУ (двойной клик по остатку) ===
    let _skuMovementCtx = { sku: '', rows: [], filter: 'all', unit: 'шт.' };

    function ensureSkuMovementModal() {
        let modal = document.getElementById('skuMovementModal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'skuMovementModal';
        modal.className = 'modal';
        modal.style.zIndex = '650';
        modal.innerHTML =
            '<div class="modal-content" style="max-width: 980px; width: 96%; max-height: 90vh; display:flex; flex-direction:column;">' +
                '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:12px; padding-bottom:10px; border-bottom:1px solid var(--border);">' +
                    '<div>' +
                        '<h3 id="skuMoveTitle" style="margin:0; font-size:17px;">📦 Движение по артикулу</h3>' +
                        '<div id="skuMoveSubtitle" style="font-size:12px; color:var(--text-muted); margin-top:3px;"></div>' +
                    '</div>' +
                    '<button type="button" onclick="closeSkuMovementModal()" style="background:none; border:none; font-size:20px; cursor:pointer; color:var(--text-muted);">✕</button>' +
                '</div>' +
                '<div id="skuMoveSummary" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px;"></div>' +
                '<div id="skuMoveFilters" style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">' +
                    '<button type="button" class="btn btn-outline crm-btn-sm" data-skuf="all" onclick="setSkuMovementFilter(\x27all\x27)">Все</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-sm" data-skuf="in" onclick="setSkuMovementFilter(\x27in\x27)">Приходы</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-sm" data-skuf="out" onclick="setSkuMovementFilter(\x27out\x27)">Отгрузки</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-sm" data-skuf="reserve" onclick="setSkuMovementFilter(\'reserve\')">Резерв</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-sm" data-skuf="transit" onclick="setSkuMovementFilter(\'transit\')">В пути</button>' +
                '</div>' +
                '<div style="flex:1; overflow:auto; border:1px solid var(--border); border-radius:8px; max-height:52vh;">' +
                    '<table style="width:100%; border-collapse:collapse;">' +
                        '<thead><tr>' +
                            '<th style="width:92px;">Операция</th>' +
                            '<th style="width:130px;">Дата</th>' +
                            '<th>Документ</th>' +
                            '<th>Контрагент</th>' +
                            '<th style="text-align:right; width:92px;">Кол-во</th>' +
                            '<th style="text-align:right; width:110px;">Цена</th>' +
                            '<th>Примечание</th>' +
                        '</tr></thead>' +
                        '<tbody id="skuMoveTableBody"></tbody>' +
                    '</table>' +
                '</div>' +
                '<div style="display:flex; justify-content:flex-end; gap:10px; padding-top:12px; margin-top:10px; border-top:1px solid var(--border);">' +
                    '<button type="button" class="btn btn-outline" onclick="closeSkuMovementModal()">Закрыть</button>' +
                '</div>' +
            '</div>';
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeSkuMovementModal();
        });
        document.body.appendChild(modal);
        return modal;
    }

    function buildSkuMovementHistory(sku) {
        const target = String(sku || '').trim().toLowerCase();
        const now = Date.now();
        const rows = [];
        let totalIn = 0;
        let totalOut = 0;
        let totalTransit = 0;
        let totalReserved = 0;

        (supplies || []).forEach(s => {
            if (!s || s.status === 'deleted') return;
            const items = Array.isArray(s.items) ? s.items : [];
            items.forEach(it => {
                if (String(it.sku || '').trim().toLowerCase() !== target) return;
                const qty = Number(it.qty) || Number(it.reqQty) || 0;
                if (qty <= 0) return;
                const curr = s.currency || 'EUR';
                const cost = Number(it.cost) || 0;
                const isReceived = s.status === 'received';
                const dateStr = isReceived ? (s.receivedAt || s.date || '') : (s.date || '');
                if (isReceived) totalIn += qty;
                else totalTransit += qty;

                rows.push({
                    sortTs: parseRuDateToTs(dateStr, s.id || 0),
                    group: isReceived ? 'in' : 'transit',
                    badgeText: isReceived ? 'Приход' : 'В пути',
                    badgeStyle: isReceived ? 'background:#d1fae5; color:#065f46;' : 'background:#e0e7ff; color:#2C2C2C;',
                    date: dateStr,
                    docType: 'supply',
                    docId: s.id,
                    docLabel: `Приход № ${s.docNum || s.id}`,
                    party: s.supplierName || 'Поставщик',
                    qtyText: isReceived ? `+${qty}` : `${qty} (ждём)`,
                    qtyColor: isReceived ? 'var(--success)' : '#1e40af',
                    priceText: cost > 0 ? `${cost.toFixed(3)} ${curr}` : '—',
                    note: isReceived ? (s.note || 'Оприходовано на склад') : (s.note || 'Ожидается поставка')
                });
            });
        });

        (orders || []).forEach(o => {
            if (!o || o.status === 'deleted' || o.status === 'cancelled') return;
            const items = Array.isArray(o.items) ? o.items : [];
            items.forEach(it => {
                if (String(it.sku || '').trim().toLowerCase() !== target) return;
                const qty = Number(it.qty) || Number(it.reqQty) || 0;
                if (qty <= 0) return;
                let priceText = '—';
                if (it.priceByn !== undefined && Number(it.priceByn) > 0) {
                    priceText = `${Number(it.priceByn).toFixed(3)} BYN`;
                } else if (Number(it.price) > 0) {
                    const rate = Number(o.rate) || Number(settings.eurRate) || 1;
                    const disc = Number(o.discount) || 0;
                    const calcByn = Number(it.price) * rate * (1 - disc / 100);
                    priceText = `${calcByn.toFixed(3)} BYN`;
                }

                const isShipped = Boolean(o.isShipped);
                const isPaid = o.status === 'paid';
                const paidInfo = typeof getOrderPaidInfo === 'function' ? getOrderPaidInfo(o) : { paid: 0 };
                const isActiveRes = !isShipped && !isPaid && (o.expiresAt > now || isPurePreorderOrder(o) || paidInfo.paid > 0);
                if (!isShipped && !isPaid && !isActiveRes) return;

                let group = 'out';
                let badgeText = 'Отгрузка';
                let badgeStyle = 'background:#dbeafe; color:#2C2C2C;';
                let dateStr = o.shippedAt || o.date || '';
                let qtyText = `-${qty}`;
                let qtyColor = 'var(--danger)';
                let note = o.ttnNumber ? `ТТН: ${o.ttnNumber}` : 'Отгружено клиенту';

                if (!isShipped && isPaid) {
                    group = 'reserve';
                    badgeText = 'Оплачен (рез.)';
                    badgeStyle = 'background:#d1fae5; color:#065f46;';
                    dateStr = o.paidAt || o.date || '';
                    qtyText = `${qty} (рез.)`;
                    qtyColor = '#065f46';
                    note = 'Резерв оплачен — ожидает отгрузки';
                    totalReserved += qty;
                } else if (!isShipped && isActiveRes) {
                    group = 'reserve';
                    badgeText = isPurePreorderOrder(o) ? 'Под заказ' : 'Резерв (не опл.)';
                    badgeStyle = 'background:#fef3c7; color:#92400e;';
                    dateStr = o.date || '';
                    qtyText = `${qty} (рез.)`;
                    qtyColor = '#92400e';
                    note = isPurePreorderOrder(o) ? 'Позиция под заказ (не оплачена)' : 'Резерв не оплачен';
                    totalReserved += qty;
                } else {
                    totalOut += qty;
                }

                rows.push({
                    sortTs: parseRuDateToTs(dateStr, o.id || 0),
                    group,
                    badgeText,
                    badgeStyle,
                    date: dateStr,
                    docType: 'order',
                    docId: o.id,
                    docLabel: `Счёт № ${o.invoiceNum || o.id}`,
                    party: o.clientName || 'Покупатель',
                    qtyText,
                    qtyColor,
                    priceText,
                    note
                });
            });
        });

        rows.sort((a, b) => b.sortTs - a.sortTs);
        return { rows, totalIn, totalOut, totalTransit, totalReserved };
    }

    function setSkuMovementFilter(filter) {
        _skuMovementCtx.filter = filter || 'all';
        const wrap = document.getElementById('skuMoveFilters');
        if (wrap) {
            wrap.querySelectorAll('button[data-skuf]').forEach(btn => {
                const active = btn.dataset.skuf === _skuMovementCtx.filter;
                btn.style.background = active ? 'var(--primary)' : '';
                btn.style.color = active ? '#fff' : '';
                btn.style.borderColor = active ? 'var(--primary)' : '';
            });
        }
        renderSkuMovementRows();
    }

    function renderSkuMovementRows() {
        const tbody = document.getElementById('skuMoveTableBody');
        if (!tbody) return;
        const f = _skuMovementCtx.filter || 'all';
        const u = escapeHtml(_skuMovementCtx.unit || 'шт.');
        const list = _skuMovementCtx.rows.filter(r => f === 'all' || r.group === f);
        if (list.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:22px; color:var(--text-muted);">Движений по выбранному фильтру пока нет</td></tr>';
            return;
        }
        tbody.innerHTML = list.map(r => {
            const docFn = r.docType === 'supply'
                ? `closeSkuMovementModal(); viewSupplyDetails(${r.docId});`
                : `closeSkuMovementModal(); viewOrderDetails(${r.docId});`;
            return '<tr>' +
                `<td><span class="badge" style="${r.badgeStyle}">${r.badgeText}</span></td>` +
                `<td class="crm-nowrap-sm">${escapeHtml(r.date || '—')}</td>` +
                `<td><a class="crm-doc-link" href="javascript:void(0)" onclick="${docFn}">${escapeHtml(r.docLabel)}</a></td>` +
                `<td class="crm-fs-13">${escapeHtml(r.party)}</td>` +
                `<td style="text-align:right; font-weight:700; white-space:nowrap; color:${r.qtyColor};">${escapeHtml(r.qtyText)} ${u}</td>` +
                `<td style="text-align:right; white-space:nowrap; font-size:13px;">${escapeHtml(r.priceText)}</td>` +
                `<td class="crm-muted-sm">${escapeHtml(r.note)}</td>` +
            '</tr>';
        }).join('');
    }

    function openSkuMovementModal(sku) {
        if (!sku) return;
        const modal = ensureSkuMovementModal();
        const prod = (products || []).find(p => String(p.sku).trim() === String(sku).trim());
        const unit = (prod && prod.unit) ? prod.unit : 'шт.';
        const totalStock = prod ? (Number(prod.stock) || 0) : 0;
        const avail = typeof getAvailableStock === 'function' ? (Number(getAvailableStock(sku)) || 0) : totalStock;
        const reserved = Math.max(0, totalStock - avail);
        const hist = buildSkuMovementHistory(sku);

        _skuMovementCtx = { sku, rows: hist.rows, filter: 'all', unit };

        const titleEl = document.getElementById('skuMoveTitle');
        const subEl = document.getElementById('skuMoveSubtitle');
        const sumEl = document.getElementById('skuMoveSummary');
        if (titleEl) titleEl.textContent = `📦 Движение по артикулу ${sku}`;
        if (subEl) subEl.textContent = prod ? `${prod.name}${prod.category ? ' • ' + prod.category : ''}` : 'Товар не найден в текущем прайсе (показана история по документам)';
        if (sumEl) {
            const u = escapeHtml(unit);
            sumEl.innerHTML =
                `<span class="badge badge-green" style="font-size:12px; padding:5px 10px;">На складе: ${totalStock} ${u}</span>` +
                `<span class="badge" style="background:#fef3c7; color:#92400e; font-size:12px; padding:5px 10px;">В резерве: ${reserved} ${u}</span>` +
                `<span class="badge" style="background:#dbeafe; color:#2C2C2C; font-size:12px; padding:5px 10px;">Доступно: ${avail} ${u}</span>` +
                `<span class="badge" style="background:#d1fae5; color:#065f46; font-size:12px; padding:5px 10px;">Пришло всего: +${hist.totalIn} ${u}</span>` +
                `<span class="badge" style="background:#fee2e2; color:#991b1b; font-size:12px; padding:5px 10px;">Ушло всего: -${hist.totalOut} ${u}</span>` +
                (hist.totalTransit > 0 ? `<span class="badge" style="background:#e0e7ff; color:#2C2C2C; font-size:12px; padding:5px 10px;">🚚 В пути: ${hist.totalTransit} ${u}</span>` : '');
        }

        setSkuMovementFilter('all');
        modal.style.display = 'flex';
    }

    function closeSkuMovementModal() {
        const modal = document.getElementById('skuMovementModal');
        if (modal) modal.style.display = 'none';
    }

    // === ЗАТРАТЫ, ПОШЛИНЫ И СЕБЕСТОИМОСТЬ ПОСТАВКИ ===
    function toSupplyBaseCurrency(amount, itemCurr, baseCurr, gtdRate) {
        const val = Math.max(0, Number(amount) || 0);
        if (val <= 0) return 0;
        if (!itemCurr || itemCurr === baseCurr) return val;
        const rate = Number(gtdRate) || Number(settings.eurRate) || 0;
        if (baseCurr === 'EUR' && itemCurr === 'BYN' && rate > 0) return val / rate;
        if (baseCurr === 'BYN' && itemCurr === 'EUR' && rate > 0) return val * rate;
        return val;
    }

    function calcSupplyLandedCosts(draftOrSup) {
        const items = (draftOrSup && Array.isArray(draftOrSup.items)) ? draftOrSup.items : [];
        const isRec = draftOrSup && draftOrSup.status === 'received';
        const baseCurr = (draftOrSup && draftOrSup.currency) || 'EUR';
        const c = (draftOrSup && draftOrSup.costs) || {};
        const allocMode = c.allocMode || 'sum';
        const gtdRate = Number(c.gtdRate) || Number(settings.eurRate) || 3.5;
        const curMap = c.currencies || {};

        const convFreight = toSupplyBaseCurrency(c.freight, curMap.freight || baseCurr, baseCurr, gtdRate);
        const convCustoms = toSupplyBaseCurrency(c.customs, curMap.customs || baseCurr, baseCurr, gtdRate);
        const convInsurance = toSupplyBaseCurrency(c.insurance, curMap.insurance || baseCurr, baseCurr, gtdRate);
        const convCert = toSupplyBaseCurrency(c.certification, curMap.certification || baseCurr, baseCurr, gtdRate);
        const convOther = toSupplyBaseCurrency(c.other, curMap.other || baseCurr, baseCurr, gtdRate);

        const vatTotal = +convCert.toFixed(2); // НДС 20% (начисляется на таможне и принимается к вычету — в себестоимость не включается)
        const commonCostsTotal = +(convFreight + convCustoms + convInsurance + convOther).toFixed(2);

        let itemsTotal = 0;
        let totalQty = 0;
        let totalWeight = 0;
        const prepared = items.map(it => {
            const qty = isRec ? (Number(it.qty) || 0) : (Number(it.reqQty) || Number(it.qty) || 0);
            const cost = Number(it.cost) || 0;
            const dutyPct = Math.max(0, Number(it.dutyPct) || 0);
            const baseSum = +(cost * qty).toFixed(2);
            const dutySum = +(baseSum * dutyPct / 100).toFixed(2);
            const prod = (products || []).find(p => String(p.sku).trim() === String(it.sku).trim());
            const unitWeight = prod ? (parseFloat(String(prod.weight || '').replace(',', '.')) || 0) : 0;
            const weightSum = unitWeight * qty;
            itemsTotal += baseSum;
            totalQty += qty;
            totalWeight += weightSum;
            return { it, qty, cost, dutyPct, baseSum, dutySum, unitWeight, weightSum };
        });

        let effectiveMode = allocMode;
        if (effectiveMode === 'weight' && totalWeight <= 0) effectiveMode = 'sum';
        if (effectiveMode === 'qty' && totalQty <= 0) effectiveMode = 'sum';
        if (effectiveMode === 'sum' && itemsTotal <= 0 && totalQty > 0) effectiveMode = 'qty';

        let dutyTotal = 0;
        const rows = prepared.map(p => {
            let ratio = 0;
            if (effectiveMode === 'weight' && totalWeight > 0) ratio = p.weightSum / totalWeight;
            else if (effectiveMode === 'qty' && totalQty > 0) ratio = p.qty / totalQty;
            else if (itemsTotal > 0) ratio = p.baseSum / itemsTotal;
            const commonShare = +(commonCostsTotal * ratio).toFixed(2);
            const landedTotal = +(p.baseSum + p.dutySum + commonShare).toFixed(2);
            const landedUnit = p.qty > 0 ? +(landedTotal / p.qty).toFixed(4) : p.cost;
            dutyTotal += p.dutySum;
            return {
                sku: p.it.sku,
                name: p.it.name,
                unit: p.it.unit || 'шт.',
                qty: p.qty,
                cost: p.cost,
                dutyPct: p.dutyPct,
                baseSum: p.baseSum,
                dutySum: p.dutySum,
                commonShare,
                landedTotal,
                landedUnit
            };
        });

        itemsTotal = +itemsTotal.toFixed(2);
        dutyTotal = +dutyTotal.toFixed(2);
        const allCostsTotal = +(commonCostsTotal + dutyTotal).toFixed(2);
        const grandTotal = +(itemsTotal + allCostsTotal).toFixed(2);
        const markupPct = itemsTotal > 0 ? ((allCostsTotal / itemsTotal) * 100) : 0;

        return {
            allocMode,
            effectiveMode,
            gtdRate,
            vatTotal,
            converted: {
                freight: +convFreight.toFixed(2),
                customs: +convCustoms.toFixed(2),
                insurance: +convInsurance.toFixed(2),
                certification: +convCert.toFixed(2),
                other: +convOther.toFixed(2)
            },
            itemsTotal,
            commonCostsTotal,
            dutyTotal,
            allCostsTotal,
            grandTotal,
            markupPct,
            totalWeight: +totalWeight.toFixed(2),
            rows
        };
    }

    function ensureSupplyCostsModal() {
        let modal = document.getElementById('supplyCostsModal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'supplyCostsModal';
        modal.className = 'modal';
        modal.style.zIndex = '660';
        modal.innerHTML =
            '<div class="modal-content" style="max-width: 1040px; width: 96%; max-height: 92vh; display:flex; flex-direction:column;">' +
                '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:12px; padding-bottom:10px; border-bottom:1px solid var(--border);">' +
                    '<div>' +
                        '<h3 id="supCostsTitle" style="margin:0; font-size:17px;">💸 Затраты и себестоимость поставки</h3>' +
                        '<div id="supCostsSubtitle" style="font-size:12px; color:var(--text-muted); margin-top:3px;"></div>' +
                    '</div>' +
                    '<button type="button" onclick="closeSupplyCostsModal()" style="background:none; border:none; font-size:20px; cursor:pointer; color:var(--text-muted);">✕</button>' +
                '</div>' +
                '<div id="supCostsBody" style="flex:1; overflow:auto;"></div>' +
                '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-top:12px; margin-top:10px; border-top:1px solid var(--border);">' +
                    '<div class="crm-fs-13" id="supCostsFooterSummary"></div>' +
                    '<div style="display:flex; gap:8px;">' +
                        '<button type="button" class="btn btn-outline" onclick="exportSupplyCostsExcel()">📊 Excel</button>' +
                        '<button type="button" class="btn btn-outline" onclick="closeSupplyCostsModal()">Отмена</button>' +
                        '<button type="button" id="supCostsSaveBtn" class="btn btn-success" onclick="saveSupplyCostsModal()">✅ Применить к поставке</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeSupplyCostsModal();
        });
        document.body.appendChild(modal);
        return modal;
    }

    let _supCostsTemp = null;

    function buildCostInputField(label, id, currId, convId, val, currVal, disAttr) {
        return `<div>` +
            `<label style="font-size:11px; display:block; margin-bottom:2px;">${label}</label>` +
            `<div style="display:flex; gap:4px;">` +
                `<input type="number" step="0.01" min="0" id="${id}" value="${val || ''}" ${disAttr} placeholder="0.00" oninput="refreshSupplyCostsPreview()" style="flex:1; min-width:0; min-height:32px; padding:3px 7px;">` +
                `<select id="${currId}" ${disAttr} onchange="refreshSupplyCostsPreview()" style="width:68px; min-height:32px; padding:2px 4px; font-size:12px;">` +
                    `<option value="EUR" ${currVal === 'EUR' ? 'selected' : ''}>EUR</option>` +
                    `<option value="BYN" ${currVal === 'BYN' ? 'selected' : ''}>BYN</option>` +
                `</select>` +
            `</div>` +
            `<div id="${convId}" style="font-size:10px; color:var(--text-muted); margin-top:2px; min-height:13px;"></div>` +
        `</div>`;
    }

    function openSupplyCostsModal() {
        syncDraftSupplyMeta();
        const d = editingSupplyDraft;
        if (!d) return;
        const modal = ensureSupplyCostsModal();
        const isLocked = d.status === 'deleted';
        const curr = d.currency || 'EUR';
        const c = d.costs || {};
        const curMap = c.currencies || {};

        _supCostsTemp = {
            allocMode: c.allocMode || 'sum',
            gtdRate: Number(c.gtdRate) || Number(settings.eurRate) || 3.5,
            freight: Number(c.freight) || 0,
            customs: Number(c.customs) || 0,
            insurance: Number(c.insurance) || 0,
            certification: Number(c.certification) || 0,
            other: Number(c.other) || 0,
            currencies: {
                freight: curMap.freight || curr,
                customs: curMap.customs || curr,
                insurance: curMap.insurance || curr,
                certification: curMap.certification || curr,
                other: curMap.other || curr
            },
            note: c.note || '',
            dutyPcts: (d.items || []).map(it => Number(it.dutyPct) || 0)
        };

        document.getElementById('supCostsTitle').textContent = `💸 Затраты и пошлины — поставка № ${d.docNum}`;
        document.getElementById('supCostsSubtitle').textContent = `Поставщик: ${d.supplierName} • Учёт себестоимости в: ${curr}${d.gtdNum ? ' • ГТД: ' + d.gtdNum : ''}`;
        const saveBtn = document.getElementById('supCostsSaveBtn');
        if (saveBtn) saveBtn.style.display = isLocked ? 'none' : '';

        const disAttr = isLocked ? 'disabled' : '';
        document.getElementById('supCostsBody').innerHTML =
            `<div style="background:#f8fafd; border:1px solid var(--border); border-radius:10px; padding:12px 14px; margin-bottom:12px;">` +
                `<div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap:10px;">` +
                    buildCostInputField('Доставка / фрахт', 'scFreight', 'scFreightCurr', 'scFreightConv', _supCostsTemp.freight, _supCostsTemp.currencies.freight, disAttr) +
                    buildCostInputField('Таможня / брокер / СВХ', 'scCustoms', 'scCustomsCurr', 'scCustomsConv', _supCostsTemp.customs, _supCostsTemp.currencies.customs, disAttr) +
                    buildCostInputField('Страхование груза', 'scInsurance', 'scInsuranceCurr', 'scInsuranceConv', _supCostsTemp.insurance, _supCostsTemp.currencies.insurance, disAttr) +
                    buildCostInputField('НДС', 'scCert', 'scCertCurr', 'scCertConv', _supCostsTemp.certification, _supCostsTemp.currencies.certification, disAttr) +
                    buildCostInputField('Прочие (банк, погрузка)', 'scOther', 'scOtherCurr', 'scOtherConv', _supCostsTemp.other, _supCostsTemp.currencies.other, disAttr) +
                    `<div>` +
                        `<label style="font-size:11px; display:block; margin-bottom:2px;">Курс НБРБ на дату ГТД (BYN / 1 EUR)</label>` +
                        `<input type="number" step="0.0001" min="0.0001" id="scGtdRate" value="${_supCostsTemp.gtdRate}" ${disAttr} oninput="refreshSupplyCostsPreview()" style="min-height:32px; padding:3px 8px;">` +
                        `<div style="font-size:10px; color:var(--text-muted); margin-top:2px;">Для пересчёта строк в BYN ↔ EUR</div>` +
                    `</div>` +
                `</div>` +
                `<div style="display:grid; grid-template-columns: 240px 1fr; gap:10px; margin-top:8px;">` +
                    `<div><label style="font-size:11px;">Распределять общие затраты</label><select id="scAllocMode" ${disAttr} onchange="refreshSupplyCostsPreview()" style="min-height:32px; padding:3px 6px; font-size:12px;">` +
                        `<option value="sum" ${_supCostsTemp.allocMode === 'sum' ? 'selected' : ''}>Пропорционально сумме</option>` +
                        `<option value="qty" ${_supCostsTemp.allocMode === 'qty' ? 'selected' : ''}>Пропорционально кол-ву</option>` +
                        `<option value="weight" ${_supCostsTemp.allocMode === 'weight' ? 'selected' : ''}>Пропорционально весу</option>` +
                    `</select></div>` +
                    `<div><label style="font-size:11px;">Примечание к затратам</label><input type="text" id="scNote" value="${escapeHtml(_supCostsTemp.note)}" ${disAttr} placeholder="Перевозчик, № акта брокера, исходные суммы..." style="min-height:32px; font-size:12px;"></div>` +
                `</div>` +
            `</div>` +
            `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">` +
                `<strong class="crm-fs-13">Пошлины по артикулам и расчёт себестоимости (${curr})</strong>` +
                (!isLocked ? `<div style="display:flex; gap:6px; align-items:center;"><input type="number" step="0.1" min="0" id="scBulkDuty" placeholder="% для всех" style="width:110px; min-height:30px; padding:3px 8px; font-size:12px;"><button type="button" class="btn btn-outline crm-btn-sm" onclick="applyBulkDutyPct()">Применить ко всем</button></div>` : '') +
            `</div>` +
            `<div class="sc-table-scroll" style="flex:1 1 auto; min-height:220px; overflow:auto; border:1px solid var(--border); border-radius:8px;">` +
                `<table style="width:100%; font-size:12px; border-collapse:collapse;">` +
                    `<thead><tr>` +
                        `<th>Артикул</th>` +
                        `<th>Наименование</th>` +
                        `<th style="text-align:center; width:72px;">Кол-во</th>` +
                        `<th style="text-align:right; width:90px;">Цена, ${curr}</th>` +
                        `<th style="text-align:center; width:90px;">Пошлина %</th>` +
                        `<th style="text-align:right; width:95px;">Пошлина</th>` +
                        `<th style="text-align:right; width:100px;">Доля затрат</th>` +
                        `<th style="text-align:right; width:110px;">Себест. / ед.</th>` +
                    `</tr></thead>` +
                    `<tbody id="scItemsTbody"></tbody>` +
                `</table>` +
            `</div>`;

        refreshSupplyCostsPreview();
        modal.style.display = 'flex';
    }

    function applyBulkDutyPct() {
        if (!_supCostsTemp || !editingSupplyDraft) return;
        const val = Math.max(0, parseFloat(String(document.getElementById('scBulkDuty')?.value || '0').replace(',', '.')) || 0);
        _supCostsTemp.dutyPcts = (editingSupplyDraft.items || []).map(() => val);
        refreshSupplyCostsPreview();
    }


    function handleSupplyCostDutyKey(e, idx) {
        if (e.key !== 'Enter' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        const dir = (e.key === 'ArrowUp' || (e.key === 'Enter' && e.shiftKey)) ? -1 : 1;
        updateTempDutyPct(idx, e.target.value);
        const nextEl = document.getElementById(`scDutyInput_${idx + dir}`);
        if (nextEl && !nextEl.disabled) {
            nextEl.focus();
            nextEl.select();
            nextEl.scrollIntoView({ block: 'nearest' });
        }
    }

    function updateTempDutyPct(idx, val) {
        if (!_supCostsTemp) return;
        _supCostsTemp.dutyPcts[idx] = Math.max(0, parseFloat(String(val).replace(',', '.')) || 0);
        refreshSupplyCostsPreview(true);
    }

    function refreshSupplyCostsPreview(keepFocus = false) {
        const d = editingSupplyDraft;
        if (!d || !_supCostsTemp) return;
        const isLocked = d.status === 'deleted';
        const curr = d.currency || 'EUR';

        const readNum = (id) => Math.max(0, parseFloat(String(document.getElementById(id)?.value || '0').replace(',', '.')) || 0);
        const readCurr = (id) => document.getElementById(id)?.value || curr;

        _supCostsTemp.gtdRate = Math.max(0.0001, readNum('scGtdRate') || Number(settings.eurRate) || 3.5);
        _supCostsTemp.freight = readNum('scFreight');
        _supCostsTemp.customs = readNum('scCustoms');
        _supCostsTemp.insurance = readNum('scInsurance');
        _supCostsTemp.certification = readNum('scCert');
        _supCostsTemp.other = readNum('scOther');
        _supCostsTemp.currencies = {
            freight: readCurr('scFreightCurr'),
            customs: readCurr('scCustomsCurr'),
            insurance: readCurr('scInsuranceCurr'),
            certification: readCurr('scCertCurr'),
            other: readCurr('scOtherCurr')
        };
        _supCostsTemp.allocMode = document.getElementById('scAllocMode')?.value || 'sum';
        _supCostsTemp.note = (document.getElementById('scNote')?.value || '').trim();

        const previewDraft = {
            ...d,
            costs: { ..._supCostsTemp },
            items: (d.items || []).map((it, i) => ({ ...it, dutyPct: _supCostsTemp.dutyPcts[i] || 0 }))
        };
        const calc = calcSupplyLandedCosts(previewDraft);

        // Показываем эквивалент в базовой валюте под полями, если валюта строки отличается от валюты поставки
        const convHints = [
            ['scFreightConv', 'freight'],
            ['scCustomsConv', 'customs'],
            ['scInsuranceConv', 'insurance'],
            ['scCertConv', 'certification'],
            ['scOtherConv', 'other']
        ];
        convHints.forEach(([elId, key]) => {
            const el = document.getElementById(elId);
            if (!el) return;
            const rowCurr = _supCostsTemp.currencies[key] || curr;
            const rawVal = _supCostsTemp[key] || 0;
            if (rawVal > 0 && rowCurr !== curr) {
                el.textContent = `≈ ${calc.converted[key].toFixed(2)} ${curr}`;
            } else {
                el.textContent = '';
            }
        });

        const tbody = document.getElementById('scItemsTbody');
        if (tbody && !keepFocus) {
            const disAttr = isLocked ? 'disabled' : '';
            tbody.innerHTML = calc.rows.map((r, i) =>
                `<tr>` +
                    `<td><strong>${escapeHtml(r.sku)}</strong></td>` +
                    `<td style="max-width:220px;">${escapeHtml(r.name)}</td>` +
                    `<td style="text-align:center; white-space:nowrap;">${r.qty} ${escapeHtml(r.unit)}</td>` +
                    `<td style="text-align:right; white-space:nowrap;">${r.cost.toFixed(3)} ${curr}</td>` +
                    `<td class="crm-text-center"><input type="number" id="scDutyInput_${i}" step="0.1" min="0" value="${r.dutyPct}" ${disAttr} onchange="updateTempDutyPct(${i}, this.value)" onkeydown="handleSupplyCostDutyKey(event, ${i})" style="width:72px; min-height:28px; padding:2px 6px; text-align:center;"></td>` +
                    `<td style="text-align:right; white-space:nowrap; color:#92400e;">${r.dutySum > 0 ? '+' + r.dutySum.toFixed(2) + ' ' + curr : '—'}</td>` +
                    `<td style="text-align:right; white-space:nowrap; color:var(--text-muted);">${r.commonShare > 0 ? '+' + r.commonShare.toFixed(2) + ' ' + curr : '—'}</td>` +
                    `<td style="text-align:right; white-space:nowrap; font-weight:700; color:#065f46;">${r.landedUnit.toFixed(3)} ${curr}</td>` +
                `</tr>`
            ).join('') || '<tr><td colspan="8" style="text-align:center; padding:16px; color:var(--text-muted);">В поставке нет позиций</td></tr>';
        } else if (tbody && keepFocus) {
            const trs = tbody.querySelectorAll('tr');
            calc.rows.forEach((r, i) => {
                const tr = trs[i];
                if (!tr) return;
                const tds = tr.querySelectorAll('td');
                if (tds[5]) tds[5].textContent = r.dutySum > 0 ? `+${r.dutySum.toFixed(2)} ${curr}` : '—';
                if (tds[6]) tds[6].textContent = r.commonShare > 0 ? `+${r.commonShare.toFixed(2)} ${curr}` : '—';
                if (tds[7]) tds[7].textContent = `${r.landedUnit.toFixed(3)} ${curr}`;
            });
        }

        const sumEl = document.getElementById('supCostsFooterSummary');
        if (sumEl) {
            const modeNote = (calc.allocMode === 'weight' && calc.effectiveMode !== 'weight')
                ? ' <span style="color:#92400e;">(вес не заполнен — распределено по сумме)</span>'
                : '';
            const rate = calc.gtdRate || 0;
            const showByn = curr === 'EUR' && rate > 0;
            sumEl.innerHTML =
                `<div style="display:grid; grid-template-columns: repeat(6, auto); column-gap:14px; row-gap:2px; align-items:baseline;">` +
                    `<span>Инвойс: <strong>${calc.itemsTotal.toFixed(2)}</strong></span>` +
                    `<span>Пошлины: <strong style="color:#92400e;">+${calc.dutyTotal.toFixed(2)}</strong></span>` +
                    `<span>НДС 20%: <strong style="color:#4338ca;">+${(calc.vatTotal || 0).toFixed(2)} / −${(calc.vatTotal || 0).toFixed(2)}</strong></span>` +
                    `<span>Общие затраты: <strong>+${calc.commonCostsTotal.toFixed(2)}</strong></span>` +
                    `<span>Итого себест.: <strong style="color:#065f46;">${calc.grandTotal.toFixed(2)} ${curr} (+${calc.markupPct.toFixed(1)}%)</strong></span>` +
                    `<span title="Справочно: полная сумма затрат с учётом ввозного НДС до его принятия к вычету">Итого себест. с НДС: <strong style="color:#334155;">${(calc.grandTotal + (calc.vatTotal || 0)).toFixed(2)} ${curr} (+${(calc.itemsTotal > 0 ? (((calc.grandTotal + (calc.vatTotal || 0) - calc.itemsTotal) / calc.itemsTotal) * 100) : 0).toFixed(1)}%)</strong></span>` +
                    (showByn
                        ? `<span style="font-size:10px; color:var(--text-muted);">Инвойс: ${(calc.itemsTotal * rate).toFixed(2)}</span>` +
                          `<span style="font-size:10px; color:var(--text-muted);">Пошлины: +${(calc.dutyTotal * rate).toFixed(2)}</span>` +
                          `<span style="font-size:10px; color:var(--text-muted);">НДС 20%: +${((calc.vatTotal || 0) * rate).toFixed(2)} / −${((calc.vatTotal || 0) * rate).toFixed(2)}</span>` +
                          `<span style="font-size:10px; color:var(--text-muted);">Общие затраты: +${(calc.commonCostsTotal * rate).toFixed(2)}</span>` +
                          `<span style="font-size:10px; color:var(--text-muted);">Итого себест.: ${(calc.grandTotal * rate).toFixed(2)} BYN</span>` +
                          `<span style="font-size:10px; color:var(--text-muted);">С НДС: ${((calc.grandTotal + (calc.vatTotal || 0)) * rate).toFixed(2)} BYN</span>`
                        : '') +
                `</div>` +
                (showByn ? `<div style="font-size:10px; color:var(--text-muted); margin-top:2px;">В BYN (курс ${rate.toFixed(4)})</div>` : '') +
                modeNote;
        }
    }

    function saveSupplyCostsModal() {
        if (!editingSupplyDraft || !_supCostsTemp) return;
        refreshSupplyCostsPreview(true);
        editingSupplyDraft.costs = {
            allocMode: _supCostsTemp.allocMode || 'sum',
            gtdRate: _supCostsTemp.gtdRate || Number(settings.eurRate) || 3.5,
            freight: _supCostsTemp.freight || 0,
            customs: _supCostsTemp.customs || 0,
            insurance: _supCostsTemp.insurance || 0,
            certification: _supCostsTemp.certification || 0,
            other: _supCostsTemp.other || 0,
            currencies: Object.assign({}, _supCostsTemp.currencies || {}),
            note: _supCostsTemp.note || ''
        };
        (editingSupplyDraft.items || []).forEach((it, i) => {
            it.dutyPct = _supCostsTemp.dutyPcts[i] || 0;
        });
        closeSupplyCostsModal();
        renderSupplyDetailEditor();
        showToast('Затраты и пошлины применены. Нажмите «Сохранить изменения» в поставке.');
    }

    function closeSupplyCostsModal() {
        const modal = document.getElementById('supplyCostsModal');
        if (modal) modal.style.display = 'none';
        _supCostsTemp = null;
    }
    // Нормализация валютных подписей в статических шапках таблиц (без правок index.html)
    function normalizeStaticCurrencyHeaders() {
        const prodTbl = document.getElementById('adminProductsTableBody')?.closest('table');
        if (prodTbl) {
            prodTbl.querySelectorAll('thead th').forEach(th => {
                if (th.textContent.trim() === 'Цена (EUR)') th.textContent = 'Цена, EUR';
            });
        }
        const clientsTbl = document.getElementById('clientsTableBody')?.closest('table');
        if (clientsTbl) {
            clientsTbl.querySelectorAll('thead th').forEach(th => {
                if (th.textContent.trim() === 'Сальдо (баланс)') th.textContent = 'Сальдо, BYN';
            });
        }
        document.querySelectorAll('table thead th').forEach(th => {
            const t = th.textContent.trim();
            if (t === 'Сумма с НДС') th.textContent = 'Сумма с НДС, BYN';
            else if (t === 'Цена EUR (со скидкой)') th.textContent = 'Цена, EUR (со скидкой)';
            else if (t === 'Цена BYN (без НДС)') th.textContent = 'Цена, BYN (без НДС)';
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', normalizeStaticCurrencyHeaders);
    } else {
        normalizeStaticCurrencyHeaders();
    }
    async function releaseAllExpiredReserves() {
        const now = Date.now();
        const targets = (orders || []).filter(o => {
            if (o.status !== 'reserved' || o.isShipped) return false;
            const itemsArr = Array.isArray(o.items) ? o.items : [];
            const totalSt = itemsArr.reduce((s, i) => s + (i.stockQty !== undefined ? Number(i.stockQty) : Number(i.qty || 0)), 0);
            if (o.hasPreorder && totalSt === 0) return false;
            const expT = Number(o.expiresAt);
            return !isNaN(expT) && expT > 0 && expT <= now && getOrderPaidInfo(o).paid === 0;
        });
        if (targets.length === 0) {
            showNotice('Нет неоплаченных просроченных резервов для снятия.', 'Всё чисто', 'ℹ️');
            return;
        }
        const ok = await showConfirm(
            `Снять бронь со всех ${targets.length} неоплаченных счетов с истёкшим сроком резерва и перенести их в архив (отменённые)? Частично оплаченные счета НЕ затрагиваются.`,
            'Массовое снятие резервов',
            '🧹',
            'Снять бронь',
            true
        );
        if (!ok) return;

        const stamp = new Date().toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        targets.forEach(o => {
            o.status = 'cancelled';
            o.autoExpired = true;
            o.cancelReason = 'Автоснятие резерва';
            o.cancelledAt = stamp;
        });
        safeStorageSet('b2b_orders', orders);
        renderOrdersTable();
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (window.activeClientCardIdx !== null && window.activeClientCardIdx !== undefined && typeof renderClientCard === 'function') renderClientCard();
        if (window.crmUpdateStats) window.crmUpdateStats();
        showNotice(`Снята бронь с ${targets.length} просроченных счетов. Остатки на складе освобождены.`, 'Резервы сняты', '✅');
    }
    function exportSupplyCostsExcel() {
        if (!requireXlsx()) return;
        const d = editingSupplyDraft;
        if (!d) return;
        if (_supCostsTemp) {
            refreshSupplyCostsPreview(true);
        }
        const curr = d.currency || 'EUR';
        const previewDraft = _supCostsTemp ? {
            ...d,
            costs: { ..._supCostsTemp },
            items: (d.items || []).map((it, i) => ({ ...it, dutyPct: _supCostsTemp.dutyPcts[i] || 0 }))
        } : d;
        const calc = calcSupplyLandedCosts(previewDraft);
        const c = previewDraft.costs || {};
        const curMap = c.currencies || {};
        const rate = calc.gtdRate || 0;
        const showByn = curr === 'EUR' && rate > 0;
        const allocLabels = { sum: 'Пропорционально сумме', qty: 'Пропорционально количеству', weight: 'Пропорционально весу' };

        const rows = [
            [`РАСЧЁТ СЕБЕСТОИМОСТИ ПОСТАВКИ № ${d.docNum}`],
            [`Поставщик: ${d.supplierName || ''}`],
            [`№ ГТД: ${d.gtdNum || '—'} • Дата: ${d.date || ''}`],
            [`Валюта учёта: ${curr}` + (showByn ? ` • Курс НБРБ на дату ГТД: ${rate.toFixed(4)} BYN / 1 EUR` : '')],
            [`База распределения затрат: ${allocLabels[calc.effectiveMode] || calc.effectiveMode}`],
            [''],
            ['ОБЩИЕ ЗАТРАТЫ', 'Введённая сумма', 'Валюта', `В пересчёте (${curr})`, showByn ? 'В пересчёте (BYN)' : ''],
            ['Доставка / фрахт', Number(c.freight) || 0, curMap.freight || curr, calc.converted.freight, showByn ? +(calc.converted.freight * rate).toFixed(2) : ''],
            ['Таможня / брокер / СВХ', Number(c.customs) || 0, curMap.customs || curr, calc.converted.customs, showByn ? +(calc.converted.customs * rate).toFixed(2) : ''],
            ['Страхование груза', Number(c.insurance) || 0, curMap.insurance || curr, calc.converted.insurance, showByn ? +(calc.converted.insurance * rate).toFixed(2) : ''],
            ['НДС', Number(c.certification) || 0, curMap.certification || curr, calc.converted.certification, showByn ? +(calc.converted.certification * rate).toFixed(2) : ''],
            ['Прочие (банк, погрузка)', Number(c.other) || 0, curMap.other || curr, calc.converted.other, showByn ? +(calc.converted.other * rate).toFixed(2) : ''],
            ['ИТОГО ОБЩИЕ ЗАТРАТЫ', '', '', calc.commonCostsTotal, showByn ? +(calc.commonCostsTotal * rate).toFixed(2) : ''],
            ['']
        ];

        const header = [
            'Артикул', 'Наименование', 'Ед.', 'Кол-во',
            `Цена инвойса (${curr})`, `Сумма инвойса (${curr})`,
            'Пошлина %', `Пошлина (${curr})`,
            `Доля затрат (${curr})`, `Себест. всего (${curr})`,
            `Себест. / ед. (${curr})`
        ];
        if (showByn) header.push('Себест. / ед. (BYN)');
        rows.push(header);

        calc.rows.forEach(r => {
            const line = [
                r.sku, r.name, r.unit, r.qty,
                r.cost, r.baseSum,
                r.dutyPct, r.dutySum,
                r.commonShare, r.landedTotal,
                r.landedUnit
            ];
            if (showByn) line.push(+(r.landedUnit * rate).toFixed(4));
            rows.push(line);
        });

        const totalRow = [
            'ИТОГО ПО ПАРТИИ', '', '', '',
            '', calc.itemsTotal,
            '', calc.dutyTotal,
            calc.commonCostsTotal, calc.grandTotal,
            `+${calc.markupPct.toFixed(1)}%`
        ];
        if (showByn) totalRow.push(+(calc.grandTotal * rate).toFixed(2));
        rows.push(totalRow);

        if (c.note) {
            rows.push(['']);
            rows.push([`Примечание к затратам: ${c.note}`]);
        }

        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [
            { wch: 22 }, { wch: 36 }, { wch: 8 }, { wch: 10 },
            { wch: 15 }, { wch: 16 }, { wch: 11 }, { wch: 14 },
            { wch: 15 }, { wch: 16 }, { wch: 16 }, { wch: 16 }
        ];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Себестоимость');
        const safeNum = String(d.docNum || d.supplyId || 'postavka').replace(/[^a-zA-Zа-яА-Я0-9_-]/g, '_');
        XLSX.writeFile(wb, `Sebestoimost_Postavka_${safeNum}.xlsx`);
    }

    function getSkuLatestLandedCostEur(sku) {
        const target = String(sku || '').trim().toLowerCase();
        if (!target) return 0;
        const sortedSupplies = (supplies || [])
            .filter(s => s && s.status !== 'deleted')
            .slice()
            .sort((a, b) => (b.id || 0) - (a.id || 0));

        for (const s of sortedSupplies) {
            const hasItem = (s.items || []).some(it => String(it.sku || '').trim().toLowerCase() === target);
            if (!hasItem) continue;
            const calc = calcSupplyLandedCosts(s);
            const row = calc.rows.find(r => String(r.sku || '').trim().toLowerCase() === target);
            if (!row || row.landedUnit <= 0) continue;
            const curr = s.currency || 'EUR';
            const rate = Number(s.costs && s.costs.gtdRate) || Number(settings.eurRate) || 3.5;
            if (curr === 'EUR') return row.landedUnit;
            if (curr === 'BYN' && rate > 0) return row.landedUnit / rate;
            return row.landedUnit;
        }
        const prod = (products || []).find(p => String(p.sku || '').trim().toLowerCase() === target);
        if (prod && Number(prod.lastCostPrice) > 0) return Number(prod.lastCostPrice);
        return 0;
    }

    function getOrderMarginInfo(orderOrDraft, netRevenueBynOverride = null) {
        const items = (orderOrDraft && Array.isArray(orderOrDraft.items)) ? orderOrDraft.items : [];
        const rate = Number(orderOrDraft && orderOrDraft.rate) || Number(settings.eurRate) || 3.5;
        let costBynTotal = 0;
        let matchedRevByn = 0;
        let matchedCount = 0;
        let totalCount = 0;

        items.forEach(it => {
            const qty = Number(it.qty) > 0 ? Number(it.qty) : (Number(it.reqQty) || 0);
            if (qty <= 0) return;
            totalCount++;
            const unitCostEur = getSkuLatestLandedCostEur(it.sku);
            if (unitCostEur <= 0) return;
            matchedCount++;
            costBynTotal += unitCostEur * rate * qty;
            // В черновике цена хранится в it.priceByn, а в сохранённом заказе — уже в it.price (BYN без НДС и со скидкой)
            const unitPriceByn = Number(it.priceByn) > 0
                ? Number(it.priceByn)
                : (Number(it.price) > 0 ? Number(it.price) : 0);
            if (unitPriceByn > 0) {
                matchedRevByn += unitPriceByn * qty;
            }
        });

        const netRev = (matchedCount === totalCount && netRevenueBynOverride !== null)
            ? Number(netRevenueBynOverride)
            : matchedRevByn;
        const profitByn = +(netRev - costBynTotal).toFixed(2);
        const marginPct = netRev > 0 ? ((profitByn / netRev) * 100) : 0;
        return {
            matchedCount,
            totalCount,
            costBynTotal: +costBynTotal.toFixed(2),
            netRev: +netRev.toFixed(2),
            profitByn,
            marginPct
        };
    }
    function exportAllSuppliesCostsExcel() {
        if (!requireXlsx()) return;
        const activeSupplies = (supplies || []).filter(s => s && s.status !== 'deleted').sort((a, b) => (b.id || 0) - (a.id || 0));
        if (activeSupplies.length === 0) {
            showNotice('Нет активных поставок для формирования отчёта.', 'Нет данных', 'ℹ️');
            return;
        }
        const rows = [
            ['СВОДНЫЙ ОТЧЁТ ПО СЕБЕСТОИМОСТИ ПОСТАВОК'],
            [`Дата формирования: ${new Date().toLocaleString('ru-RU')}`],
            [''],
            [
                '№ Накладной', '№ ГТД', 'Дата', 'Поставщик', 'Статус', 'Валюта',
                'Артикул', 'Наименование', 'Кол-во',
                'Цена инвойса', 'Пошлина %', 'Пошлина', 'Доля затрат',
                'Себест. / ед. (вал.)', 'Себест. / ед. (BYN)', 'Себест. всего (вал.)'
            ]
        ];

        let totalBaseEur = 0, totalDutyEur = 0, totalCommonEur = 0, totalGrandEur = 0;
        activeSupplies.forEach(s => {
            const curr = s.currency || 'EUR';
            const calc = calcSupplyLandedCosts(s);
            const rate = calc.gtdRate || Number(settings.eurRate) || 3.5;
            const stLabel = s.status === 'received' ? 'На складе' : 'В пути';
            if (curr === 'EUR') {
                totalBaseEur += calc.itemsTotal;
                totalDutyEur += calc.dutyTotal;
                totalCommonEur += calc.commonCostsTotal;
                totalGrandEur += calc.grandTotal;
            }
            calc.rows.forEach(r => {
                const bynUnit = curr === 'EUR' ? +(r.landedUnit * rate).toFixed(4) : (curr === 'BYN' ? r.landedUnit : '');
                rows.push([
                    s.docNum || s.id,
                    s.gtdNum || '—',
                    s.receivedAt || s.date || '',
                    s.supplierName || '',
                    stLabel,
                    curr,
                    r.sku,
                    r.name,
                    r.qty,
                    r.cost,
                    r.dutyPct,
                    r.dutySum,
                    r.commonShare,
                    r.landedUnit,
                    bynUnit,
                    r.landedTotal
                ]);
            });
        });

        rows.push(['']);
        rows.push([
            'ИТОГО (по поставкам в EUR)', '', '', '', '', 'EUR',
            '', '', '',
            +totalBaseEur.toFixed(2), '', +totalDutyEur.toFixed(2), +totalCommonEur.toFixed(2),
            '', '', +totalGrandEur.toFixed(2)
        ]);

        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [
            { wch: 13 }, { wch: 22 }, { wch: 16 }, { wch: 20 }, { wch: 11 }, { wch: 8 },
            { wch: 20 }, { wch: 32 }, { wch: 9 },
            { wch: 13 }, { wch: 11 }, { wch: 12 }, { wch: 13 },
            { wch: 16 }, { wch: 16 }, { wch: 16 }
        ];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Себестоимость');
        const dateTag = new Date().toISOString().slice(0, 10);
        XLSX.writeFile(wb, `Otchet_Sebestoimost_Postavok_${dateTag}.xlsx`);
    }

    function exportOrdersMarginExcel() {
        if (!requireXlsx()) return;
        const activeOrders = (orders || []).filter(o => o && o.status !== 'deleted' && o.status !== 'cancelled').sort((a, b) => (b.id || 0) - (a.id || 0));
        if (activeOrders.length === 0) {
            showNotice('Нет активных заказов для отчёта по марже.', 'Нет данных', 'ℹ️');
            return;
        }
        const rows = [
            ['ОТЧЁТ ПО МАРЖЕ И ПРИБЫЛИ ПО ЗАКАЗАМ'],
            [`Дата формирования: ${new Date().toLocaleString('ru-RU')}`],
            ['Примечание: расчёт выполняется без НДС по последней известной себестоимости из поставок (с учётом ГТД, пошлин и затрат).'],
            [''],
            [
                '№ Счёта', 'Дата', 'Покупатель', 'Статус',
                'Выручка без НДС, BYN', 'Себестоимость, BYN',
                'Прибыль (маржа), BYN', 'Маржа, %', 'Учтено позиций'
            ]
        ];

        let sumRev = 0, sumCost = 0, sumProf = 0;
        activeOrders.forEach(o => {
            const sumNoVat = +(Number(o.totalWithoutVat) || (Number(o.totalWithVat || 0) / (1 + getOrderVatRate(o)))).toFixed(2);
            const m = getOrderMarginInfo(o, sumNoVat);
            const stLabel = o.isShipped ? 'Отгружен' : (o.status === 'paid' ? 'Оплачен' : 'Резерв');
            if (m.matchedCount > 0) {
                sumRev += m.netRev;
                sumCost += m.costBynTotal;
                sumProf += m.profitByn;
            }
            rows.push([
                o.invoiceNum || o.id,
                o.shippedAt || o.date || '',
                o.clientName || '',
                stLabel,
                m.matchedCount > 0 ? m.netRev : '',
                m.matchedCount > 0 ? m.costBynTotal : '',
                m.matchedCount > 0 ? m.profitByn : '',
                m.matchedCount > 0 ? +m.marginPct.toFixed(1) : '',
                `${m.matchedCount}/${m.totalCount}`
            ]);
        });

        const totalPct = sumRev > 0 ? +((sumProf / sumRev) * 100).toFixed(1) : 0;
        rows.push(['ИТОГО (по учтённым позициям)', '', '', '', +sumRev.toFixed(2), +sumCost.toFixed(2), +sumProf.toFixed(2), totalPct, '']);

        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [
            { wch: 11 }, { wch: 17 }, { wch: 24 }, { wch: 12 },
            { wch: 20 }, { wch: 19 }, { wch: 20 }, { wch: 11 }, { wch: 15 }
        ];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Маржа по заказам');
        const dateTag = new Date().toISOString().slice(0, 10);
        XLSX.writeFile(wb, `Otchet_Marzha_Zakazy_${dateTag}.xlsx`);
    }
    function downloadOrderTemplateExcel() {
        if (!requireXlsx()) return;
        const rows = [['Артикул', 'Количество']];
        const sampleProds = (products || []).slice(0, 3);
        if (sampleProds.length > 0) {
            sampleProds.forEach(p => {
                rows.push([p.sku, 0]);
            });
        } else {
            rows.push(['ART-001', 0]);
        }

        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = [{ wch: 24 }, { wch: 14 }];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Заявка');
        XLSX.writeFile(wb, 'Shablon_zakaza.xlsx');
    }

    function ensureOrderTemplateButton() {
        if (document.getElementById('downloadOrderTemplateBtn')) return;
        const inp = document.getElementById('buyerExcelOrderInput');
        if (!inp || !inp.parentElement) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'downloadOrderTemplateBtn';
        btn.className = 'btn btn-outline';
        btn.title = 'Скачать пустой шаблон Excel со справочником артикулов';
        btn.textContent = '📄 Скачать шаблон заказа';
        btn.onclick = downloadOrderTemplateExcel;
        inp.parentElement.insertBefore(btn, inp.nextSibling);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureOrderTemplateButton);
    } else {
        ensureOrderTemplateButton();
    }
    // === ЕДИНАЯ СИСТЕМА КОНТУРНЫХ SVG-ИКОНОК (в стиле бокового меню) ===
    const CRM_SVG_PATHS = {
        chart: '<path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-6"/>',
        box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
        truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h2"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
        card: '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
        wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
        file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
        clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/>',
        download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
        save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
        refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
        zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
        trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
        lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        building: '<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
        cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
        check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
        alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
        info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'
    };

    const CRM_EMOJI_MAP = {
        '📊': 'chart',
        '📈': 'chart',
        '📦': 'box',
        '🚚': 'truck',
        '💳': 'card',
        '💰': 'wallet',
        '💸': 'wallet',
        '📋': 'clipboard',
        '📄': 'file',
        '📝': 'file',
        '📥': 'download',
        '💾': 'save',
        '♻️': 'refresh',
        '♻': 'refresh',
        '🔄': 'refresh',
        '⚡': 'zap',
        '🧹': 'trash',
        '🗑️': 'trash',
        '🗑': 'trash',
        '🔒': 'lock',
        '⏳': 'clock',
        '🏭': 'building',
        '🛒': 'cart',
        '✅': 'check',
        '⚠️': 'alert',
        '⚠': 'alert',
        'ℹ️': 'info',
        'ℹ': 'info',
        '🔍': 'search'
    };

    const CRM_EMOJI_REGEX = /(♻️|🗑️|⚠️|ℹ️|📊|📈|📦|🚚|💳|💰|💸|📋|📄|📝|📥|💾|♻|🔄|⚡|🧹|🗑|🔒|⏳|🏭|🛒|✅|⚠|ℹ|🔍)/g;

    function crmIcon(name, size = 15) {
        const body = CRM_SVG_PATHS[name] || CRM_SVG_PATHS.info;
        return `<svg class="crm-inline-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:-0.18em; margin-right:0.28em; flex-shrink:0;" aria-hidden="true">${body}</svg>`;
    }

    function iconifyElementTree(root) {
        if (!root || root.nodeType !== 1) return;
        const skipTags = new Set(['SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA', 'SELECT', 'OPTION', 'SVG', 'PATH', 'CODE']);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const parent = node.parentElement;
                if (!parent || skipTags.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
                if (parent.closest && parent.closest('svg, select, option, textarea')) return NodeFilter.FILTER_REJECT;
                if (!node.nodeValue || !CRM_EMOJI_REGEX.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
                CRM_EMOJI_REGEX.lastIndex = 0;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const targets = [];
        let n;
        while ((n = walker.nextNode())) targets.push(n);

        targets.forEach(textNode => {
            const text = textNode.nodeValue;
            if (!text) return;
            CRM_EMOJI_REGEX.lastIndex = 0;
            const frag = document.createDocumentFragment();
            let lastIdx = 0;
            let match;
            const isDialogIcon = textNode.parentElement && (
                textNode.parentElement.id === 'noticeIcon' ||
                textNode.parentElement.id === 'confirmIcon' ||
                textNode.parentElement.id === 'promptIcon'
            );
            const iconSize = isDialogIcon ? 34 : 15;
            while ((match = CRM_EMOJI_REGEX.exec(text)) !== null) {
                if (match.index > lastIdx) {
                    frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
                }
                const key = CRM_EMOJI_MAP[match[0]];
                if (key) {
                    const tmp = document.createElement('span');
                    tmp.innerHTML = crmIcon(key, iconSize);
                    const svg = tmp.firstChild;
                    if (isDialogIcon && svg) {
                        svg.style.marginRight = '0';
                        svg.style.color = key === 'alert' ? 'var(--danger, #dc2626)' : (key === 'check' ? 'var(--success, #059669)' : 'var(--primary, #1769e8)');
                    }
                    if (svg) frag.appendChild(svg);
                }
                lastIdx = match.index + match[0].length;
            }
            if (lastIdx < text.length) {
                frag.appendChild(document.createTextNode(text.slice(lastIdx)));
            }
            if (textNode.parentNode) {
                textNode.parentNode.replaceChild(frag, textNode);
            }
        });
    }

    function initCrmOutlineIcons() {
        iconifyElementTree(document.body);
        if (window._crmIconObserver) return;
        let rafPending = false;
        const pendingRoots = new Set();
        const observer = new MutationObserver(mutations => {
            for (const m of mutations) {
                if (m.type === 'childList') {
                    m.addedNodes.forEach(node => {
                        if (node.nodeType === 1) pendingRoots.add(node);
                        else if (node.nodeType === 3 && node.parentElement) pendingRoots.add(node.parentElement);
                    });
                } else if (m.type === 'characterData' && m.target.parentElement) {
                    pendingRoots.add(m.target.parentElement);
                }
            }
            if (!rafPending && pendingRoots.size > 0) {
                rafPending = true;
                requestAnimationFrame(() => {
                    rafPending = false;
                    const batch = Array.from(pendingRoots);
                    pendingRoots.clear();
                    batch.forEach(el => iconifyElementTree(el));
                });
            }
        });
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        window._crmIconObserver = observer;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCrmOutlineIcons);
    } else {
        initCrmOutlineIcons();
    }

    /* === Отслеживание курсора для градиентной обводки кликабельных карточек === */
    if (!window._crmSpotHoverInit) {
        window._crmSpotHoverInit = true;
        const SPOT_CARD_SELECTOR = '.crm-stat-clickable, .crm-admin-stats-grid .crm-stat, .crm-home-stats-2x2 .crm-stat, .crm-report-tile, .crm-reserve-box.crm-stat-clickable, .crm-mini-metric.crm-stat-clickable';
        document.addEventListener('pointermove', function(e) {
            const card = e.target && e.target.closest ? e.target.closest(SPOT_CARD_SELECTOR) : null;
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - rect.left).toFixed(1) + 'px');
            card.style.setProperty('--my', (e.clientY - rect.top).toFixed(1) + 'px');
        }, { passive: true });
    }

    function handleAdminNewOrderQtyKey(e, sku, inputEl) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = String(inputEl.value || '');
            const alreadyConfirmed = window._crmQtyConfirmedNewOrder && window._crmQtyConfirmedNewOrder.sku === sku && window._crmQtyConfirmedNewOrder.val === val;
            if (alreadyConfirmed) {
                window._crmQtyConfirmedNewOrder = null;
                const sInp = document.getElementById('adminOrderProdSearch');
                if (sInp) {
                    sInp.value = '';
                    renderAdminNewOrderProducts();
                    setTimeout(() => { sInp.focus(); }, 20);
                } else {
                    inputEl.blur();
                }
                return;
            }
            setAdminOrderQty(sku, inputEl.value, inputEl);
            window._crmQtyConfirmedNewOrder = { sku, val: String(inputEl.value || '') };
            flashQtyConfirmed(inputEl);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            window._crmQtyConfirmedNewOrder = null;
            const sInp = document.getElementById('adminOrderProdSearch');
            if (sInp) sInp.focus();
        }
    }

    /* === Клавиатурная навигация в таблицах «Новый счёт» и «Каталог клиента» (↑↓ / Alt+↓ → Enter → кол-во → Enter) === */
    if (!window._crmTableSearchKbdInit) {
        window._crmTableSearchKbdInit = true;
        const TABLE_SEARCH_MAP = {
            adminOrderProdSearch: 'adminOrderProductsBody',
            supplyProdSearch: 'supplyProductsBody',
            searchInput: 'catalogTableBody'
        };
        const _activeRowIdx = {};

        function getNavRows(tbodyId) {
            const tb = document.getElementById(tbodyId);
            if (!tb) return [];
            return Array.from(tb.querySelectorAll('tr')).filter(tr => tr.querySelector('input.qty-input'));
        }

        function setNavRow(tbodyId, idx) {
            const rows = getNavRows(tbodyId);
            rows.forEach((tr, i) => tr.classList.toggle('crm-kbd-row-active', i === idx));
            _activeRowIdx[tbodyId] = idx;
            if (rows[idx]) rows[idx].scrollIntoView({ block: 'nearest' });
        }

        document.addEventListener('keydown', function(e) {
            const t = e.target;
            if (!t || !t.id || !TABLE_SEARCH_MAP[t.id]) return;
            const tbodyId = TABLE_SEARCH_MAP[t.id];
            const rows = getNavRows(tbodyId);
            if (!rows.length) return;
            let cur = typeof _activeRowIdx[tbodyId] === 'number' ? _activeRowIdx[tbodyId] : -1;
            if (cur >= rows.length) cur = rows.length - 1;

            if (e.key === 'ArrowDown' || (e.altKey && e.key === 'ArrowDown')) {
                e.preventDefault();
                setNavRow(tbodyId, cur < rows.length - 1 ? cur + 1 : 0);
            } else if (e.key === 'ArrowUp' || (e.altKey && e.key === 'ArrowUp')) {
                e.preventDefault();
                setNavRow(tbodyId, cur > 0 ? cur - 1 : rows.length - 1);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const pick = cur >= 0 ? cur : 0;
                const row = rows[pick];
                if (!row) return;
                setNavRow(tbodyId, pick);
                const qtyInp = row.querySelector('input.qty-input');
                if (qtyInp && !qtyInp.disabled) {
                    qtyInp.focus();
                    qtyInp.select();
                    qtyInp.scrollIntoView({ block: 'nearest' });
                }
            } else if (e.key === 'Escape') {
                rows.forEach(tr => tr.classList.remove('crm-kbd-row-active'));
                _activeRowIdx[tbodyId] = -1;
            }
        });

        document.addEventListener('input', function(e) {
            const t = e.target;
            if (!t || !t.id || !TABLE_SEARCH_MAP[t.id]) return;
            const tbodyId = TABLE_SEARCH_MAP[t.id];
            setTimeout(() => {
                const rows = getNavRows(tbodyId);
                if (t.value.trim() && rows.length > 0) setNavRow(tbodyId, 0);
                else {
                    rows.forEach(tr => tr.classList.remove('crm-kbd-row-active'));
                    _activeRowIdx[tbodyId] = -1;
                }
            }, 0);
        });
    }

    function handleNewSupplyQtyKey(e, sku, inputEl) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const val = String(inputEl.value || '');
            const alreadyConfirmed = window._crmQtyConfirmedNewSup && window._crmQtyConfirmedNewSup.sku === sku && window._crmQtyConfirmedNewSup.val === val;
            if (alreadyConfirmed) {
                window._crmQtyConfirmedNewSup = null;
                const sInp = document.getElementById('supplyProdSearch');
                if (sInp) {
                    sInp.value = '';
                    renderSupplyProductsList();
                    setTimeout(() => { sInp.focus(); }, 20);
                } else {
                    inputEl.blur();
                }
                return;
            }
            setSupplyItemQty(sku, inputEl.value, inputEl);
            window._crmQtyConfirmedNewSup = { sku, val: String(inputEl.value || '') };
            if (typeof flashQtyConfirmed === 'function') flashQtyConfirmed(inputEl);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            window._crmQtyConfirmedNewSup = null;
            const sInp = document.getElementById('supplyProdSearch');
            if (sInp) sInp.focus();
        }
    }

    function enhanceModalFullWidthSearch() {
        const targets = [
            { inputId: 'adminOrderProdSearch', noteId: 'adminOrderNoteInput' },
            { inputId: 'supplyProdSearch', noteId: 'supplyNoteInput' }
        ];
        targets.forEach(({ inputId, noteId }) => {
            const inp = document.getElementById(inputId);
            if (!inp || inp.dataset.fullBarEnhanced === '1') return;
            const fieldWrap = inp.parentElement;
            const grid = fieldWrap ? fieldWrap.parentElement : null;
            if (!grid || !grid.classList.contains('grid-3')) return;

            inp.dataset.fullBarEnhanced = '1';
            const noteInp = document.getElementById(noteId);
            if (noteInp && noteInp.parentElement && noteInp.parentElement.parentElement === grid) {
                noteInp.parentElement.style.gridColumn = 'span 2';
            }

            const bar = document.createElement('div');
            bar.className = 'crm-combo-wrap';
            bar.style.marginBottom = '10px';
            bar.innerHTML =
                '<div class="crm-combo-input-row">' +
                    '<span class="crm-combo-search-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
                    '<span class="crm-combo-kbd-hint">Alt+↓ / ↑↓ • Enter — выбрать</span>' +
                '</div>';
            const row = bar.querySelector('.crm-combo-input-row');
            inp.classList.add('crm-combo-input');
            inp.placeholder = 'Начните вводить артикул или название...';
            row.insertBefore(inp, row.querySelector('.crm-combo-kbd-hint'));

            fieldWrap.remove();
            grid.parentNode.insertBefore(bar, grid.nextSibling);
        });

        const buyerSearch = document.getElementById('searchInput');
        if (buyerSearch && buyerSearch.dataset.fullBarEnhanced !== '1') {
            const filterRow = buyerSearch.parentElement;
            if (filterRow && filterRow.parentNode) {
                buyerSearch.dataset.fullBarEnhanced = '1';
                const bar = document.createElement('div');
                bar.className = 'crm-combo-wrap';
                bar.style.marginBottom = '10px';
                bar.innerHTML =
                    '<div class="crm-combo-input-row">' +
                        '<span class="crm-combo-search-ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
                        '<span class="crm-combo-kbd-hint">Alt+↓ / ↑↓ • Enter — выбрать</span>' +
                    '</div>';
                const row = bar.querySelector('.crm-combo-input-row');
                buyerSearch.style.flex = '';
                buyerSearch.style.minWidth = '';
                buyerSearch.classList.add('crm-combo-input');
                buyerSearch.placeholder = 'Начните вводить артикул или название...';
                row.insertBefore(buyerSearch, row.querySelector('.crm-combo-kbd-hint'));
                filterRow.parentNode.insertBefore(bar, filterRow);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', enhanceModalFullWidthSearch);
    } else {
        enhanceModalFullWidthSearch();
    }

    /* === Единая пагинация (25 / 50 / 100 / Все) для всех основных таблиц === */
    var CRM_PAGER_STORAGE_KEY = 'b2b_table_page_sizes';
    var _crmTablePages = window._crmTablePages || (window._crmTablePages = {});
    var _crmTableSizes = null;

    function ensureCrmTablePages() {
        if (!_crmTablePages || typeof _crmTablePages !== 'object') {
            _crmTablePages = window._crmTablePages || (window._crmTablePages = {});
        }
        return _crmTablePages;
    }

    function ensureCrmTableSizes() {
        if (_crmTableSizes && typeof _crmTableSizes === 'object') return _crmTableSizes;
        try {
            _crmTableSizes = JSON.parse(localStorage.getItem('b2b_table_page_sizes') || '{}') || {};
        } catch (_) { _crmTableSizes = {}; }
        return _crmTableSizes;
    }

    function getCrmPageSize(key) {
        var sizes = ensureCrmTableSizes();
        if (Object.prototype.hasOwnProperty.call(sizes, key)) {
            const v = Number(sizes[key]);
            if (v === 0 || v === 25 || v === 50 || v === 100) return v;
        }
        return 50;
    }

    function setCrmPageSize(key, val) {
        var sizes = ensureCrmTableSizes();
        const num = Number(val);
        sizes[key] = (num === 0 || num === 25 || num === 50 || num === 100) ? num : 50;
        try { localStorage.setItem('b2b_table_page_sizes', JSON.stringify(sizes)); } catch (_) {}
        if (key === 'catalog') {
            currentPage = 1;
            if (typeof renderCatalog === 'function') renderCatalog(true);
            return;
        }
        ensureCrmTablePages()[key] = 1;
        const map = (window.CRM_TABLE_PAGER_MAP || {})[key];
        if (map) applyTablePagination(map.tbodyId, key);
    }

    function setCrmTablePage(key, nextPage) {
        ensureCrmTablePages()[key] = Math.max(1, Number(nextPage) || 1);
        const map = (window.CRM_TABLE_PAGER_MAP || {})[key];
        if (map) applyTablePagination(map.tbodyId, key);
    }

    var CRM_TABLE_PAGER_MAP = window.CRM_TABLE_PAGER_MAP = {
        buyerOrders: { tbodyId: 'buyerOrdersTableBody' },
        buyerReserves: { tbodyId: 'buyerReservesTableBody' },
        adminCatalog: { tbodyId: 'adminCatalogTableBody' },
        adminProducts: { tbodyId: 'adminProductsTableBody' },
        clients: { tbodyId: 'clientsTableBody' },
        orders: { tbodyId: 'ordersTableBody' },
        payments: { tbodyId: 'paymentsTableBody' },
        suppliers: { tbodyId: 'suppliersTableBody' },
        supplies: { tbodyId: 'suppliesTableBody' }
    };

    function applyTablePagination(tbodyId, key) {
        const tbody = document.getElementById(tbodyId);
        if (!tbody) return;
        const allRows = Array.from(tbody.querySelectorAll('tr'));
        const dataRows = allRows.filter(tr => {
            const firstTd = tr.querySelector('td');
            return !(allRows.length === 1 && firstTd && firstTd.hasAttribute('colspan'));
        });
        const total = dataRows.length;
        const size = getCrmPageSize(key);
        const effSize = size > 0 ? size : Math.max(1, total);
        const totalPages = size > 0 ? (Math.ceil(total / effSize) || 1) : 1;
        const pages = ensureCrmTablePages();
        let page = pages[key] || 1;
        if (page > totalPages) page = totalPages;
        if (page < 1) page = 1;
        pages[key] = page;

        const start = (page - 1) * effSize;
        const end = size > 0 ? Math.min(start + effSize, total) : total;

        dataRows.forEach((tr, idx) => {
            tr.style.display = (size === 0 || (idx >= start && idx < end)) ? '' : 'none';
        });

        const table = tbody.closest('table');
        if (!table) return;
        let anchor = table.parentElement;
        if (!anchor || anchor === document.body) anchor = table;

        let bar = document.getElementById('crmPager_' + key);
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'crmPager_' + key;
            bar.className = 'crm-pager-bar';
            if (anchor.parentNode) {
                anchor.parentNode.insertBefore(bar, anchor.nextSibling);
            }
        }

        const sizeOpts = [25, 50, 100, 0].map(sz => `<option value="${sz}" ${size === sz ? 'selected' : ''}>${sz === 0 ? 'Все' : sz}</option>`).join('');
        const rangeText = total === 0
            ? 'Записей: <strong>0</strong>'
            : `Показано <strong>${start + 1}–${end}</strong> из <strong>${total}</strong>`;
        bar.innerHTML =
            `<div class="crm-pager-left">` +
                `<span>${rangeText}</span>` +
                `<label class="crm-pager-size-wrap">Показывать: <select class="crm-pager-size" onchange="setCrmPageSize('${key}', this.value)">${sizeOpts}</select></label>` +
            `</div>` +
            `<div class="crm-pager-nav">` +
                `<button type="button" class="btn btn-outline" ${page <= 1 ? 'disabled' : ''} onclick="setCrmTablePage('${key}', ${page - 1})">← Назад</button>` +
                `<span class="crm-pager-page">Стр. ${page} из ${totalPages}</span>` +
                `<button type="button" class="btn btn-outline" ${page >= totalPages ? 'disabled' : ''} onclick="setCrmTablePage('${key}', ${page + 1})">Вперед →</button>` +
            `</div>`;
    }

    (function wrapCrmTablesWithPager() {
        if (window._crmPagerWrapped) return;
        window._crmPagerWrapped = true;
        const defs = [
            ['renderBuyerOrders', 'buyerOrdersTableBody', 'buyerOrders'],
            ['renderBuyerReserves', 'buyerReservesTableBody', 'buyerReserves'],
            ['renderAdminCatalogView', 'adminCatalogTableBody', 'adminCatalog'],
            ['renderClientsTable', 'clientsTableBody', 'clients'],
            ['renderOrdersTable', 'ordersTableBody', 'orders'],
            ['renderPaymentsTable', 'paymentsTableBody', 'payments'],
            ['renderSuppliersTable', 'suppliersTableBody', 'suppliers'],
            ['renderSuppliesTable', 'suppliesTableBody', 'supplies']
        ];
        defs.forEach(([fnName, tbodyId, key]) => {
            try {
                const orig = eval(fnName);
                if (typeof orig === 'function') {
                    window[fnName] = function() {
                        const res = orig.apply(this, arguments);
                        applyTablePagination(tbodyId, key);
                        return res;
                    };
                }
            } catch (_) {}
        });
        setTimeout(() => {
            defs.forEach(([, tbodyId, key]) => applyTablePagination(tbodyId, key));
        }, 50);
    })();

    /* === Загрузка поставки из Excel (Артикул | Кол-во | Цена или полный шаблон 6 колонок) + поле Уп. норма === */
    function isServiceProduct(prodOrSku) {
        const skuRaw = (prodOrSku && typeof prodOrSku === 'object') ? prodOrSku.sku : prodOrSku;
        const skuKey = String(skuRaw || '').trim().toLowerCase();
        if (skuKey === 'z99999ex00') return true;
        const p = (prodOrSku && typeof prodOrSku === 'object')
            ? prodOrSku
            : (products || []).find(x => String(x.sku || '').trim().toLowerCase() === skuKey);
        return Boolean(p && p.isService === true);
    }

    async function recalculateAllStock() {
        const ok = await showConfirm(
            'Пересчитать остаток «На складе» по ВСЕМ товарам строго по документам?\n\nФормула: Приходы (статус «Приход на склад») − Отгрузки (проведённые накладные).',
            'Пересчёт остатков склада',
            '🔄'
        );
        if (!ok) return;

        const incomingMap = {};
        (supplies || []).forEach(s => {
            if (!s || s.status !== 'received') return;
            (s.items || []).forEach(it => {
                const k = String(it.sku || '').trim().toLowerCase();
                if (!k) return;
                incomingMap[k] = (incomingMap[k] || 0) + (Number(it.qty) || 0);
            });
        });

        const outgoingMap = {};
        (orders || []).forEach(o => {
            if (!o || !o.isShipped || o.status === 'deleted' || o.status === 'cancelled') return;
            (o.items || []).forEach(it => {
                const k = String(it.sku || '').trim().toLowerCase();
                if (!k) return;
                outgoingMap[k] = (outgoingMap[k] || 0) + (Number(it.qty) || 0);
            });
        });

        const changed = [];
        const negative = [];
        (products || []).forEach(p => {
            const k = String(p.sku || '').trim().toLowerCase();
            if (!k) return;
            if (isServiceProduct(p)) {
                if ((Number(p.stock) || 0) !== 0) {
                    changed.push(`${p.sku}: ${Number(p.stock) || 0} → 0 (услуга)`);
                    p.stock = 0;
                }
                return;
            }
            const inc = incomingMap[k] || 0;
            const out = outgoingMap[k] || 0;
            const rawBal = inc - out;
            if (rawBal < 0) negative.push(`${p.sku} (${inc} − ${out} = ${rawBal})`);
            const newStock = Math.max(0, rawBal);
            const oldStock = Number(p.stock) || 0;
            if (oldStock !== newStock) {
                changed.push(`${p.sku}: ${oldStock} → ${newStock}`);
                p.stock = newStock;
            }
        });

        safeStorageSet('b2b_products', products);
        if (typeof renderAdminProducts === 'function') renderAdminProducts();
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
        if (typeof renderCatalog === 'function') renderCatalog(false);
        if (window.crmUpdateStats) window.crmUpdateStats();

        let msg = changed.length === 0
            ? 'Все остатки уже совпадают с документами (расхождений не найдено).'
            : `Обновлено артикулов: ${changed.length}.\n` + changed.slice(0, 12).join('\n') + (changed.length > 12 ? `\n…и ещё ${changed.length - 12}` : '');
        if (negative.length > 0) {
            msg += `\n\n⚠️ Отгрузки превышают приходы (выставлено 0): ${negative.slice(0, 8).join(', ')}${negative.length > 8 ? ` и ещё ${negative.length - 8}` : ''}.`;
        }
        showNotice(msg, 'Остатки пересчитаны', changed.length > 0 ? '✅' : 'ℹ️');
    }

    function ensurePackQtyAndSupplyExcelUI() {
        const wEl = document.getElementById('singleWeight');
        if (wEl && !document.getElementById('singlePackQty')) {
            const wWrap = wEl.parentElement;
            if (wWrap && wWrap.parentNode) {
                const pqWrap = document.createElement('div');
                pqWrap.innerHTML = '<label>Норма упаковки</label><input type="number" min="0" step="1" id="singlePackQty" placeholder="—">';
                wWrap.parentNode.insertBefore(pqWrap, wWrap.nextSibling);
            }
        }

        const supModal = document.getElementById('adminNewSupplyModal');
        if (supModal && !document.getElementById('supplyExcelInput')) {
            const headerRow = supModal.querySelector('.modal-content > div:first-child');
            const closeBtn = headerRow ? headerRow.querySelector('button') : null;
            if (headerRow && closeBtn) {
                const wrap = document.createElement('div');
                wrap.style.cssText = 'display:flex; align-items:center; gap:8px; margin-left:auto; margin-right:12px;';
                wrap.innerHTML =
                    '<button type="button" class="btn btn-outline" style="padding:6px 12px; font-size:12px; font-weight:600;" onclick="document.getElementById(\'supplyExcelInput\').click()" title="Колонки: Артикул, Кол-во, Цена (наименование и норма упаковки берутся из каталога). Также поддерживается шаблон из 6 колонок.">📥 Загрузить из Excel</button>' +
                    '<input type="file" id="supplyExcelInput" accept=".xlsx,.xls,.csv" style="display:none;" onchange="importSupplyFromExcel(event)">';
                headerRow.insertBefore(wrap, closeBtn);
            }
        }

        const ordModal = document.getElementById('adminNewOrderModal');
        if (ordModal && !document.getElementById('adminNewOrderExcelInput')) {
            const oHeaderRow = ordModal.querySelector('.modal-content > div:first-child');
            const oCloseBtn = oHeaderRow ? oHeaderRow.querySelector('button') : null;
            if (oHeaderRow && oCloseBtn) {
                const oWrap = document.createElement('div');
                oWrap.style.cssText = 'display:flex; align-items:center; gap:8px; margin-left:auto; margin-right:12px;';
                oWrap.innerHTML =
                    '<button type="button" class="btn btn-outline" style="padding:6px 12px; font-size:12px; font-weight:600;" onclick="document.getElementById(\'adminNewOrderExcelInput\').click()" title="Колонки: Артикул, Кол-во, Цена (наименование и норма упаковки берутся из каталога)">📥 Загрузить из Excel</button>' +
                    '<input type="file" id="adminNewOrderExcelInput" accept=".xlsx,.xls,.csv" style="display:none;" onchange="importAdminNewOrderFromExcel(event)">';
                oHeaderRow.insertBefore(oWrap, oCloseBtn);
            }
        }
    }

    function _readExcelWorkbookFromFile(file, onDone, onError) {
        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const data = new Uint8Array(evt.target.result);
                let wb;
                const isCsv = /\.csv$/i.test(file.name || '');
                if (isCsv && typeof TextDecoder !== 'undefined') {
                    let text;
                    try {
                        text = new TextDecoder('utf-8', { fatal: true }).decode(data);
                    } catch (_) {
                        text = new TextDecoder('windows-1251').decode(data);
                    }
                    wb = XLSX.read(text, { type: 'string' });
                } else {
                    wb = XLSX.read(data, { type: 'array', codepage: 1251 });
                }
                const ws = wb.Sheets[wb.SheetNames[0]];
                const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
                onDone(rows || []);
            } catch (err) {
                onError(err);
            }
        };
        reader.readAsArrayBuffer(file);
    }

    function _parseSupplyExcelRows(rows) {
        const toNum = (v) => {
            if (typeof v === 'number') return isFinite(v) ? v : 0;
            const s = String(v ?? '').replace(/\u00a0/g, '').replace(/\s+/g, '').replace(',', '.');
            const n = parseFloat(s);
            return isFinite(n) ? n : 0;
        };

        let headerIdx = -1;
        let colSku = -1, colName = -1, colUnit = -1, colQty = -1, colPack = -1, colPrice = -1;

        // 1) Поиск строки заголовков
        for (let r = 0; r < Math.min(15, rows.length); r++) {
            const row = rows[r] || [];
            const foundSku = row.findIndex(c => /артикул|sku|код|part\s*(no|num)?|item\s*code/i.test(String(c || '').trim()));
            if (foundSku >= 0) {
                headerIdx = r;
                colSku = foundSku;
                colName = row.findIndex((c, idx) => idx !== colSku && /наимен|назв|товар|описан|name|desc/i.test(String(c || '').trim()));
                colUnit = row.findIndex((c, idx) => idx !== colSku && /^(ед\.?|единиц|unit|uom)/i.test(String(c || '').trim()));
                colQty = row.findIndex((c, idx) => idx !== colSku && /кол|заяв|накл|qty|quant|приход|заказ|шт/i.test(String(c || '').trim()));
                colPack = row.findIndex((c, idx) => idx !== colSku && /уп\.?\s*норм|норм.*уп|упаков|pack|кратн/i.test(String(c || '').trim()));
                colPrice = row.findIndex((c, idx) => idx !== colSku && /цена|cost|price|стоим|прайс/i.test(String(c || '').trim()));
                break;
            }
        }

        // 2) Файл без заголовков — определяем формат (3 колонки или 6 колонок)
        if (headerIdx < 0) {
            const sample = rows.find(row => row && row.some(c => String(c ?? '').trim() !== '')) || [];
            const nonEmptyCount = sample.filter(c => String(c ?? '').trim() !== '').length;
            const looksLikeSimple3 = nonEmptyCount <= 4 || (
                sample.length >= 3 &&
                String(sample[1] ?? '').trim() !== '' &&
                /^[\d\s.,+-]+$/.test(String(sample[1] ?? '').trim()) &&
                /^[\d\s.,+-]+$/.test(String(sample[2] ?? '').trim())
            );
            if (looksLikeSimple3) {
                colSku = 0; colQty = 1; colPrice = 2;
                colName = -1; colUnit = -1; colPack = -1;
            } else {
                colSku = 0; colName = 1; colUnit = 2; colQty = 3; colPack = 4; colPrice = 5;
            }
        } else {
            // Если заголовки есть, но не нашли кол-во/цену по имени — подставим следующие свободные колонки
            if (colQty < 0 && colPrice < 0 && colName < 0) {
                colQty = colSku + 1;
                colPrice = colSku + 2;
            } else if (colQty < 0) {
                const candidate = [colSku + 1, colSku + 2, 1, 2, 3, 4].find(idx => idx >= 0 && idx !== colSku && idx !== colName && idx !== colUnit && idx !== colPack && idx !== colPrice);
                if (candidate !== undefined) colQty = candidate;
            } else if (colPrice < 0) {
                const candidate = [2, 1, 3, 4, 5].find(idx => idx !== colSku && idx !== colName && idx !== colUnit && idx !== colPack && idx !== colQty);
                if (candidate !== undefined) colPrice = candidate;
            }
        }

        const parsed = [];
        const startRow = headerIdx >= 0 ? headerIdx + 1 : 0;
        for (let i = startRow; i < rows.length; i++) {
            const r = rows[i] || [];
            const sku = colSku >= 0 ? String(r[colSku] ?? '').trim() : '';
            if (!sku) continue;
            // Пропускаем возможную итоговую строку ("Итого", "Total")
            if (/^(итого|всего|total|sum)(\s|:|$)/i.test(sku)) continue;

            const qty = colQty >= 0 ? Math.max(0, Math.round(toNum(r[colQty]))) : 0;
            if (qty <= 0) continue;

            const cost = colPrice >= 0 ? Math.max(0, toNum(r[colPrice])) : 0;
            const nameFromFile = colName >= 0 ? String(r[colName] ?? '').trim() : '';
            const unitFromFile = colUnit >= 0 ? String(r[colUnit] ?? '').trim() : '';
            const packFromFile = colPack >= 0 ? Math.max(0, parseInt(toNum(r[colPack]), 10) || 0) : 0;

            parsed.push({ sku, qty, cost, nameFromFile, unitFromFile, packFromFile });
        }
        return parsed;
    }

    /* === Модалка ручного добавления отсутствующих артикулов при импорте из Excel === */
    var _missingSkuQueueState = null;

    function _ensureMissingSkuModal() {
        let modal = document.getElementById('missingSkuQueueModal');
        if (modal) return modal;
        modal = document.createElement('div');
        modal.id = 'missingSkuQueueModal';
        modal.className = 'modal';
        modal.style.cssText = 'display:none; position:fixed; inset:0; background:rgba(15,23,42,0.55); z-index:10050; align-items:center; justify-content:center; padding:16px;';
        modal.innerHTML =
            '<div class="modal-content" style="background:#fff; border-radius:14px; width:100%; max-width:680px; padding:20px 24px; box-shadow:0 20px 60px rgba(0,0,0,0.22); max-height:92vh; overflow-y:auto;">' +
                '<div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:12px;">' +
                    '<div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">' +
                        '<h3 style="margin:0; font-size:18px; color:#1e293b;">⚠️ Товара нет в каталоге</h3>' +
                        '<span id="msqProgressBadge" style="background:#fef3c7; color:#92400e; font-size:12px; font-weight:700; padding:2px 10px; border-radius:999px;"></span>' +
                    '</div>' +
                    '<button type="button" onclick="closeMissingSkuModal()" style="background:none; border:none; font-size:22px; color:#64748b; cursor:pointer; line-height:1;">&times;</button>' +
                '</div>' +
                '<div id="msqBanner" style="background:#fffbeb; border:1px solid #fcd34d; border-radius:10px; padding:10px 14px; font-size:13px; color:#78350f; margin-bottom:14px; line-height:1.45;"></div>' +
                '<div style="display:grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap:10px 12px;">' +
                    '<div><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Артикул *</label><input type="text" id="msqSku" style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                    '<div style="grid-column: span 2;"><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Наименование товара *</label><input type="text" id="msqName" placeholder="Введите название товара" style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                    '<div><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Базовая цена EUR (с НДС) *</label><input type="number" step="0.001" min="0" id="msqPrice" placeholder="0.000" style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                    '<div><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Остаток</label><input type="number" min="0" step="1" id="msqStock" value="0" style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                    '<div><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Ед. изм.</label><input type="text" id="msqUnit" value="шт." style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                    '<div><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Вес 1 шт (кг)</label><input type="number" step="0.001" min="0" id="msqWeight" value="0" style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                    '<div><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Норма упаковки</label><input type="number" min="0" step="1" id="msqPackQty" placeholder="—" style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                    '<div><label style="display:block; font-size:12px; font-weight:600; color:#475569; margin-bottom:4px;">Категория</label><input type="text" id="msqCategory" placeholder="Необязательно" style="width:100%; min-height:36px; padding:6px 10px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; box-sizing:border-box;"></div>' +
                '</div>' +
                '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:18px; flex-wrap:wrap;">' +
                    '<button type="button" onclick="saveMissingSkuAndContinue()" style="background:#0f172a; color:#fff; border:none; border-radius:8px; padding:10px 20px; font-size:13px; font-weight:700; cursor:pointer;">Сохранить товар и добавить</button>' +
                    '<div style="display:flex; gap:8px;">' +
                        '<button type="button" class="btn btn-outline" onclick="skipMissingSkuAndContinue()" style="padding:8px 14px; font-size:13px;">Пропустить</button>' +
                        '<button type="button" class="btn btn-outline" onclick="closeMissingSkuModal()" style="padding:8px 14px; font-size:13px;">Закрыть</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
        document.body.appendChild(modal);
        return modal;
    }

    function _renderCurrentMissingSkuStep() {
        const st = _missingSkuQueueState;
        const modal = _ensureMissingSkuModal();
        if (!st || st.index >= st.queue.length) {
            modal.style.display = 'none';
            const doneCb = st ? st.onComplete : null;
            const summary = st ? { added: st.addedCount, skipped: st.skippedCount, found: st.foundCount } : null;
            _missingSkuQueueState = null;
            if (doneCb && summary) doneCb(summary);
            return;
        }
        const entry = st.queue[st.index];
        const totalQty = entry.rows.reduce((s, r) => s + (Number(r.qty) || 0), 0);
        const firstCost = entry.rows.find(r => r.cost > 0)?.cost || 0;
        const firstRow = entry.rows[0] || {};

        const badge = document.getElementById('msqProgressBadge');
        if (badge) badge.textContent = `${st.index + 1} из ${st.queue.length}`;

        const banner = document.getElementById('msqBanner');
        if (banner) {
            banner.innerHTML =
                `Товара с артикулом <strong>${escapeHtml(entry.sku)}</strong> нет в каталоге — добавьте его вручную, чтобы он попал в базу и документ.` +
                `<div style="margin-top:4px; font-size:12px; color:#92400e;">В файле Excel: строк — <strong>${entry.rows.length}</strong>, суммарное кол-во — <strong>${totalQty}</strong>${firstCost > 0 ? `, цена из файла — <strong>${firstCost.toFixed(3)}</strong>` : ''}.</div>`;
        }

        document.getElementById('msqSku').value = entry.sku;
        document.getElementById('msqName').value = firstRow.nameFromFile || '';
        document.getElementById('msqPrice').value = '';
        document.getElementById('msqStock').value = '0';
        document.getElementById('msqUnit').value = firstRow.unitFromFile || 'шт.';
        document.getElementById('msqWeight').value = '0';
        document.getElementById('msqPackQty').value = firstRow.packFromFile > 0 ? String(firstRow.packFromFile) : '';
        document.getElementById('msqCategory').value = '';

        modal.style.display = 'flex';
        setTimeout(() => {
            const nameEl = document.getElementById('msqName');
            if (nameEl) nameEl.focus();
        }, 40);
    }

    function _openMissingSkuQueueModal(queue, foundCount, onInsertProductRow, onComplete) {
        if (!queue || queue.length === 0) {
            if (onComplete) onComplete({ added: 0, skipped: 0, found: foundCount });
            return;
        }
        _missingSkuQueueState = {
            queue,
            index: 0,
            foundCount: foundCount || 0,
            addedCount: 0,
            skippedCount: 0,
            onInsertProductRow,
            onComplete
        };
        _renderCurrentMissingSkuStep();
    }

    function saveMissingSkuAndContinue() {
        const st = _missingSkuQueueState;
        if (!st || st.index >= st.queue.length) return;
        const entry = st.queue[st.index];

        const sku = String(document.getElementById('msqSku').value || '').trim();
        const name = String(document.getElementById('msqName').value || '').trim();
        const priceRaw = String(document.getElementById('msqPrice').value || '').replace(',', '.');
        const price = Math.max(0, parseFloat(priceRaw) || 0);
        const stock = Math.max(0, parseInt(document.getElementById('msqStock').value, 10) || 0);
        const unit = String(document.getElementById('msqUnit').value || '').trim() || 'шт.';
        const weightRaw = String(document.getElementById('msqWeight').value || '').replace(',', '.');
        const weight = Math.max(0, parseFloat(weightRaw) || 0);
        const packQty = Math.max(0, parseInt(document.getElementById('msqPackQty').value, 10) || 0);
        const category = String(document.getElementById('msqCategory').value || '').trim() || 'Общий каталог';

        if (!sku || !name) {
            showNotice('Укажите артикул и наименование товара.', 'Обязательные поля', '⚠️');
            return;
        }

        const dupIdx = products.findIndex(p => String(p.sku || '').trim().toLowerCase() === sku.toLowerCase());
        let prod;
        if (dupIdx >= 0) {
            showNotice(`Артикул «${sku}» уже существует в каталоге («${products[dupIdx].name}»). Используем существующую карточку.`, 'Уже в каталоге', 'ℹ️');
            prod = products[dupIdx];
        } else {
            prod = { sku, name, price: +price.toFixed(3), stock, category, unit, weight, packQty };
            products.unshift(prod);
            safeStorageSet('b2b_products', products);
            if (typeof populateCategories === 'function') populateCategories();
            if (typeof renderAdminProducts === 'function') renderAdminProducts();
            if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
            if (currentClient && typeof renderCatalog === 'function') renderCatalog(true);
        }

        if (st.onInsertProductRow) {
            entry.rows.forEach(row => st.onInsertProductRow(prod, row));
            st.addedCount += entry.rows.length;
        }
        st.index++;
        _renderCurrentMissingSkuStep();
    }

    function skipMissingSkuAndContinue() {
        const st = _missingSkuQueueState;
        if (!st || st.index >= st.queue.length) return;
        st.skippedCount += st.queue[st.index].rows.length;
        st.index++;
        _renderCurrentMissingSkuStep();
    }

    function closeMissingSkuModal() {
        const modal = document.getElementById('missingSkuQueueModal');
        if (modal) modal.style.display = 'none';
        const st = _missingSkuQueueState;
        if (st) {
            const remaining = st.queue.slice(st.index).reduce((s, e) => s + e.rows.length, 0);
            const doneCb = st.onComplete;
            const summary = { added: st.addedCount, skipped: st.skippedCount + remaining, found: st.foundCount };
            _missingSkuQueueState = null;
            if (doneCb) doneCb(summary);
        }
    }

    function _groupMissingRows(missingRows) {
        const map = new Map();
        missingRows.forEach(row => {
            const key = row.sku.toLowerCase();
            if (!map.has(key)) map.set(key, { sku: row.sku, rows: [] });
            map.get(key).rows.push(row);
        });
        return Array.from(map.values());
    }

    function importSupplyFromExcel(e) {
        const file = e && e.target && e.target.files ? e.target.files[0] : null;
        if (!file) return;
        if (!requireXlsx()) { e.target.value = ''; return; }
        _readExcelWorkbookFromFile(file, (rows) => {
            try {
                if (!rows || rows.length === 0) {
                    showNotice('Файл Excel пуст.', 'Нет данных', '⚠️');
                    return;
                }
                const parsed = _parseSupplyExcelRows(rows);
                if (parsed.length === 0) {
                    showNotice('Не найдено строк с количеством > 0. Проверьте колонки: Артикул, Кол-во, Цена.', 'Пустая загрузка', '⚠️');
                    return;
                }

                if (!window._pendingSupplyProductUpdates) window._pendingSupplyProductUpdates = {};
                let foundCount = 0;
                const missingRows = [];
                const importOrder = [];
                const seenImportSkus = new Set();

                const addProdRowToCart = (prod, { qty, cost, unitFromFile, packFromFile }) => {
                    const skuKey = String(prod.sku || '').trim().toLowerCase();
                    const upd = window._pendingSupplyProductUpdates[skuKey] || {};
                    if (packFromFile > 0 && Number(prod.packQty) !== packFromFile && !(Number(prod.packQty) > 0)) upd.packQty = packFromFile;
                    if (!prod.unit && unitFromFile) upd.unit = unitFromFile;
                    if (Object.keys(upd).length > 0) window._pendingSupplyProductUpdates[skuKey] = upd;

                    const realSku = prod.sku;
                    const finalCost = cost > 0 ? cost : (Number(prod.lastCostPrice ?? 0) || 0);
                    if (adminSupplyCart[realSku]) {
                        adminSupplyCart[realSku].qty += qty;
                        if (cost > 0) adminSupplyCart[realSku].cost = finalCost.toFixed(3);
                    } else {
                        adminSupplyCart[realSku] = { qty, cost: finalCost.toFixed(3) };
                    }
                    const realSkuKey = String(realSku).toLowerCase();
                    if (!seenImportSkus.has(realSkuKey)) {
                        seenImportSkus.add(realSkuKey);
                        importOrder.push(realSku);
                    }
                };

                parsed.forEach((row) => {
                    const skuKey = row.sku.toLowerCase();
                    const prod = products.find(p => String(p.sku || '').trim().toLowerCase() === skuKey);
                    if (prod) {
                        addProdRowToCart(prod, row);
                        foundCount++;
                    } else {
                        missingRows.push(row);
                    }
                });

                if (importOrder.length > 0) window._lastSupplyImportOrder = importOrder;
                renderSupplyProductsList();
                updateSupplyTotals();

                const missingQueue = _groupMissingRows(missingRows);
                if (missingQueue.length === 0) {
                    showNotice(`Загружено позиций из Excel: ${foundCount}.`, 'Excel загружен', '✅');
                } else {
                    _openMissingSkuQueueModal(missingQueue, foundCount, (prod, row) => {
                        addProdRowToCart(prod, row);
                    }, (summary) => {
                        if (importOrder.length > 0) window._lastSupplyImportOrder = importOrder;
                        renderSupplyProductsList();
                        updateSupplyTotals();
                        showNotice(
                            `Загружено из каталога: ${summary.found}.${summary.added > 0 ? ` Добавлено вручную: ${summary.added}.` : ''}${summary.skipped > 0 ? ` Пропущено: ${summary.skipped}.` : ''}`,
                            'Excel загружен',
                            summary.skipped > 0 ? 'ℹ️' : '✅'
                        );
                    });
                }
            } catch (err) {
                console.error(err);
                showNotice('Не удалось обработать файл Excel.', 'Ошибка файла', '⚠️');
            } finally {
                e.target.value = '';
            }
        }, (err) => {
            console.error(err);
            showNotice('Не удалось прочитать файл Excel. Проверьте формат (.xlsx / .xls / .csv).', 'Ошибка файла', '⚠️');
            e.target.value = '';
        });
    }

    function importDraftSupplyFromExcel(e) {
        const file = e && e.target && e.target.files ? e.target.files[0] : null;
        if (!file || !editingSupplyDraft) return;
        if (!requireXlsx()) { e.target.value = ''; return; }
        _readExcelWorkbookFromFile(file, (rows) => {
            try {
                if (!rows || rows.length === 0) {
                    showNotice('Файл Excel пуст.', 'Нет данных', '⚠️');
                    return;
                }
                const parsed = _parseSupplyExcelRows(rows);
                if (parsed.length === 0) {
                    showNotice('Не найдено строк с количеством > 0. Проверьте колонки: Артикул, Кол-во, Цена.', 'Пустая загрузка', '⚠️');
                    return;
                }

                syncDraftSupplyMeta();
                const isReceived = editingSupplyDraft.status === 'received';
                const missingRows = [];
                let foundCount = 0;

                const pushProdRowToDraft = (prod, { qty, cost }) => {
                    const finalCost = cost > 0 ? cost : (Number(prod.lastCostPrice ?? 0) || 0);
                    editingSupplyDraft.items.push({
                        sku: prod.sku,
                        name: prod.name || prod.sku,
                        unit: prod.unit || 'шт.',
                        reqQty: qty,
                        qty: isReceived ? qty : 0,
                        cost: +Number(finalCost || 0).toFixed(3)
                    });
                };

                parsed.forEach((row) => {
                    const skuKey = row.sku.toLowerCase();
                    const prod = products.find(p => String(p.sku || '').trim().toLowerCase() === skuKey);
                    if (prod) {
                        pushProdRowToDraft(prod, row);
                        foundCount++;
                    } else {
                        missingRows.push(row);
                    }
                });

                renderSupplyDetailEditor();
                const missingQueue = _groupMissingRows(missingRows);
                if (missingQueue.length === 0) {
                    showNotice(`Добавлено строк из Excel: ${foundCount}. Описание и норма упаковки подтянуты из каталога.`, 'Excel загружен', '✅');
                } else {
                    _openMissingSkuQueueModal(missingQueue, foundCount, (prod, row) => {
                        pushProdRowToDraft(prod, row);
                    }, (summary) => {
                        renderSupplyDetailEditor();
                        showNotice(
                            `Добавлено из каталога: ${summary.found}.${summary.added > 0 ? ` Создано и добавлено вручную: ${summary.added}.` : ''}${summary.skipped > 0 ? ` Пропущено: ${summary.skipped}.` : ''}`,
                            'Excel загружен',
                            summary.skipped > 0 ? 'ℹ️' : '✅'
                        );
                    });
                }
            } catch (err) {
                console.error(err);
                showNotice('Не удалось обработать файл Excel.', 'Ошибка файла', '⚠️');
            } finally {
                e.target.value = '';
            }
        }, (err) => {
            console.error(err);
            showNotice('Не удалось прочитать файл Excel. Проверьте формат (.xlsx / .xls / .csv).', 'Ошибка файла', '⚠️');
            e.target.value = '';
        });
    }

    function importDraftOrderFromExcel(e) {
        const file = e && e.target && e.target.files ? e.target.files[0] : null;
        if (!file || !editingOrderDraft) return;
        if (!requireXlsx()) { e.target.value = ''; return; }
        _readExcelWorkbookFromFile(file, (rows) => {
            try {
                if (!rows || rows.length === 0) {
                    showNotice('Файл Excel пуст.', 'Нет данных', '⚠️');
                    return;
                }
                let priceIsEur = false;
                for (let r = 0; r < Math.min(15, rows.length); r++) {
                    const row = rows[r] || [];
                    if (row.some(c => /артикул|sku|код|part\s*(no|num)?|item\s*code/i.test(String(c || '').trim()))) {
                        const priceCell = row.find(c => /цена|cost|price|стоим|прайс/i.test(String(c || '').trim()));
                        if (priceCell && /eur|евро|€/i.test(String(priceCell))) priceIsEur = true;
                        break;
                    }
                }

                const parsed = _parseSupplyExcelRows(rows);
                if (parsed.length === 0) {
                    showNotice('Не найдено строк с количеством > 0. Проверьте колонки: Артикул, Кол-во, Цена.', 'Пустая загрузка', '⚠️');
                    return;
                }

                syncDraftMetaFromInputs();
                const d = editingOrderDraft;
                const rate = Number(d.rate) || 1;
                const discFactor = 1 - (Number(d.discount) || 0) / 100;
                const missingRows = [];
                let foundCount = 0;

                const pushProdRowToOrder = (prod, { qty, cost }) => {
                    let baseEur = Number(prod.price) || 0;
                    let priceByn = calcClientPriceBynNoVat(prod.price, d.discount, rate);
                    if (cost > 0) {
                        if (priceIsEur) {
                            const eurWithVat = +cost.toFixed(3);
                            baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
                            priceByn = +((eurWithVat / 1.2) * rate).toFixed(3);
                        } else {
                            priceByn = +cost.toFixed(3);
                            const eurWithVat = +((priceByn * 1.2) / rate).toFixed(2);
                            baseEur = discFactor > 0 ? +(eurWithVat / discFactor).toFixed(4) : eurWithVat;
                        }
                    }
                    d.items.push({
                        sku: prod.sku,
                        name: prod.name || prod.sku,
                        unit: prod.unit || 'шт.',
                        reqQty: qty,
                        qty: qty,
                        baseEur: baseEur,
                        priceByn: priceByn,
                        weight: Number(prod.weight) || 0
                    });
                };

                parsed.forEach((row) => {
                    const skuKey = row.sku.toLowerCase();
                    const prod = products.find(p => String(p.sku || '').trim().toLowerCase() === skuKey);
                    if (prod) {
                        pushProdRowToOrder(prod, row);
                        foundCount++;
                    } else {
                        missingRows.push(row);
                    }
                });

                renderAdminOrderEditor();
                const missingQueue = _groupMissingRows(missingRows);
                if (missingQueue.length === 0) {
                    showNotice(`Добавлено строк из Excel: ${foundCount} (цены: ${priceIsEur ? 'EUR с НДС' : 'BYN без НДС / из прайса'}). Описание и норма упаковки подтянуты из каталога.`, 'Excel загружен', '✅');
                } else {
                    _openMissingSkuQueueModal(missingQueue, foundCount, (prod, row) => {
                        pushProdRowToOrder(prod, row);
                    }, (summary) => {
                        renderAdminOrderEditor();
                        showNotice(
                            `Добавлено из каталога: ${summary.found}.${summary.added > 0 ? ` Создано и добавлено вручную: ${summary.added}.` : ''}${summary.skipped > 0 ? ` Пропущено: ${summary.skipped}.` : ''}`,
                            'Excel загружен',
                            summary.skipped > 0 ? 'ℹ️' : '✅'
                        );
                    });
                }
            } catch (err) {
                console.error(err);
                showNotice('Не удалось обработать файл Excel.', 'Ошибка файла', '⚠️');
            } finally {
                e.target.value = '';
            }
        }, (err) => {
            console.error(err);
            showNotice('Не удалось прочитать файл Excel. Проверьте формат (.xlsx / .xls / .csv).', 'Ошибка файла', '⚠️');
            e.target.value = '';
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensurePackQtyAndSupplyExcelUI);
    } else {
        ensurePackQtyAndSupplyExcelUI();
    }

/* === Автоматическая разметка таблиц для мобильного карточного вида (без горизонтального скролла) === */
(function initMobileTableLabels() {
    const SKIP_HEADERS = /^(№|уп\.?|норма\s*упаковки|ед\.?|ндс,?\s*%|сумма\s*ндс)$/i;
    const HEADER_COLS = /^(артикул\s*\/\s*наименование|артикул)$/i;
    function labelTable(tbl) {
        if (!tbl || tbl.classList.contains('crm-no-mob-cards')) return;
        const thead = tbl.querySelector('thead');
        const tbody = tbl.querySelector('tbody');
        if (!thead || !tbody) return;
        const ths = Array.from(thead.querySelectorAll('th'));
        if (ths.length < 3) return;
        const labels = ths.map(th => (th.textContent || '').replace(/\s+/g, ' ').trim());
        const skipFlags = labels.map(l => SKIP_HEADERS.test(l));
        const headerFlags = labels.map(l => HEADER_COLS.test(l));
        Array.from(tbody.querySelectorAll('tr')).forEach(tr => {
            const tds = Array.from(tr.children);
            if (tds.length === 1 && tds[0].hasAttribute('colspan')) {
                tds[0].setAttribute('data-mob-empty', '1');
                return;
            }
            tds.forEach((td, i) => {
                if (labels[i] && td.getAttribute('data-label') !== labels[i]) {
                    td.setAttribute('data-label', labels[i]);
                }
                if (skipFlags[i]) {
                    td.setAttribute('data-mob-skip', '1');
                }
                if (headerFlags[i]) {
                    td.setAttribute('data-mob-header', '1');
                }
            });
        });
    }
    let timer = null;
    function labelAll() {
        document.querySelectorAll('.card table, .modal-content table').forEach(labelTable);
    }
    function schedule() {
        if (timer) clearTimeout(timer);
        timer = setTimeout(labelAll, 80);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            labelAll();
            new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
        });
    } else {
        labelAll();
        new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    }
})();

/* === АНАЛИТИКА ПРОДАЖ И НЕЛИКВИДА === */
var _saState = { periodDays: 0, deadDays: 90, tab: 'revenue' };

function _saParseRuDateTs(str, fallbackTs) {
    if (!str) return Number(fallbackTs) || 0;
    const s = String(str).trim();
    const m = s.match(/(\d{1,2})\.(\d{1,2})\.(\d{4})(?:[,\s]+(\d{1,2}):(\d{2}))?/);
    if (m) {
        const d = parseInt(m[1], 10);
        const mo = parseInt(m[2], 10) - 1;
        const y = parseInt(m[3], 10);
        const hh = m[4] ? parseInt(m[4], 10) : 12;
        const mm = m[5] ? parseInt(m[5], 10) : 0;
        const ts = new Date(y, mo, d, hh, mm).getTime();
        if (!isNaN(ts)) return ts;
    }
    const parsed = Date.parse(s);
    if (!isNaN(parsed)) return parsed;
    return Number(fallbackTs) || 0;
}

function computeSalesAnalyticsData(periodDays, deadDays) {
    const now = Date.now();
    const eurRate = Number(settings.eurRate) || 3.5;
    const minTs = periodDays > 0 ? (now - periodDays * 86400000) : 0;

    const skuStats = {};
    const lastSaleTsAll = {};
    let totalRev = 0;
    let totalCost = 0;
    let shippedOrdersCount = 0;

    const shippedOrders = (orders || []).filter(o => o && o.isShipped && o.status !== 'deleted' && o.status !== 'cancelled');
    shippedOrders.forEach(o => {
        const ordTs = _saParseRuDateTs(o.shippedAt || o.date, o.id > 1000000000000 ? o.id : 0);
        const ordRate = Number(o.rate) || eurRate;

        (o.items || []).forEach(it => {
            const sku = String(it.sku || '').trim();
            const key = sku.toLowerCase();
            if (!key) return;
            const qty = Number(it.qty) > 0 ? Number(it.qty) : 0;
            if (qty <= 0) return;
            if (ordTs > 0 && (!lastSaleTsAll[key] || ordTs > lastSaleTsAll[key])) {
                lastSaleTsAll[key] = ordTs;
            }
        });

        if (minTs > 0 && ordTs > 0 && ordTs < minTs) return;
        shippedOrdersCount++;

        (o.items || []).forEach(it => {
            const sku = String(it.sku || '').trim();
            const key = sku.toLowerCase();
            if (!key) return;
            const qty = Number(it.qty) > 0 ? Number(it.qty) : 0;
            if (qty <= 0) return;

            // В сохранённых заказах it.price уже в BYN без НДС (со скидкой)
            const unitPriceByn = Number(it.priceByn) > 0
                ? Number(it.priceByn)
                : (Number(it.price) > 0 ? Number(it.price) : 0);
            const rev = unitPriceByn * qty;
            const unitCostEur = typeof getSkuLatestLandedCostEur === 'function' ? getSkuLatestLandedCostEur(sku) : 0;
            const hasCost = unitCostEur > 0;
            const cost = hasCost ? (unitCostEur * ordRate * qty) : 0;

            if (!skuStats[key]) {
                const prod = (products || []).find(p => String(p.sku || '').trim().toLowerCase() === key);
                skuStats[key] = {
                    sku,
                    name: it.name || (prod ? prod.name : ''),
                    unit: it.unit || (prod ? (prod.unit || 'шт.') : 'шт.'),
                    qty: 0,
                    rev: 0,
                    cost: 0,
                    costKnownQty: 0,
                    ordersCount: 0
                };
            }
            skuStats[key].qty += qty;
            skuStats[key].rev += rev;
            skuStats[key].cost += cost;
            if (hasCost) skuStats[key].costKnownQty += qty;
            skuStats[key].ordersCount++;

            totalRev += rev;
            if (hasCost) totalCost += cost;
        });
    });

    const rowsAll = Object.values(skuStats).map(r => {
        const profit = r.costKnownQty > 0 ? +(r.rev - r.cost).toFixed(2) : null;
        const marginPct = (profit !== null && r.rev > 0) ? ((profit / r.rev) * 100) : null;
        const sharePct = totalRev > 0 ? ((r.rev / totalRev) * 100) : 0;
        return {
            ...r,
            rev: +r.rev.toFixed(2),
            cost: r.costKnownQty > 0 ? +r.cost.toFixed(2) : null,
            profit,
            marginPct,
            sharePct
        };
    });

    const topRevenue = rowsAll.slice().sort((a, b) => b.rev - a.rev).slice(0, 20);
    const topMargin = rowsAll
        .filter(r => r.profit !== null)
        .slice()
        .sort((a, b) => b.profit - a.profit)
        .slice(0, 20);

    // Неликвид: товары с остатком > 0, без отгрузок >= deadDays дней (или ни разу не продавались)
    const deadRows = [];
    let deadFrozenTotal = 0;
    (products || []).forEach(p => {
        const stock = Number(p.stock) || 0;
        if (stock <= 0) return;
        const sku = String(p.sku || '').trim();
        const key = sku.toLowerCase();
        const lastTs = lastSaleTsAll[key] || 0;
        const daysSince = lastTs > 0 ? Math.max(0, Math.floor((now - lastTs) / 86400000)) : null;
        if (daysSince !== null && daysSince < deadDays) return;

        const unitCostEur = typeof getSkuLatestLandedCostEur === 'function' ? getSkuLatestLandedCostEur(sku) : 0;
        let unitValByn = 0;
        let basis = 'cost';
        if (unitCostEur > 0) {
            unitValByn = +(unitCostEur * eurRate).toFixed(2);
        } else if (Number(p.price) > 0) {
            unitValByn = typeof getBasePriceBynNoVat === 'function'
                ? +getBasePriceBynNoVat(p.price)
                : +((Number(p.price) / 1.2) * eurRate).toFixed(2);
            basis = 'base';
        }
        const frozenSum = +(unitValByn * stock).toFixed(2);
        deadFrozenTotal += frozenSum;
        deadRows.push({
            sku,
            name: p.name || '',
            unit: p.unit || 'шт.',
            stock,
            daysSince,
            lastSaleDate: lastTs > 0 ? new Date(lastTs).toLocaleDateString('ru-RU') : 'Не продавался',
            unitValByn,
            basis,
            frozenSum
        });
    });
    deadRows.sort((a, b) => b.frozenSum - a.frozenSum);

    const totalProfit = +(totalRev - totalCost).toFixed(2);
    const totalMarginPct = totalRev > 0 ? ((totalProfit / totalRev) * 100) : 0;

    return {
        shippedOrdersCount,
        totalRev: +totalRev.toFixed(2),
        totalCost: +totalCost.toFixed(2),
        totalProfit,
        totalMarginPct,
        topRevenue,
        topMargin,
        deadRows,
        deadFrozenTotal: +deadFrozenTotal.toFixed(2)
    };
}

function ensureSalesAnalyticsModal() {
    let modal = document.getElementById('salesAnalyticsModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'salesAnalyticsModal';
    modal.className = 'modal';
    modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2000; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
    modal.innerHTML =
        '<div class="modal-content" style="background:#fff; border-radius:16px; box-shadow:0 25px 50px -12px rgba(15,23,42,0.28); display:flex; flex-direction:column; overflow:hidden;">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding-bottom:12px; margin-bottom:12px; border-bottom:1px solid #e2e8f0;">' +
                '<div>' +
                    '<h3 style="margin:0; font-size:19px; color:#0f172a;">📊 Аналитика продаж и неликвида</h3>' +
                    '<div id="saSubtitle" style="font-size:12px; color:#64748b; margin-top:2px;">Расчёт по отгруженным накладным без НДС</div>' +
                '</div>' +
                '<div style="display:flex; gap:8px; align-items:center;">' +
                    '<button type="button" class="btn btn-success crm-btn-xs" onclick="exportSalesAnalyticsExcel()">📊 Excel</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-xs" onclick="closeSalesAnalyticsModal()" style="padding:5px 10px;">✕</button>' +
                '</div>' +
            '</div>' +
            '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">' +
                '<div style="display:flex; gap:6px; flex-wrap:wrap;" id="saTabBtns">' +
                    '<button type="button" class="btn crm-btn-xs" data-sa-tab="revenue" onclick="setSalesAnalyticsTab(\'revenue\')">Топ по выручке</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-xs" data-sa-tab="margin" onclick="setSalesAnalyticsTab(\'margin\')">Топ по марже</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-xs" data-sa-tab="dead" onclick="setSalesAnalyticsTab(\'dead\')">Неликвид / Без движения</button>' +
                '</div>' +
                '<div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; font-size:12px;">' +
                    '<label style="display:inline-flex; align-items:center; gap:6px; color:#475569; margin:0;">Период:' +
                        '<select id="saPeriodSelect" onchange="onSalesAnalyticsFilterChange()" style="width:auto; min-height:30px; padding:3px 8px; font-size:12px;">' +
                            '<option value="0">Всё время</option>' +
                            '<option value="30">30 дней</option>' +
                            '<option value="90">90 дней</option>' +
                            '<option value="180">180 дней</option>' +
                            '<option value="365">365 дней</option>' +
                        '</select>' +
                    '</label>' +
                    '<label style="display:inline-flex; align-items:center; gap:6px; color:#475569; margin:0;">Без движения ≥:' +
                        '<select id="saDeadSelect" onchange="onSalesAnalyticsFilterChange()" style="width:auto; min-height:30px; padding:3px 8px; font-size:12px;">' +
                            '<option value="30">30 дн.</option>' +
                            '<option value="60">60 дн.</option>' +
                            '<option value="90" selected>90 дн.</option>' +
                            '<option value="180">180 дн.</option>' +
                        '</select>' +
                    '</label>' +
                '</div>' +
            '</div>' +
            '<div id="saKpiGrid" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:12px;"></div>' +
            '<div id="saTableWrap" style="flex:1; min-height:220px; overflow:auto; border:1px solid #e2e8f0; border-radius:10px;"></div>' +
        '</div>';
    modal.addEventListener('click', (e) => { if (e.target === modal) closeSalesAnalyticsModal(); });
    document.body.appendChild(modal);
    return modal;
}

function openSalesAnalyticsModal() {
    const modal = ensureSalesAnalyticsModal();
    document.getElementById('saPeriodSelect').value = String(_saState.periodDays);
    document.getElementById('saDeadSelect').value = String(_saState.deadDays);
    modal.style.display = 'flex';
    renderSalesAnalytics();
}

function closeSalesAnalyticsModal() {
    const modal = document.getElementById('salesAnalyticsModal');
    if (modal) modal.style.display = 'none';
}

function setSalesAnalyticsTab(tab) {
    _saState.tab = tab;
    renderSalesAnalytics();
}

function onSalesAnalyticsFilterChange() {
    _saState.periodDays = parseInt(document.getElementById('saPeriodSelect').value, 10) || 0;
    _saState.deadDays = parseInt(document.getElementById('saDeadSelect').value, 10) || 90;
    renderSalesAnalytics();
}

function renderSalesAnalytics() {
    const data = computeSalesAnalyticsData(_saState.periodDays, _saState.deadDays);
    const sub = document.getElementById('saSubtitle');
    if (sub) {
        sub.textContent = `Отгружено накладных: ${data.shippedOrdersCount} • Порог неликвида: ${_saState.deadDays} дн. без продаж`;
    }

    document.querySelectorAll('#saTabBtns button[data-sa-tab]').forEach(btn => {
        const active = btn.getAttribute('data-sa-tab') === _saState.tab;
        btn.className = active ? 'btn crm-btn-xs' : 'btn btn-outline crm-btn-xs';
    });

    const kpi = document.getElementById('saKpiGrid');
    if (kpi) {
        const pColor = data.totalProfit >= 0 ? '#065f46' : '#b91c1c';
        kpi.innerHTML =
            `<div style="background:#f8fafd; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#64748b; font-weight:600;">Выручка без НДС</div>` +
                `<div style="font-size:17px; font-weight:800; color:#0f172a; margin-top:2px;">${data.totalRev.toFixed(2)}${BYN_ICON}</div>` +
            `</div>` +
            `<div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#166534; font-weight:600;">Валовая маржа</div>` +
                `<div style="font-size:17px; font-weight:800; color:${pColor}; margin-top:2px;">${data.totalProfit >= 0 ? '+' : ''}${data.totalProfit.toFixed(2)}${BYN_ICON} <span style="font-size:12px;">(${data.totalMarginPct.toFixed(1)}%)</span></div>` +
            `</div>` +
            `<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#991b1b; font-weight:600;">Заморожено в неликвиде</div>` +
                `<div style="font-size:17px; font-weight:800; color:#991b1b; margin-top:2px;">${data.deadFrozenTotal.toFixed(2)}${BYN_ICON}</div>` +
            `</div>` +
            `<div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#92400e; font-weight:600;">Позиций без движения</div>` +
                `<div style="font-size:17px; font-weight:800; color:#92400e; margin-top:2px;">${data.deadRows.length} <span style="font-size:12px; font-weight:600;">SKU</span></div>` +
            `</div>`;
    }

    const wrap = document.getElementById('saTableWrap');
    if (!wrap) return;

    if (_saState.tab === 'revenue' || _saState.tab === 'margin') {
        const list = _saState.tab === 'revenue' ? data.topRevenue : data.topMargin;
        if (list.length === 0) {
            wrap.innerHTML = '<div style="text-align:center; padding:32px; color:#64748b; font-size:13px;">За выбранный период нет отгруженных продаж' + (_saState.tab === 'margin' ? ' с рассчитанной себестоимостью' : '') + '.</div>';
            return;
        }
        const rowsHtml = list.map((r, i) => {
            const profColor = r.profit === null ? '#94a3b8' : (r.profit >= 0 ? '#065f46' : '#b91c1c');
            return `<tr>` +
                `<td style="text-align:center; color:#64748b;">${i + 1}</td>` +
                `<td style="max-width:300px;"><strong>${escapeHtml(r.sku)}</strong><div style="font-size:11.5px; color:#64748b; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(r.name)}">${escapeHtml(r.name)}</div></td>` +
                `<td class="crm-text-center"><strong>${r.qty}</strong> <span style="font-size:11px; color:#64748b;">${escapeHtml(r.unit)}</span></td>` +
                `<td class="price-cell crm-text-right"><strong>${r.rev.toFixed(2)}${BYN_ICON}</strong><div style="margin-top:3px; height:4px; background:#e2e8f0; border-radius:99px; overflow:hidden;"><div style="height:100%; width:${Math.min(100, r.sharePct).toFixed(1)}%; background:#2563eb;"></div></div></td>` +
                `<td class="price-cell crm-text-right">${r.cost !== null ? r.cost.toFixed(2) + BYN_ICON : '—'}</td>` +
                `<td class="price-cell crm-text-right" style="color:${profColor}; font-weight:700;">${r.profit !== null ? ((r.profit >= 0 ? '+' : '') + r.profit.toFixed(2) + BYN_ICON + ' (' + r.marginPct.toFixed(1) + '%)') : '—'}</td>` +
                `<td class="crm-text-right" style="color:#475569; font-size:12px;">${r.sharePct.toFixed(1)}%</td>` +
            `</tr>`;
        }).join('');
        wrap.innerHTML =
            `<table class="crm-fs-12">` +
                `<thead><tr><th style="width:38px; text-align:center;">№</th><th>Артикул / Наименование</th><th class="crm-text-center">Продано</th><th class="crm-text-right">Выручка без НДС</th><th class="crm-text-right">Себестоимость</th><th class="crm-text-right">Маржа</th><th class="crm-text-right">Доля</th></tr></thead>` +
                `<tbody>${rowsHtml}</tbody>` +
            `</table>`;
    } else {
        const list = data.deadRows;
        if (list.length === 0) {
            wrap.innerHTML = `<div style="text-align:center; padding:32px; color:#065f46; font-size:13px;">Отлично! Позиций с остатком и без движения ≥ ${_saState.deadDays} дн. нет.</div>`;
            return;
        }
        const rowsHtml = list.map((r, i) => {
            const ageBadge = r.daysSince === null
                ? '<span class="badge crm-badge-red">Не продавался</span>'
                : `<span class="badge badge-yellow">${r.daysSince} дн.</span>`;
            const basisHint = r.basis === 'base' ? ' <span style="font-size:10.5px; color:#94a3b8;">(база)</span>' : '';
            return `<tr>` +
                `<td style="text-align:center; color:#64748b;">${i + 1}</td>` +
                `<td style="max-width:300px;"><strong>${escapeHtml(r.sku)}</strong><div style="font-size:11.5px; color:#64748b; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(r.name)}">${escapeHtml(r.name)}</div></td>` +
                `<td class="crm-text-center"><strong>${r.stock}</strong> <span style="font-size:11px; color:#64748b;">${escapeHtml(r.unit)}</span></td>` +
                `<td class="crm-text-center">${ageBadge}<div style="font-size:11px; color:#64748b; margin-top:2px;">${escapeHtml(r.lastSaleDate)}</div></td>` +
                `<td class="price-cell crm-text-right">${r.unitValByn.toFixed(2)}${BYN_ICON}${basisHint}</td>` +
                `<td class="price-cell crm-text-right" style="color:#991b1b; font-weight:700;">${r.frozenSum.toFixed(2)}${BYN_ICON}</td>` +
            `</tr>`;
        }).join('');
        wrap.innerHTML =
            `<table class="crm-fs-12">` +
                `<thead><tr><th style="width:38px; text-align:center;">№</th><th>Артикул / Наименование</th><th class="crm-text-center">Остаток</th><th class="crm-text-center">Без движения</th><th class="crm-text-right">Цена / ед.</th><th class="crm-text-right">Заморожено, BYN</th></tr></thead>` +
                `<tbody>${rowsHtml}</tbody>` +
            `</table>`;
    }
}

function exportSalesAnalyticsExcel() {
    if (!requireXlsx()) return;
    const data = computeSalesAnalyticsData(_saState.periodDays, _saState.deadDays);
    const wb = XLSX.utils.book_new();

    const revRows = [['Артикул', 'Наименование', 'Кол-во', 'Ед.', 'Выручка без НДС, BYN', 'Себестоимость, BYN', 'Маржа, BYN', 'Маржа, %', 'Доля, %']];
    data.topRevenue.forEach(r => revRows.push([r.sku, r.name, r.qty, r.unit, r.rev, r.cost ?? '', r.profit ?? '', r.marginPct !== null ? +r.marginPct.toFixed(1) : '', +r.sharePct.toFixed(1)]));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(revRows), 'Топ по выручке');

    const marRows = [['Артикул', 'Наименование', 'Кол-во', 'Ед.', 'Выручка без НДС, BYN', 'Себестоимость, BYN', 'Маржа, BYN', 'Маржа, %']];
    data.topMargin.forEach(r => marRows.push([r.sku, r.name, r.qty, r.unit, r.rev, r.cost ?? '', r.profit ?? '', r.marginPct !== null ? +r.marginPct.toFixed(1) : '']));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(marRows), 'Топ по марже');

    const deadRows = [['Артикул', 'Наименование', 'Остаток', 'Ед.', 'Последняя продажа', 'Дней без движения', 'Оценка / ед. BYN', 'Основа', 'Заморожено, BYN']];
    data.deadRows.forEach(r => deadRows.push([r.sku, r.name, r.stock, r.unit, r.lastSaleDate, r.daysSince ?? '', r.unitValByn, r.basis === 'cost' ? 'Себестоимость' : 'Базовая цена без НДС', r.frozenSum]));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(deadRows), 'Неликвид');

    const dateTag = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `Аналитика_продаж_и_неликвида_${dateTag}.xlsx`);
}

/* === КОПИРОВАНИЕ ПОСТАВКИ И РЕКОМЕНДУЕМЫЙ ЗАКАЗ ПОСТАВЩИКУ === */
function copySupplyToNewModal(supplyId) {
    const src = (supplies || []).find(s => s && s.id === supplyId);
    if (!src) return;
    let supIdx = (suppliers || []).findIndex(sp =>
        (src.supplierName && String(sp.name || '').trim().toLowerCase() === String(src.supplierName || '').trim().toLowerCase())
    );
    if (supIdx < 0) supIdx = 0;

    openAdminNewSupplyModal(supIdx);
    const items = Array.isArray(src.items) ? src.items : [];
    const orderSkus = [];
    items.forEach(it => {
        const sku = String(it.sku || '').trim();
        if (!sku) return;
        const prod = (products || []).find(p => String(p.sku || '').trim().toLowerCase() === sku.toLowerCase());
        const targetSku = prod ? prod.sku : sku;
        const qty = Number(it.qty) > 0 ? Number(it.qty) : (Number(it.reqQty) || 0);
        if (qty <= 0) return;
        const cost = Number(it.cost) > 0 ? Number(it.cost) : Number(prod?.lastCostPrice ?? 0);
        if (adminSupplyCart[targetSku]) {
            adminSupplyCart[targetSku].qty += qty;
        } else {
            adminSupplyCart[targetSku] = { qty, cost: cost.toFixed(3) };
            orderSkus.push(targetSku);
        }
    });
    window._lastSupplyImportOrder = orderSkus;
    const noteEl = document.getElementById('supplyNoteInput');
    if (noteEl) noteEl.value = `Копия поставки № ${src.docNum || src.id}`;
    const stEl = document.getElementById('supplyStatusSelect');
    if (stEl) stEl.value = 'in_transit';
    if (typeof renderSupplyProductsList === 'function') renderSupplyProductsList();
    showNotice(`Позиции из поставки № ${src.docNum || src.id} (${orderSkus.length} поз.) скопированы в новый заказ в пути.`, 'Копия создана', '📋');
}

var _reorderState = { minStock: 0, roundToPack: true, query: '', checks: {}, qtys: {} };

function _getInTransitMapBySku() {
    const map = {};
    (supplies || []).forEach(s => {
        if (!s || s.status !== 'in_transit') return;
        (s.items || []).forEach(it => {
            const key = String(it.sku || '').trim().toLowerCase();
            if (!key) return;
            const q = Number(it.qty) > 0 ? Number(it.qty) : (Number(it.reqQty) || 0);
            if (q > 0) map[key] = (map[key] || 0) + q;
        });
    });
    return map;
}

function _getReservedMapBySku() {
    const map = {};
    const now = Date.now();
    (orders || []).forEach(o => {
        if (!o || o.status !== 'reserved' || o.isShipped || !(o.expiresAt > now)) return;
        (o.items || []).forEach(it => {
            const key = String(it.sku || '').trim().toLowerCase();
            if (!key) return;
            const q = it.stockQty !== undefined ? Number(it.stockQty) : Number(it.qty);
            if (q > 0) map[key] = (map[key] || 0) + q;
        });
    });
    return map;
}

function computeReorderSuggestions(minStock, roundToPack) {
    const resMap = _getReservedMapBySku();
    const trMap = _getInTransitMapBySku();
    const rows = [];
    (products || []).forEach(p => {
        const sku = String(p.sku || '').trim();
        const key = sku.toLowerCase();
        if (!key) return;
        const stock = Math.max(0, Number(p.stock) || 0);
        const reserved = resMap[key] || 0;
        const inTransit = trMap[key] || 0;
        const available = stock - reserved;
        const needRaw = Math.max(0, reserved + minStock - stock - inTransit);
        if (needRaw <= 0) return;
        const packQty = Number(p.packQty) || 0;
        const suggestedQty = (roundToPack && packQty > 1)
            ? Math.ceil(needRaw / packQty) * packQty
            : needRaw;
        const cost = Number(p.lastCostPrice) > 0 ? Number(p.lastCostPrice) : 0;
        rows.push({
            sku,
            name: p.name || '',
            unit: p.unit || 'шт.',
            packQty,
            stock,
            reserved,
            inTransit,
            available,
            needRaw,
            suggestedQty,
            cost
        });
    });
    rows.sort((a, b) => (b.needRaw - a.needRaw) || a.sku.localeCompare(b.sku, 'ru', { numeric: true, sensitivity: 'base' }));
    return rows;
}

function ensureReorderSuggestModal() {
    let modal = document.getElementById('reorderSuggestModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'reorderSuggestModal';
    modal.className = 'modal';
    modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2000; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
    modal.innerHTML =
        '<div class="modal-content" style="background:#fff; border-radius:16px; box-shadow:0 25px 50px -12px rgba(15,23,42,0.28); display:flex; flex-direction:column; overflow:hidden;">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding-bottom:12px; margin-bottom:12px; border-bottom:1px solid #e2e8f0;">' +
                '<div>' +
                    '<h3 style="margin:0; font-size:19px; color:#0f172a;">🛒 Рекомендуемый заказ поставщику</h3>' +
                    '<div id="roSubtitle" style="font-size:12px; color:#64748b; margin-top:2px;">Расчёт дефицита: резервы + мин. запас − склад − в пути</div>' +
                '</div>' +
                '<div style="display:flex; gap:8px; align-items:center;">' +
                    '<button type="button" class="btn btn-outline crm-btn-xs" onclick="exportReorderSuggestExcel()">📊 Excel</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-xs" onclick="closeReorderSuggestModal()" style="padding:5px 10px;">✕</button>' +
                '</div>' +
            '</div>' +
            '<div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px; font-size:12.5px;">' +
                '<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">' +
                    '<label style="display:inline-flex; align-items:center; gap:6px; color:#334155; margin:0;">Мин. запас:' +
                        '<select id="roMinStockSelect" onchange="onReorderFilterChange()" style="width:auto; min-height:30px; padding:3px 8px; font-size:12px;">' +
                            '<option value="0">0 (только под резервы)</option>' +
                            '<option value="5">5</option>' +
                            '<option value="10">10</option>' +
                            '<option value="20">20</option>' +
                            '<option value="50">50</option>' +
                        '</select>' +
                    '</label>' +
                    '<label style="display:inline-flex; align-items:center; gap:6px; color:#334155; margin:0; cursor:pointer;">' +
                        '<input type="checkbox" id="roRoundPackChk" checked onchange="onReorderFilterChange()" style="width:16px; height:16px;">' +
                        'Кратно норме упаковки' +
                    '</label>' +
                '</div>' +
                '<input type="text" id="roSearchInput" placeholder="Поиск по артикулу или названию..." oninput="onReorderFilterChange()" style="min-width:220px; max-width:280px; min-height:32px; padding:4px 10px; font-size:12.5px;">' +
            '</div>' +
            '<div id="roTableWrap" style="flex:1; min-height:220px; overflow:auto; border:1px solid #e2e8f0; border-radius:10px;"></div>' +
            '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-top:12px; margin-top:12px; border-top:1px solid #e2e8f0;">' +
                '<div id="roFooterSummary" style="font-size:12.5px; color:#475569;">Выбрано позиций: 0</div>' +
                '<div style="display:flex; gap:8px;">' +
                    '<button type="button" class="btn btn-outline" onclick="closeReorderSuggestModal()">Закрыть</button>' +
                    '<button type="button" class="btn btn-success" onclick="applyReorderToNewSupply()">Создать заказ в пути</button>' +
                '</div>' +
            '</div>' +
        '</div>';
    modal.addEventListener('click', (e) => { if (e.target === modal) closeReorderSuggestModal(); });
    document.body.appendChild(modal);
    return modal;
}

function openReorderSuggestModal() {
    const modal = ensureReorderSuggestModal();
    document.getElementById('roMinStockSelect').value = String(_reorderState.minStock);
    document.getElementById('roRoundPackChk').checked = !!_reorderState.roundToPack;
    document.getElementById('roSearchInput').value = _reorderState.query || '';
    _reorderState.checks = {};
    _reorderState.qtys = {};
    modal.style.display = 'flex';
    renderReorderSuggestTable();
}

function closeReorderSuggestModal() {
    const modal = document.getElementById('reorderSuggestModal');
    if (modal) modal.style.display = 'none';
}

function onReorderFilterChange() {
    _reorderState.minStock = parseInt(document.getElementById('roMinStockSelect').value, 10) || 0;
    _reorderState.roundToPack = !!document.getElementById('roRoundPackChk').checked;
    _reorderState.query = (document.getElementById('roSearchInput').value || '').trim().toLowerCase();
    renderReorderSuggestTable();
}

function renderReorderSuggestTable() {
    const wrap = document.getElementById('roTableWrap');
    if (!wrap) return;
    const allRows = computeReorderSuggestions(_reorderState.minStock, _reorderState.roundToPack);
    const q = _reorderState.query;
    const rows = q
        ? allRows.filter(r => r.sku.toLowerCase().includes(q) || r.name.toLowerCase().includes(q))
        : allRows;

    rows.forEach(r => {
        if (_reorderState.checks[r.sku] === undefined) _reorderState.checks[r.sku] = true;
        if (_reorderState.qtys[r.sku] === undefined) _reorderState.qtys[r.sku] = r.suggestedQty;
    });

    const sub = document.getElementById('roSubtitle');
    if (sub) sub.textContent = `Найдено дефицитных позиций: ${rows.length} (всего по каталогу: ${allRows.length})`;

    if (rows.length === 0) {
        wrap.innerHTML = '<div style="text-align:center; padding:32px; color:#065f46; font-size:13px;">Дефицита нет — текущих остатков и товаров в пути хватает.</div>';
        updateReorderFooter(rows);
        return;
    }

    const bodyHtml = rows.map(r => {
        const checked = !!_reorderState.checks[r.sku];
        const qtyVal = _reorderState.qtys[r.sku] ?? r.suggestedQty;
        const safeSku = escapeHtml(r.sku).replace(/'/g, "\\'");
        return `<tr>` +
            `<td style="text-align:center; width:36px;"><input type="checkbox" ${checked ? 'checked' : ''} onchange="_reorderState.checks['${safeSku}']=this.checked; renderReorderSuggestTable();" style="width:16px; height:16px;"></td>` +
            `<td style="max-width:290px;"><strong>${escapeHtml(r.sku)}</strong><div style="font-size:11.5px; color:#64748b; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(r.name)}">${escapeHtml(r.name)}</div></td>` +
            `<td class="crm-text-center">${r.packQty > 0 ? r.packQty : '—'}</td>` +
            `<td class="crm-text-center">${r.stock}</td>` +
            `<td class="crm-text-center" style="color:${r.reserved > 0 ? '#b45309' : '#94a3b8'}; font-weight:${r.reserved > 0 ? '700' : '400'};">${r.reserved}</td>` +
            `<td class="crm-text-center" style="color:${r.inTransit > 0 ? '#1d4ed8' : '#94a3b8'};">${r.inTransit}</td>` +
            `<td class="crm-text-center" style="color:#b91c1c; font-weight:700;">${r.needRaw}</td>` +
            `<td class="crm-text-center"><input type="number" min="1" step="1" value="${qtyVal}" oninput="_reorderState.qtys['${safeSku}']=Math.max(1,parseInt(this.value,10)||1);" style="width:82px; min-height:30px; padding:3px 6px; text-align:center; font-weight:700; color:#0f172a;"></td>` +
        `</tr>`;
    }).join('');

    wrap.innerHTML =
        `<table class="crm-fs-12">` +
            `<thead><tr><th style="width:36px;"></th><th>Артикул / Наименование</th><th class="crm-text-center">Уп.</th><th class="crm-text-center">Склад</th><th class="crm-text-center">Резерв</th><th class="crm-text-center">В пути</th><th class="crm-text-center">Дефицит</th><th class="crm-text-center">Заказать</th></tr></thead>` +
            `<tbody>${bodyHtml}</tbody>` +
        `</table>`;
    updateReorderFooter(rows);
}

function updateReorderFooter(rows) {
    const el = document.getElementById('roFooterSummary');
    if (!el) return;
    let cnt = 0, units = 0;
    (rows || []).forEach(r => {
        if (_reorderState.checks[r.sku]) {
            cnt++;
            units += Number(_reorderState.qtys[r.sku] ?? r.suggestedQty) || 0;
        }
    });
    el.innerHTML = `Выбрано позиций: <strong>${cnt}</strong> • Всего единиц к заказу: <strong>${units}</strong>`;
}

function applyReorderToNewSupply() {
    const allRows = computeReorderSuggestions(_reorderState.minStock, _reorderState.roundToPack);
    const chosen = allRows.filter(r => _reorderState.checks[r.sku]);
    if (chosen.length === 0) {
        showNotice('Отметьте хотя бы одну позицию для создания заказа поставщику.', 'Нечего добавлять', '⚠️');
        return;
    }
    closeReorderSuggestModal();
    openAdminNewSupplyModal();
    const orderSkus = [];
    chosen.forEach(r => {
        const q = Math.max(1, parseInt(_reorderState.qtys[r.sku] ?? r.suggestedQty, 10) || r.suggestedQty);
        adminSupplyCart[r.sku] = { qty: q, cost: (r.cost > 0 ? r.cost : 0).toFixed(3) };
        orderSkus.push(r.sku);
    });
    window._lastSupplyImportOrder = orderSkus;
    const noteEl = document.getElementById('supplyNoteInput');
    if (noteEl) noteEl.value = `Автозаказ дефицита (мин. запас: ${_reorderState.minStock})`;
    if (typeof renderSupplyProductsList === 'function') renderSupplyProductsList();
}

function exportReorderSuggestExcel() {
    if (!requireXlsx()) return;
    const allRows = computeReorderSuggestions(_reorderState.minStock, _reorderState.roundToPack);
    const data = [['Артикул', 'Наименование', 'Ед.', 'Норма уп.', 'Склад', 'Резерв', 'В пути', 'Дефицит', 'Рекомендуемый заказ']];
    allRows.forEach(r => data.push([r.sku, r.name, r.unit, r.packQty || '', r.stock, r.reserved, r.inTransit, r.needRaw, _reorderState.qtys[r.sku] ?? r.suggestedQty]));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(data), 'Рекомендуемый заказ');
    XLSX.writeFile(wb, `Рекомендуемый_заказ_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

/* === ПЛАН-ГРАФИК ОПЛАТ И ПРОСРОЧЕК (ДЕБИТОРКА / КРЕДИТОРКА) === */
var _psState = { tab: 'receivable' };

function computePaymentScheduleData() {
    const now = Date.now();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayTs = todayStart.getTime();

    const receivable = [];
    let recTotal = 0, recOverdueTotal = 0, recOverdueCnt = 0;

    (orders || []).filter(o => o && o.isShipped && o.status !== 'deleted' && o.status !== 'cancelled').forEach(o => {
        const { left, isFull } = getOrderPaidInfo(o);
        if (isFull || left <= 0.009) return;
        const client = typeof findClientForOrder === 'function' ? findClientForOrder(o) : null;
        const delayDays = client ? (Number(client.delayDays) || 0) : 0;
        const baseTs = _saParseRuDateTs(o.shippedAt || o.date, o.id > 1000000000000 ? o.id : now);
        let dueDateObj = new Date(baseTs + delayDays * 86400000);
        let isManualDue = false;
        if (o.manualDueDate && /^\d{4}-\d{2}-\d{2}$/.test(String(o.manualDueDate))) {
            const [yy, mm, dd] = String(o.manualDueDate).split('-').map(Number);
            dueDateObj = new Date(yy, mm - 1, dd);
            isManualDue = true;
        }
        dueDateObj.setHours(0, 0, 0, 0);
        const dueIso = `${dueDateObj.getFullYear()}-${String(dueDateObj.getMonth() + 1).padStart(2, '0')}-${String(dueDateObj.getDate()).padStart(2, '0')}`;
        const diffDays = Math.round((dueDateObj.getTime() - todayTs) / 86400000);
        const isOverdue = diffDays < 0;
        recTotal += left;
        if (isOverdue) { recOverdueTotal += left; recOverdueCnt++; }
        receivable.push({
            id: o.id,
            docNum: o.invoiceNum || o.id,
            partner: o.clientName || 'Клиент',
            docDate: o.shippedAt || o.date || '',
            delayDays,
            dueDate: dueDateObj.toLocaleDateString('ru-RU'),
            dueIso,
            isManualDue,
            diffDays,
            isOverdue,
            left: +left.toFixed(2),
            curr: 'BYN'
        });
    });
    receivable.sort((a, b) => a.diffDays - b.diffDays);

    const payable = [];
    let payOverdueCnt = 0;
    const payTotalsByCurr = {};

    (supplies || []).filter(s => s && s.status === 'received').forEach(s => {
        const { left, isFull } = getSupplierPaidInfo(s);
        if (isFull || left <= 0.009) return;
        const supObj = (suppliers || []).find(sp => String(sp.name || '').trim().toLowerCase() === String(s.supplierName || '').trim().toLowerCase());
        const delayDays = supObj ? (Number(supObj.delayDays) || 0) : 0;
        const baseTs = _saParseRuDateTs(s.receivedAt || s.date, s.id > 1000000000000 ? s.id : now);
        let dueDateObj = new Date(baseTs + delayDays * 86400000);
        let isManualDue = false;
        if (s.manualDueDate && /^\d{4}-\d{2}-\d{2}$/.test(String(s.manualDueDate))) {
            const [yy, mm, dd] = String(s.manualDueDate).split('-').map(Number);
            dueDateObj = new Date(yy, mm - 1, dd);
            isManualDue = true;
        }
        dueDateObj.setHours(0, 0, 0, 0);
        const dueIso = `${dueDateObj.getFullYear()}-${String(dueDateObj.getMonth() + 1).padStart(2, '0')}-${String(dueDateObj.getDate()).padStart(2, '0')}`;
        const diffDays = Math.round((dueDateObj.getTime() - todayTs) / 86400000);
        const isOverdue = diffDays < 0;
        const curr = s.currency || 'EUR';
        payTotalsByCurr[curr] = (payTotalsByCurr[curr] || 0) + left;
        if (isOverdue) payOverdueCnt++;
        payable.push({
            id: s.id,
            docNum: s.docNum || s.id,
            partner: s.supplierName || 'Поставщик',
            docDate: s.receivedAt || s.date || '',
            delayDays,
            dueDate: dueDateObj.toLocaleDateString('ru-RU'),
            dueIso,
            isManualDue,
            diffDays,
            isOverdue,
            left: +left.toFixed(2),
            curr
        });
    });
    payable.sort((a, b) => a.diffDays - b.diffDays);

    return {
        receivable,
        recTotal: +recTotal.toFixed(2),
        recOverdueTotal: +recOverdueTotal.toFixed(2),
        recOverdueCnt,
        payable,
        payTotalsByCurr,
        payOverdueCnt
    };
}

function ensurePaymentScheduleModal() {
    let modal = document.getElementById('paymentScheduleModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'paymentScheduleModal';
    modal.className = 'modal';
    modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2000; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
    modal.innerHTML =
        '<div class="modal-content" style="background:#fff; border-radius:16px; box-shadow:0 25px 50px -12px rgba(15,23,42,0.28); display:flex; flex-direction:column; overflow:hidden;">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding-bottom:12px; margin-bottom:12px; border-bottom:1px solid #e2e8f0;">' +
                '<div>' +
                    '<h3 style="margin:0; font-size:19px; color:#0f172a;">📅 План-график оплат и просрочек</h3>' +
                    '<div style="font-size:12px; color:#64748b; margin-top:2px;">Контроль сроков по отгруженным счетам и оприходованным поставкам</div>' +
                '</div>' +
                '<div style="display:flex; gap:8px; align-items:center;">' +
                    '<button type="button" class="btn btn-outline crm-btn-xs" onclick="exportPaymentScheduleExcel()">📊 Excel</button>' +
                    '<button type="button" class="btn btn-outline crm-btn-xs" onclick="closePaymentScheduleModal()" style="padding:5px 10px;">✕</button>' +
                '</div>' +
            '</div>' +
            '<div id="psKpiGrid" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:12px;"></div>' +
            '<div style="display:flex; gap:6px; margin-bottom:12px;" id="psTabBtns">' +
                '<button type="button" class="btn crm-btn-xs" data-ps-tab="receivable" onclick="setPaymentScheduleTab(\'receivable\')">Нам должны (Клиенты)</button>' +
                '<button type="button" class="btn btn-outline crm-btn-xs" data-ps-tab="payable" onclick="setPaymentScheduleTab(\'payable\')">Мы должны (Поставщики)</button>' +
            '</div>' +
            '<div id="psTableWrap" style="flex:1; min-height:220px; overflow:auto; border:1px solid #e2e8f0; border-radius:10px;"></div>' +
        '</div>';
    modal.addEventListener('click', (e) => { if (e.target === modal) closePaymentScheduleModal(); });
    document.body.appendChild(modal);
    return modal;
}

function openPaymentScheduleModal() {
    const modal = ensurePaymentScheduleModal();
    modal.style.display = 'flex';
    renderPaymentSchedule();
}

function closePaymentScheduleModal() {
    const modal = document.getElementById('paymentScheduleModal');
    if (modal) modal.style.display = 'none';
}

function setPaymentScheduleTab(tab) {
    _psState.tab = tab;
    renderPaymentSchedule();
}

function setPaymentScheduleManualDue(kind, docId, isoDate) {
    const clean = (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(String(isoDate).trim())) ? String(isoDate).trim() : '';
    if (kind === 'receivable') {
        const o = (orders || []).find(x => x && x.id === docId);
        if (!o) return;
        if (clean) o.manualDueDate = clean;
        else delete o.manualDueDate;
        safeStorageSet('b2b_orders', orders);
    } else {
        const s = (supplies || []).find(x => x && x.id === docId);
        if (!s) return;
        if (clean) s.manualDueDate = clean;
        else delete s.manualDueDate;
        safeStorageSet('b2b_supplies', supplies);
    }
    renderPaymentSchedule();
}

function renderPaymentSchedule() {
    const d = computePaymentScheduleData();
    document.querySelectorAll('#psTabBtns button[data-ps-tab]').forEach(btn => {
        const active = btn.getAttribute('data-ps-tab') === _psState.tab;
        btn.className = active ? 'btn crm-btn-xs' : 'btn btn-outline crm-btn-xs';
    });

    const payTotalsTxt = Object.entries(d.payTotalsByCurr).map(([c, v]) => `${v.toFixed(2)} ${c}`).join(' / ') || '0.00 EUR';
    const kpi = document.getElementById('psKpiGrid');
    if (kpi) {
        kpi.innerHTML =
            `<div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#2C2C2C; font-weight:600;">Нам должны (дебиторка)</div>` +
                `<div style="font-size:17px; font-weight:800; color:#1e3a8a; margin-top:2px;">${d.recTotal.toFixed(2)}${BYN_ICON}</div>` +
            `</div>` +
            `<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#991b1b; font-weight:600;">Просрочено нам (${d.recOverdueCnt})</div>` +
                `<div style="font-size:17px; font-weight:800; color:#991b1b; margin-top:2px;">${d.recOverdueTotal.toFixed(2)}${BYN_ICON}</div>` +
            `</div>` +
            `<div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#92400e; font-weight:600;">Мы должны (кредиторка)</div>` +
                `<div style="font-size:16px; font-weight:800; color:#92400e; margin-top:2px;">${escapeHtml(payTotalsTxt)}</div>` +
            `</div>` +
            `<div style="background:#f8fafd; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px;">` +
                `<div style="font-size:11px; color:#475569; font-weight:600;">Просрочено нами</div>` +
                `<div style="font-size:17px; font-weight:800; color:${d.payOverdueCnt > 0 ? '#991b1b' : '#065f46'}; margin-top:2px;">${d.payOverdueCnt} <span style="font-size:12px; font-weight:600;">док.</span></div>` +
            `</div>`;
    }

    const wrap = document.getElementById('psTableWrap');
    if (!wrap) return;
    const isRec = _psState.tab === 'receivable';
    const list = isRec ? d.receivable : d.payable;
    if (list.length === 0) {
        wrap.innerHTML = `<div style="text-align:center; padding:32px; color:#065f46; font-size:13px;">${isRec ? 'Все отгруженные счета оплачены!' : 'Все приходные поставки оплачены!'}</div>`;
        return;
    }

    const rowsHtml = list.map(r => {
        let statusBadge = '';
        if (r.diffDays < 0) statusBadge = `<span class="badge crm-badge-red">Просрочка ${Math.abs(r.diffDays)} дн.</span>`;
        else if (r.diffDays === 0) statusBadge = '<span class="badge badge-yellow">Оплата сегодня</span>';
        else statusBadge = `<span class="badge badge-green">Через ${r.diffDays} дн.</span>`;

        const payAction = isRec
            ? `<button type="button" class="btn btn-success crm-btn-xs" onclick="closePaymentScheduleModal(); confirmOrderPaid(${r.id});">Оплата</button>`
            : `<button type="button" class="btn btn-success crm-btn-xs" onclick="closePaymentScheduleModal(); confirmSupplyPaid(${r.id});">Оплата</button>`;
        const docLink = isRec
            ? `<a class="crm-doc-link" href="javascript:void(0)" onclick="closePaymentScheduleModal(); viewOrderDetails(${r.id});">№ ${escapeHtml(r.docNum)}</a>`
            : `<a class="crm-doc-link" href="javascript:void(0)" onclick="closePaymentScheduleModal(); viewSupplyDetails(${r.id});">№ ${escapeHtml(r.docNum)}</a>`;

        return `<tr>` +
            `<td>${docLink}</td>` +
            `<td><strong>${escapeHtml(r.partner)}</strong></td>` +
            `<td class="crm-nowrap-sm">${escapeHtml(r.docDate)}</td>` +
            `<td class="crm-text-center">${r.delayDays} дн.</td>` +
            `<td class="crm-text-center"><div style="display:inline-flex; align-items:center; gap:4px; justify-content:center;"><input type="date" value="${escapeHtml(r.dueIso)}" onchange="setPaymentScheduleManualDue('${isRec ? 'receivable' : 'payable'}', ${r.id}, this.value)" title="Указать дату оплаты вручную" style="width:130px; min-height:28px; padding:2px 6px; font-size:12px; border:1px solid ${r.isManualDue ? '#2563eb' : '#cbd5e1'}; background:${r.isManualDue ? '#eff6ff' : '#fff'}; border-radius:6px;">${r.isManualDue ? `<button type="button" class="btn btn-outline crm-btn-xs" onclick="setPaymentScheduleManualDue('${isRec ? 'receivable' : 'payable'}', ${r.id}, '')" title="Сбросить на расчёт по отсрочке" style="padding:2px 6px; min-height:26px; font-size:11px;">↺</button>` : ''}</div></td>` +
            `<td class="crm-text-center">${statusBadge}</td>` +
            `<td class="price-cell crm-text-right" style="color:${r.isOverdue ? '#991b1b' : '#0f172a'}; font-weight:700;">${r.left.toFixed(2)} ${r.curr}</td>` +
            `<td class="crm-text-right">${payAction}</td>` +
        `</tr>`;
    }).join('');

    wrap.innerHTML =
        `<table class="crm-fs-12">` +
            `<thead><tr><th>№ Док.</th><th>${isRec ? 'Покупатель' : 'Поставщик'}</th><th>${isRec ? 'Дата отгрузки' : 'Дата прихода'}</th><th class="crm-text-center">Отсрочка</th><th class="crm-text-center">Срок оплаты</th><th class="crm-text-center">Статус</th><th class="crm-text-right">Остаток</th><th class="crm-text-right">Действие</th></tr></thead>` +
            `<tbody>${rowsHtml}</tbody>` +
        `</table>`;
}

function exportPaymentScheduleExcel() {
    if (!requireXlsx()) return;
    const d = computePaymentScheduleData();
    const wb = XLSX.utils.book_new();
    const rRows = [['№ Счёта', 'Покупатель', 'Дата отгрузки', 'Отсрочка, дн.', 'Срок оплаты', 'Дней до/после срока', 'Остаток, BYN']];
    d.receivable.forEach(r => rRows.push([r.docNum, r.partner, r.docDate, r.delayDays, r.dueDate, r.diffDays, r.left]));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rRows), 'Нам должны');

    const pRows = [['№ Поставки', 'Поставщик', 'Дата прихода', 'Отсрочка, дн.', 'Срок оплаты', 'Дней до/после срока', 'Остаток', 'Валюта']];
    d.payable.forEach(r => pRows.push([r.docNum, r.partner, r.docDate, r.delayDays, r.dueDate, r.diffDays, r.left, r.curr]));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(pRows), 'Мы должны');
    XLSX.writeFile(wb, `План_оплат_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

/* === РЕЗЕРВНОЕ КОПИРОВАНИЕ И ВОССТАНОВЛЕНИЕ БАЗЫ (JSON) === */
function hideLegacyBackupButtons() {
    document.querySelectorAll('button[onclick*="exportAllDataBackup"], button[onclick*="importBackupInput"]').forEach(btn => {
        const wrap = btn.closest('div[style*="flex"]');
        btn.style.display = 'none';
        if (wrap) {
            const visibleBtns = Array.from(wrap.querySelectorAll('button')).filter(b => b.style.display !== 'none');
            if (visibleBtns.length === 0) wrap.style.display = 'none';
        }
    });
    const oldInp = document.getElementById('importBackupInput');
    if (oldInp) oldInp.remove();
    const oldHint = document.getElementById('lastBackupHint');
    if (oldHint) oldHint.style.display = 'none';
}

function dismissWeeklyBackupBanner() {
    try { sessionStorage.setItem('b2b_backup_banner_dismissed', '1'); } catch (e) {}
    const b = document.getElementById('crmWeeklyBackupBanner');
    if (b) b.remove();
}

function ensureWeeklyBackupBanner() {
    const existing = document.getElementById('crmWeeklyBackupBanner');
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('b2b_backup_banner_dismissed') === '1'; } catch (e) {}
    const isAdmin = (typeof currentRole !== 'undefined' ? currentRole === 'admin' : true);
    if (!isAdmin || dismissed) {
        if (existing) existing.remove();
        return;
    }
    const raw = localStorage.getItem('b2b_last_backup_at');
    let msg = '';
    if (!raw) {
        msg = 'Резервная копия базы ещё не создавалась.';
    } else {
        const ts = Number(raw) || Date.parse(raw) || 0;
        const days = ts > 0 ? Math.floor((Date.now() - ts) / 86400000) : 0;
        if (days < 7) {
            if (existing) existing.remove();
            return;
        }
        msg = `Последняя резервная копия была <strong>${days} дн. назад</strong>.`;
    }
    const host = document.getElementById('adminSection') || document.querySelector('.container') || document.body;
    if (!host) return;
    let banner = existing;
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'crmWeeklyBackupBanner';
        banner.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin:0 0 12px; padding:10px 14px; background:#fffbeb; border:1px solid #f59e0b; border-radius:10px; font-size:13px; color:#78350f;';
        host.insertBefore(banner, host.firstChild);
    }
    banner.innerHTML =
        `<span>⚠️ ${msg} Скачайте свежий JSON-бэкап, чтобы не потерять данные.</span>` +
        `<div style="display:flex; align-items:center; gap:8px;">` +
            `<button type="button" class="btn btn-success crm-btn-xs" onclick="exportFullJsonBackup()">💾 Скачать копию (JSON)</button>` +
            `<button type="button" class="btn btn-outline crm-btn-xs" onclick="dismissWeeklyBackupBanner()" title="Скрыть до перезагрузки страницы">✕</button>` +
        `</div>`;
}

function updateCrmLastBackupHint() {
    hideLegacyBackupButtons();
    ensureWeeklyBackupBanner();
    const el = document.getElementById('crmLastBackupHint');
    if (!el) return;
    const raw = localStorage.getItem('b2b_last_backup_at');
    if (!raw) {
        el.innerHTML = '<span style="color:#b45309; font-weight:600;">⚠ Копия ещё не создавалась</span> — рекомендуем скачать резервный JSON-файл.';
        return;
    }
    const ts = Number(raw) || Date.parse(raw) || 0;
    const days = ts > 0 ? Math.floor((Date.now() - ts) / 86400000) : 0;
    const dateStr = ts > 0 ? new Date(ts).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : raw;
    if (days >= 7) {
        el.innerHTML = `<span style="color:#b45309; font-weight:600;">⚠ Последний бэкап был ${days} дн. назад (${escapeHtml(dateStr)})</span> — пора обновить копию.`;
    } else {
        el.innerHTML = `Последняя копия: <strong style="color:#065f46;">${escapeHtml(dateStr)}</strong>.`;
    }
}

function exportFullJsonBackup() {
    const data = {};
    let keysCount = 0;
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('b2b_')) {
            data[k] = localStorage.getItem(k);
            keysCount++;
        }
    }
    const payload = {
        app: 'B2B_Portal_CRM',
        exportedAt: new Date().toISOString(),
        keysCount,
        data
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `B2B_CRM_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    localStorage.setItem('b2b_last_backup_at', String(Date.now()));
    updateCrmLastBackupHint();
    showNotice(`Резервная копия сохранена (${keysCount} разделов базы).`, 'Бэкап готов', '💾');
}

function triggerJsonBackupRestore() {
    const inp = document.getElementById('crmJsonBackupFileInput');
    if (inp) {
        inp.value = '';
        inp.click();
    }
}

async function handleJsonBackupFileSelect(e) {
    const file = e && e.target && e.target.files ? e.target.files[0] : null;
    if (!file) return;
    try {
        const txt = await file.text();
        const parsed = JSON.parse(txt);
        const dataObj = (parsed && parsed.data && typeof parsed.data === 'object') ? parsed.data : null;
        if (!dataObj) {
            showNotice('Файл не похож на резервную копию B2B CRM.', 'Ошибка файла', '⚠️');
            return;
        }
        const b2bKeys = Object.keys(dataObj).filter(k => k.startsWith('b2b_'));
        if (b2bKeys.length === 0) {
            showNotice('В файле нет данных базы (b2b_*).', 'Пустой бэкап', '⚠️');
            return;
        }
        const dateInfo = parsed.exportedAt ? new Date(parsed.exportedAt).toLocaleString('ru-RU') : 'не указана';
        const ok = await showConfirm(
            `Восстановить базу из файла «${file.name}» (дата копии: ${dateInfo}, разделов: ${b2bKeys.length})? Текущие данные в браузере будут перезаписаны.`,
            'Восстановление базы',
            '📥',
            'Восстановить'
        );
        if (!ok) return;
        b2bKeys.forEach(k => localStorage.setItem(k, String(dataObj[k])));
        showNotice('База успешно восстановлена! Страница будет перезагружена.', 'Готово', '✅');
        setTimeout(() => location.reload(), 900);
    } catch (err) {
        showNotice('Не удалось прочитать JSON-файл: ' + (err && err.message ? err.message : err), 'Ошибка чтения', '❌');
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(updateCrmLastBackupHint, 300));
} else {
    setTimeout(updateCrmLastBackupHint, 300);
}

/* === МОДУЛЬ «ФИНАНСЫ»: 3 СЧЁТА (BYN/EUR/RUB), ОПЕРАЦИОННЫЕ РАСХОДЫ И P&L === */
var _finTab = 'accounts';
var _finFilters = { periodDays: 0, accountId: 'all', category: 'all' };
var _FIN_COST_CATEGORY = 'В себестоимость (поставка)';
var _finExpenseCategories = [
    'В себестоимость (поставка)',
    'Прочее'
];
function getCostPriceExpenseCategories() {
    try {
        const arr = JSON.parse(localStorage.getItem('b2b_cost_price_categories') || '[]');
        return Array.isArray(arr) ? arr.map(x => String(x || '').trim().toLowerCase()).filter(Boolean) : [];
    } catch (e) { return []; }
}
function toggleExpenseCategoryCostPrice(name, checked) {
    const key = String(name || '').trim().toLowerCase();
    if (!key) return;
    const set = new Set(getCostPriceExpenseCategories());
    if (checked) set.add(key);
    else set.delete(key);
    safeStorageSet('b2b_cost_price_categories', Array.from(set));
    openManageExpenseCategoriesModal();
    if (_finTab === 'expenses' || _finTab === 'pnl' || _finTab === 'accounts') renderAdminFinancePage();
}
function _finIsInCostPrice(e) {
    if (!e) return false;
    if (Boolean(e.inCostPrice) || e.category === _FIN_COST_CATEGORY) return true;
    const c = String(e.category || '').trim().toLowerCase();
    return Boolean(c && getCostPriceExpenseCategories().includes(c));
}
function getCustomExpenseCategories() {
    try {
        const arr = JSON.parse(localStorage.getItem('b2b_expense_categories') || '[]');
        return Array.isArray(arr) ? arr.map(x => String(x || '').trim()).filter(Boolean) : [];
    } catch (e) { return []; }
}
function getHiddenExpenseCategories() {
    try {
        const arr = JSON.parse(localStorage.getItem('b2b_hidden_expense_categories') || '[]');
        return Array.isArray(arr) ? arr.map(x => String(x || '').trim()).filter(Boolean) : [];
    } catch (e) { return []; }
}
function getFinanceExpenseCategories() {
    const hiddenLower = new Set(getHiddenExpenseCategories().map(c => c.toLowerCase()));
    const base = _finExpenseCategories.filter(c => c === 'Прочее' || !hiddenLower.has(c.toLowerCase()));
    const seen = new Set(base.map(c => c.toLowerCase()));
    getCustomExpenseCategories().forEach(c => {
        if (!seen.has(c.toLowerCase())) {
            seen.add(c.toLowerCase());
            base.splice(Math.max(0, base.length - 1), 0, c);
        }
    });
    const hasOther = base.some(c => c === 'Прочее');
    const sorted = base
        .filter(c => c !== 'Прочее')
        .sort((a, b) => String(a).localeCompare(String(b), 'ru', { sensitivity: 'base' }));
    if (hasOther) sorted.push('Прочее');
    return sorted;
}
function _refreshExpenseCategoryDropdowns(selectVal) {
    const cats = getFinanceExpenseCategories();
    if (document.getElementById('finExpCat')) {
        const sel = document.getElementById('finExpCat');
        const cur = selectVal || sel.value;
        sel.innerHTML = cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        if (cats.includes(cur)) sel.value = cur;
    }
    if (typeof renderBankStatementPreview === 'function' && document.getElementById('finStatementModal')?.style.display === 'flex') {
        renderBankStatementPreview();
    }
    if (_finTab === 'expenses') renderAdminFinancePage();
}
let _editingCustomExpenseCatIdx = -1;
function startEditCustomExpenseCategory(idx) {
    _editingCustomExpenseCatIdx = idx;
    openManageExpenseCategoriesModal();
    const inp = document.getElementById('finEditCatInput');
    if (inp) {
        setTimeout(() => { inp.focus(); inp.select(); }, 30);
    }
}
function cancelEditCustomExpenseCategory() {
    _editingCustomExpenseCatIdx = -1;
    openManageExpenseCategoriesModal();
}
function saveEditCustomExpenseCategory(idx) {
    const list = getCustomExpenseCategories();
    if (idx < 0 || idx >= list.length) {
        _editingCustomExpenseCatIdx = -1;
        openManageExpenseCategoriesModal();
        return;
    }
    const oldName = String(list[idx] || '').trim();
    const oldLower = oldName.toLowerCase();
    const inp = document.getElementById('finEditCatInput');
    const newName = String(inp?.value || '').trim();
    if (!newName) {
        showNotice('Название категории не может быть пустым.', 'Пустое название', '⚠️');
        return;
    }
    if (newName === oldName) {
        _editingCustomExpenseCatIdx = -1;
        openManageExpenseCategoriesModal();
        return;
    }
    const newLower = newName.toLowerCase();
    if (newLower !== oldLower) {
        const conflict = getFinanceExpenseCategories().some(c => c.toLowerCase() === newLower);
        if (conflict) {
            showNotice(`Категория «${newName}» уже существует.`, 'Уже есть', '⚠️');
            return;
        }
    }
    list[idx] = newName;
    safeStorageSet('b2b_expense_categories', list);

    // Обновляем список «Не в P&L», если категория была отмечена
    const cSet = new Set(getCostPriceExpenseCategories());
    if (cSet.has(oldLower)) {
        cSet.delete(oldLower);
        cSet.add(newLower);
        safeStorageSet('b2b_cost_price_categories', Array.from(cSet));
    }

    // Автоматически переименовываем категорию во всех существующих операциях
    let updatedCount = 0;
    const expList = (typeof expenses !== 'undefined' && Array.isArray(expenses)) ? expenses : [];
    expList.forEach(e => {
        if (e && String(e.category || '').trim().toLowerCase() === oldLower) {
            e.category = newName;
            updatedCount++;
        }
    });
    if (updatedCount > 0) {
        safeStorageSet('b2b_expenses', expList);
    }

    if (typeof _finFilters !== 'undefined' && _finFilters && String(_finFilters.category || '').trim().toLowerCase() === oldLower) {
        _finFilters.category = newName;
    }

    _editingCustomExpenseCatIdx = -1;
    openManageExpenseCategoriesModal();
    _refreshExpenseCategoryDropdowns(newName);
    if (_finTab === 'expenses' || _finTab === 'pnl' || _finTab === 'accounts') renderAdminFinancePage();
    if (typeof showNotice === 'function') {
        const msg = updatedCount > 0
            ? `Категория переименована: «${oldName}» → «${newName}». Обновлено операций: ${updatedCount}.`
            : `Категория переименована: «${oldName}» → «${newName}».`;
        showNotice(msg, 'Сохранено', '✅');
    }
}
function openManageExpenseCategoriesModal() {
    let modal = document.getElementById('finCategoriesModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'finCategoriesModal';
        modal.className = 'modal';
        modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2060; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                _editingCustomExpenseCatIdx = -1;
                modal.style.display = 'none';
            }
        });
        document.body.appendChild(modal);
    }
    const hiddenLower = new Set(getHiddenExpenseCategories().map(c => c.toLowerCase()));
    const customList = getCustomExpenseCategories();
    const costSet = new Set(getCostPriceExpenseCategories());
    const visibleBase = _finExpenseCategories.filter(c => c === 'Прочее' || !hiddenLower.has(c.toLowerCase()));
    const hiddenCount = _finExpenseCategories.length - visibleBase.length;

    const renderCustomCard = (c, idx, isCostCat) => {
        const safeC = escapeHtml(c).replace(/'/g, '&#39;');
        if (_editingCustomExpenseCatIdx === idx) {
            return `<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:6px 8px; background:#fff; border:1.5px solid #9b6f5c; border-radius:8px; font-size:13px;">` +
                `<input type="text" id="finEditCatInput" value="${escapeHtml(c)}" style="flex:1 1 auto; min-width:0; min-height:30px; font-size:13px; padding:3px 8px;" onkeydown="if(event.key==='Enter'){event.preventDefault(); saveEditCustomExpenseCategory(${idx});} else if(event.key==='Escape'){event.preventDefault(); cancelEditCustomExpenseCategory();}">` +
                `<button type="button" class="btn btn-success crm-btn-xs" title="Сохранить" onclick="saveEditCustomExpenseCategory(${idx})">✓</button>` +
                `<button type="button" class="btn btn-outline crm-btn-xs" title="Отмена" onclick="cancelEditCustomExpenseCategory()">✕</button>` +
            `</div>`;
        }
        return `<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:6px 10px; background:${isCostCat ? '#fdf9ee' : '#fff'}; border:1px solid ${isCostCat ? '#e7d5a8' : 'rgba(0,0,0,0.08)'}; border-radius:8px; font-size:13px;">` +
            `<span style="flex:1 1 auto; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(c)}">${escapeHtml(c)}</span>` +
            `<label style="display:flex; align-items:center; gap:5px; font-size:11.5px; color:${isCostCat ? '#92400e' : '#64748b'}; cursor:pointer; white-space:nowrap; user-select:none;" title="Не вычитать в чистой прибыли P&L (показывать справочно)">` +
                `<input type="checkbox" ${isCostCat ? 'checked' : ''} onchange="toggleExpenseCategoryCostPrice('${safeC}', this.checked)" style="width:16px; height:16px; min-width:16px; min-height:16px; max-width:16px; max-height:16px; flex:0 0 16px; margin:0; padding:0; cursor:pointer; accent-color:#9b6f5c;">` +
                `Не в P&L` +
            `</label>` +
            `<button type="button" class="btn btn-outline crm-btn-xs" title="Переименовать категорию" onclick="startEditCustomExpenseCategory(${idx})" style="padding:3px 7px;">✎</button>` +
            `<button type="button" class="btn btn-outline crm-btn-xs" title="Удалить категорию" style="color:#b91c1c; padding:3px 7px;" onclick="removeCustomExpenseCategory(${idx})">✕</button>` +
        `</div>`;
    };

    const pnlCats = [];
    const nonPnlCats = [];
    customList.forEach((c, idx) => {
        if (costSet.has(c.toLowerCase())) nonPnlCats.push({ c, idx });
        else pnlCats.push({ c, idx });
    });
    const _byRuName = (a, b) => String(a.c).localeCompare(String(b.c), 'ru', { sensitivity: 'base' });
    pnlCats.sort(_byRuName);
    nonPnlCats.sort(_byRuName);

    const pnlHtml = pnlCats.length
        ? pnlCats.map(({ c, idx }) => renderCustomCard(c, idx, false)).join('')
        : `<div style="font-size:12.5px; color:var(--text-muted); padding:6px 0; grid-column:1 / -1;">В этом блоке пока пусто. Снимите галочку «Не в P&L», чтобы перенести категорию сюда.</div>`;
    const nonPnlHtml = nonPnlCats.length
        ? nonPnlCats.map(({ c, idx }) => renderCustomCard(c, idx, true)).join('')
        : `<div style="font-size:12.5px; color:#92400e; opacity:0.8; padding:6px 0; grid-column:1 / -1;">В этом блоке пока пусто. Поставьте галочку «Не в P&L», чтобы перенести категорию сюда.</div>`;

    const baseHtml = visibleBase.map((c) => {
        const safeC = escapeHtml(c).replace(/'/g, '&#39;');
        const delBtn = c === 'Прочее'
            ? `<span style="font-size:11px; color:var(--text-muted);">системная</span>`
            : `<button type="button" class="btn btn-outline crm-btn-xs" style="color:#b91c1c;" onclick="hideBaseExpenseCategory('${safeC}')">✕</button>`;
        return `<div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:#fff; border:1px solid rgba(0,0,0,0.08); border-radius:8px; font-size:13px;">` +
            `<span>${escapeHtml(c)}</span>${delBtn}` +
        `</div>`;
    }).join('');
    const restoreHtml = hiddenCount > 0
        ? `<div style="margin-top:10px; text-align:right;"><button type="button" class="btn btn-outline crm-btn-xs" onclick="restoreHiddenExpenseCategories()">↺ Вернуть удалённые базовые (${hiddenCount})</button></div>`
        : '';
    modal.innerHTML =
        `<div class="modal-content" style="background:#fff; border-radius:16px; max-width:860px; width:94vw; padding:22px 24px; max-height:86vh; overflow-y:auto;">` +
            `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">` +
                `<h3 style="margin:0; font-size:17px;">Категории расходов</h3>` +
                `<button type="button" class="btn btn-outline crm-btn-xs" onclick="_editingCustomExpenseCatIdx=-1; document.getElementById('finCategoriesModal').style.display='none'">✕</button>` +
            `</div>` +
            `<div style="display:flex; gap:8px; align-items:center; margin-bottom:6px;">` +
                `<input type="text" id="finNewCatInput" placeholder="Название новой категории..." style="flex:1 1 auto; min-height:36px; font-size:13px;" onkeydown="if(event.key==='Enter'){event.preventDefault(); addCustomExpenseCategory();}">` +
                `<button type="button" class="btn btn-success" onclick="addCustomExpenseCategory()" style="white-space:nowrap;">+ Добавить</button>` +
            `</div>` +
            `<label style="display:inline-flex; align-items:center; gap:6px; font-size:12px; color:#64748b; margin-bottom:14px; cursor:pointer; user-select:none;">` +
                `<input type="checkbox" id="finNewCatInCost" style="width:16px; height:16px; min-width:16px; min-height:16px; max-width:16px; max-height:16px; flex:0 0 16px; margin:0; padding:0; cursor:pointer; accent-color:#9b6f5c;">` +
                `Сразу отмечать эту категорию «Не в P&L» (не вычитать из чистой прибыли)` +
            `</label>` +
            `<div style="background:#F7F5F3; border:1px solid rgba(0,0,0,0.08); border-radius:12px; padding:12px 14px; margin-bottom:12px;">` +
                `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">` +
                    `<div style="font-size:12.5px; font-weight:700; color:#2C2C2C;">В P&L — учитываются в расходах</div>` +
                    `<span style="font-size:11.5px; font-weight:600; color:#64748b; background:#fff; border:1px solid rgba(0,0,0,0.08); border-radius:999px; padding:1px 8px;">${pnlCats.length}</span>` +
                `</div>` +
                `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(310px, 1fr)); gap:8px;">${pnlHtml}</div>` +
            `</div>` +
            `<div style="background:#fdf9ee; border:1px solid #e7d5a8; border-radius:12px; padding:12px 14px; margin-bottom:14px;">` +
                `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">` +
                    `<div style="font-size:12.5px; font-weight:700; color:#92400e;">Не в P&L — не вычитаются из прибыли (справочно)</div>` +
                    `<span style="font-size:11.5px; font-weight:600; color:#92400e; background:#fff; border:1px solid #e7d5a8; border-radius:999px; padding:1px 8px;">${nonPnlCats.length}</span>` +
                `</div>` +
                `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(310px, 1fr)); gap:8px;">${nonPnlHtml}</div>` +
            `</div>` +
            `<div style="font-size:12px; font-weight:700; color:var(--text-muted); margin-bottom:6px;">Базовые категории</div>` +
            `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:8px;">${baseHtml}</div>` +
            restoreHtml +
        `</div>`;
    modal.style.display = 'flex';
    if (_editingCustomExpenseCatIdx < 0) {
        const inp = document.getElementById('finNewCatInput');
        if (inp) setTimeout(() => inp.focus(), 50);
    }
}
function addCustomExpenseCategory() {
    const inp = document.getElementById('finNewCatInput');
    const name = String(inp?.value || '').trim();
    if (!name) return;
    // If user re-adds a previously hidden base category, simply unhide it
    const hidden = getHiddenExpenseCategories();
    const hIdx = hidden.findIndex(c => c.toLowerCase() === name.toLowerCase());
    if (hIdx >= 0) {
        hidden.splice(hIdx, 1);
        safeStorageSet('b2b_hidden_expense_categories', hidden);
        openManageExpenseCategoriesModal();
        _refreshExpenseCategoryDropdowns(name);
        return;
    }
    const allLower = new Set(getFinanceExpenseCategories().map(c => c.toLowerCase()));
    if (allLower.has(name.toLowerCase())) {
        showNotice(`Категория «${name}» уже существует.`, 'Уже есть', '⚠️');
        return;
    }
    const list = getCustomExpenseCategories();
    list.push(name);
    safeStorageSet('b2b_expense_categories', list);
    if (document.getElementById('finNewCatInCost')?.checked) {
        const cSet = new Set(getCostPriceExpenseCategories());
        cSet.add(name.toLowerCase());
        safeStorageSet('b2b_cost_price_categories', Array.from(cSet));
    }
    openManageExpenseCategoriesModal();
    _refreshExpenseCategoryDropdowns(name);
}
function removeCustomExpenseCategory(idx) {
    const list = getCustomExpenseCategories();
    if (idx < 0 || idx >= list.length) return;
    list.splice(idx, 1);
    if (_editingCustomExpenseCatIdx === idx) _editingCustomExpenseCatIdx = -1;
    else if (_editingCustomExpenseCatIdx > idx) _editingCustomExpenseCatIdx--;
    safeStorageSet('b2b_expense_categories', list);
    openManageExpenseCategoriesModal();
    _refreshExpenseCategoryDropdowns();
}
function hideBaseExpenseCategory(name) {
    if (!name || name === 'Прочее') return;
    const hidden = getHiddenExpenseCategories();
    if (!hidden.some(c => c.toLowerCase() === name.toLowerCase())) {
        hidden.push(name);
        safeStorageSet('b2b_hidden_expense_categories', hidden);
    }
    if (_finFilters.category === name) _finFilters.category = 'all';
    openManageExpenseCategoriesModal();
    _refreshExpenseCategoryDropdowns();
}
function restoreHiddenExpenseCategories() {
    localStorage.removeItem('b2b_hidden_expense_categories');
    openManageExpenseCategoriesModal();
    _refreshExpenseCategoryDropdowns();
}

function ensureFinanceState() {
    let accs = null;
    try { accs = JSON.parse(localStorage.getItem('b2b_bank_accounts') || 'null'); } catch (e) { accs = null; }
    if (!Array.isArray(accs) || accs.length === 0) {
        accs = [
            { id: 'acc_byn', name: 'Расчётный счёт BYN', bank: '', accountNum: '', currency: 'BYN', openingBalance: 0 },
            { id: 'acc_eur', name: 'Расчётный счёт EUR', bank: '', accountNum: '', currency: 'EUR', openingBalance: 0 },
            { id: 'acc_rub', name: 'Расчётный счёт RUB', bank: '', accountNum: '', currency: 'RUB', openingBalance: 0 }
        ];
        localStorage.setItem('b2b_bank_accounts', JSON.stringify(accs));
    } else {
        const filtered = accs.filter(a => !(a.id === 'acc_usd' && !(Number(a.openingBalance) || 0) && !a.bank && !a.accountNum));
        if (filtered.length !== accs.length) {
            accs = filtered;
            localStorage.setItem('b2b_bank_accounts', JSON.stringify(accs));
        }
    }
    let exps = null;
    try { exps = JSON.parse(localStorage.getItem('b2b_expenses') || 'null'); } catch (e) { exps = null; }
    if (!Array.isArray(exps)) exps = [];

    let trs = null;
    try { trs = JSON.parse(localStorage.getItem('b2b_account_transfers') || 'null'); } catch (e) { trs = null; }
    if (!Array.isArray(trs)) trs = [];

    return { accounts: accs, expenses: exps, transfers: trs };
}

function saveFinanceAccounts(accs) {
    localStorage.setItem('b2b_bank_accounts', JSON.stringify(accs));
}
function saveFinanceExpenses(exps) {
    localStorage.setItem('b2b_expenses', JSON.stringify(exps));
}
function saveFinanceTransfers(trs) {
    localStorage.setItem('b2b_account_transfers', JSON.stringify(trs));
}

function _finFindAccountIdByCurrency(accs, curr) {
    const c = String(curr || 'BYN').toUpperCase();
    const match = accs.find(a => String(a.currency || '').toUpperCase() === c);
    return match ? match.id : accs[0].id;
}

function _finToByn(amount, currency) {
    const val = Number(amount) || 0;
    const c = String(currency || 'BYN').toUpperCase();
    if (c === 'BYN') return val;
    const eurRate = Number(settings && settings.eurRate) || 3.5;
    if (c === 'EUR') return val * eurRate;
    if (c === 'RUB') {
        const rubRate = Number(settings && settings.rubRate) || 0.036;
        return val * rubRate;
    }
    return val;
}

function computeFinanceAccountBalances() {
    const { accounts, expenses, transfers } = ensureFinanceState();
    const map = {};
    accounts.forEach(a => {
        map[a.id] = {
            ...a,
            opening: Number(a.openingBalance) || 0,
            inClients: 0,
            outSuppliers: 0,
            outExpenses: 0,
            netTransfers: 0,
            current: Number(a.openingBalance) || 0
        };
    });

    // Поступления от клиентов (автоматически на счёт валюты клиента: BYN / RUB / EUR)
    (orders || []).forEach(o => {
        if (!o || o.status === 'deleted') return;
        const linkedClient = (clients || []).find(c =>
            c && ((o.clientId && String(c.id) === String(o.clientId)) || (o.clientName && c.name === o.clientName))
        );
        const orderCurr = o.currency || (linkedClient && linkedClient.currency) || 'BYN';
        const accId = _finFindAccountIdByCurrency(accounts, orderCurr);
        const _oPays = (Array.isArray(o.payments) && o.payments.length > 0) ? o.payments : (Array.isArray(o.paymentHistory) ? o.paymentHistory : []);
        if (_oPays.length > 0) {
            _oPays.forEach(p => {
                const amt = Number(p.amount) || 0;
                if (amt > 0) {
                    const tid = (p.accountId && map[p.accountId])
                        ? p.accountId
                        : _finFindAccountIdByCurrency(accounts, p.currency || orderCurr);
                    map[tid].inClients += amt;
                }
            });
        } else if (Number(o.paidAmount) > 0) {
            map[accId].inClients += Number(o.paidAmount) || 0;
        }
    });
    (clients || []).forEach(c => {
        if (!c) return;
        const clientCurr = c.currency || 'BYN';
        const accId = _finFindAccountIdByCurrency(accounts, clientCurr);
        if (Array.isArray(c.directPayments)) {
            c.directPayments.forEach(dp => {
                const amt = Number(dp.amount) || 0;
                if (amt > 0) {
                    const tid = (dp.accountId && map[dp.accountId])
                        ? dp.accountId
                        : _finFindAccountIdByCurrency(accounts, dp.currency || clientCurr);
                    map[tid].inClients += amt;
                }
            });
        }
        if (Array.isArray(c.refundHistory)) {
            c.refundHistory.forEach(r => {
                const amt = Number(r.amount) || 0;
                if (amt > 0) {
                    const tid = (r.accountId && map[r.accountId])
                        ? r.accountId
                        : _finFindAccountIdByCurrency(accounts, r.currency || clientCurr);
                    map[tid].inClients -= amt;
                }
            });
        }
    });

    // Оплаты поставщикам (автоматически со счёта валюты поставки / поставщика: EUR / BYN / RUB)
    (supplies || []).forEach(s => {
        if (!s || s.status === 'deleted') return;
        const linkedSup = (suppliers || []).find(sp =>
            sp && ((s.supplierId && String(sp.id) === String(s.supplierId)) || (s.supplierName && sp.name === s.supplierName))
        );
        const supCurr = s.currency || (linkedSup && linkedSup.currency) || 'EUR';
        const accId = _finFindAccountIdByCurrency(accounts, supCurr);
        const _sPays = (Array.isArray(s.payments) && s.payments.length > 0) ? s.payments : (Array.isArray(s.paymentHistory) ? s.paymentHistory : []);
        if (_sPays.length > 0) {
            _sPays.forEach(p => {
                const amt = Number(p.amount) || 0;
                if (amt > 0) {
                    const tid = (p.accountId && map[p.accountId])
                        ? p.accountId
                        : _finFindAccountIdByCurrency(accounts, p.currency || supCurr);
                    map[tid].outSuppliers += amt;
                }
            });
        } else if (Number(s.paidAmount) > 0) {
            map[accId].outSuppliers += Number(s.paidAmount) || 0;
        }
    });
    (suppliers || []).forEach(sp => {
        if (!sp) return;
        const spCurr = sp.currency || 'EUR';
        const accId = _finFindAccountIdByCurrency(accounts, spCurr);
        if (Array.isArray(sp.directPayments)) {
            sp.directPayments.forEach(dp => {
                const amt = Number(dp.amount) || 0;
                if (amt > 0) {
                    const tid = (dp.accountId && map[dp.accountId])
                        ? dp.accountId
                        : _finFindAccountIdByCurrency(accounts, dp.currency || spCurr);
                    map[tid].outSuppliers += amt;
                }
            });
        }
        if (Array.isArray(sp.refundHistory)) {
            sp.refundHistory.forEach(r => {
                const amt = Number(r.amount) || 0;
                if (amt > 0) {
                    const tid = (r.accountId && map[r.accountId])
                        ? r.accountId
                        : _finFindAccountIdByCurrency(accounts, r.currency || spCurr);
                    map[tid].outSuppliers -= amt;
                }
            });
        }
    });

    // Ежедневные операционные расходы
    expenses.forEach(e => {
        if (!e) return;
        const tid = e.accountId && map[e.accountId] ? e.accountId : _finFindAccountIdByCurrency(accounts, e.currency || 'BYN');
        if (e.kind === 'income') {
            map[tid].netTransfers += Number(e.amount) || 0;
        } else {
            map[tid].outExpenses += Number(e.amount) || 0;
        }
    });

    // Переводы и конвертации между счетами
    transfers.forEach(t => {
        if (!t) return;
        if (map[t.fromAccountId]) map[t.fromAccountId].netTransfers -= Number(t.fromAmount) || 0;
        if (map[t.toAccountId]) map[t.toAccountId].netTransfers += Number(t.toAmount) || 0;
    });

    return accounts.map(a => {
        const b = map[a.id];
        b.current = +(b.opening + b.inClients - b.outSuppliers - b.outExpenses + b.netTransfers).toFixed(2);
        b.inClients = +b.inClients.toFixed(2);
        b.outSuppliers = +b.outSuppliers.toFixed(2);
        b.outExpenses = +b.outExpenses.toFixed(2);
        b.netTransfers = +b.netTransfers.toFixed(2);
        return b;
    });
}


var _finSelectedMonth = 'all';
var _finMonthNamesRu = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

function _finTsToMonthKey(ts) {
    if (!ts || isNaN(ts)) return '';
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function _finFormatMonthKey(key) {
    const m = String(key || '').match(/^(\d{4})-(\d{2})$/);
    if (!m) return key || '—';
    const moIdx = parseInt(m[2], 10) - 1;
    return `${_finMonthNamesRu[moIdx] || m[2]} ${m[1]}`;
}

function _finIsTaxOrVatExpense(e) {
    if (!e) return false;
    const hay = `${e.payee || ''} ${e.note || ''} ${e.category || ''}`.toLowerCase();
    return /\bндс\b|01002|02202|сбор за то|тамож|министерство финансов/i.test(hay);
}

function _computeCurrencyConversionDiffs(expensesList) {
    const outs = (expensesList || []).filter(e =>
        e && e.kind === 'expense' && e.currency === 'BYN' &&
        String(e.category || '').toLowerCase().includes('покупка валют')
    );
    const ins = (expensesList || []).filter(e =>
        e && e.kind === 'income' && (e.currency === 'EUR' || e.currency === 'RUB')
    );
    const gtdPoints = (typeof supplies !== 'undefined' && Array.isArray(supplies) ? supplies : [])
        .map(s => ({
            ts: _saParseRuDateTs(s.receivedAt || s.date, 0),
            rate: Number(s.costs && s.costs.gtdRate) || 0
        }))
        .filter(p => p.ts > 0 && p.rate > 1 && p.rate < 20);
    const fallbackEur = Number(settings && settings.eurRate) || 3.5;
    const fallbackRub = Number(settings && settings.rubRate) || 0.0366;

    const rows = [];
    let totalDiffByn = 0;
    outs.forEach(o => {
        const doc = String(o.docNum || '').trim();
        if (!doc) return;
        const oTs = _saParseRuDateTs(o.date, 0);
        const match = ins.find(i => String(i.docNum || '').trim() === doc && Math.abs(_saParseRuDateTs(i.date, 0) - oTs) <= 5 * 86400000);
        if (!match || !(Number(match.amount) > 0)) return;
        const bynAmt = Number(o.amount) || 0;
        const fxAmt = Number(match.amount) || 0;
        const bankRate = bynAmt / fxAmt;
        let refRate = match.currency === 'EUR' ? fallbackEur : fallbackRub;
        let refLabel = 'тек. курс';
        if (match.currency === 'EUR' && gtdPoints.length > 0 && oTs > 0) {
            let best = gtdPoints[0], bestDist = Math.abs(gtdPoints[0].ts - oTs);
            gtdPoints.forEach(p => {
                const d = Math.abs(p.ts - oTs);
                if (d < bestDist) { best = p; bestDist = d; }
            });
            if (bestDist <= 60 * 86400000) {
                refRate = best.rate;
                refLabel = 'курс ГТД';
            }
        }
        // Положительное значение = переплата банку (расход), отрицательное = выгода (доход)
        const diffByn = +((bankRate - refRate) * fxAmt).toFixed(2);
        totalDiffByn += diffByn;
        rows.push({
            date: o.date || '',
            monthKey: _finTsToMonthKey(oTs || Date.now()),
            docNum: doc,
            currency: match.currency,
            fxAmount: fxAmt,
            bynAmount: bynAmt,
            bankRate: +bankRate.toFixed(4),
            refRate: +refRate.toFixed(4),
            refLabel,
            diffByn
        });
    });
    rows.sort((a, b) => _saParseRuDateTs(b.date, 0) - _saParseRuDateTs(a.date, 0));
    return { rows, totalDiffByn: +totalDiffByn.toFixed(2) };
}

function computeMonthlyPnlData() {
    const { expenses } = ensureFinanceState();
    const eurRate = Number(settings && settings.eurRate) || 3.5;
    const months = {};

    const ensureM = (k) => {
        if (!months[k]) {
            months[k] = { key: k, ordersCount: 0, rev: 0, cost: 0, opex: 0, catTotals: {}, inCostTotal: 0, costCatTotals: {} };
        }
        return months[k];
    };

    const shipped = (orders || []).filter(o => o && o.isShipped && o.status !== 'deleted' && o.status !== 'cancelled');
    shipped.forEach(o => {
        const ts = _saParseRuDateTs(o.shippedAt || o.date, o.id > 1000000000000 ? o.id : 0);
        const mk = _finTsToMonthKey(ts || Date.now());
        const m = ensureM(mk);
        m.ordersCount++;
        const oCurr = (typeof getOrderCurrency === 'function') ? getOrderCurrency(o) : (o.currency || 'BYN');
        const rawOrdRate = Number(o.docRate || o.rate) || 0;
        const fixedPnlRate = Number(o.pnlRateToByn) > 0 ? Number(o.pnlRateToByn) : 0;
        let eurToBynRate = eurRate;
        if (oCurr === 'BYN' && rawOrdRate > 0 && rawOrdRate < 20) {
            eurToBynRate = rawOrdRate;
        } else if (oCurr === 'EUR' && fixedPnlRate > 0 && fixedPnlRate < 20) {
            eurToBynRate = fixedPnlRate;
        } else if (oCurr === 'RUB' && fixedPnlRate > 0 && rawOrdRate > 1) {
            const derived = rawOrdRate * fixedPnlRate;
            if (derived > 1 && derived < 20) eurToBynRate = derived;
        }
        (o.items || []).forEach(it => {
            const qty = Number(it.qty) > 0 ? Number(it.qty) : 0;
            if (qty <= 0) return;
            const unitPriceRaw = Number(it.priceByn) > 0 ? Number(it.priceByn) : (Number(it.price) > 0 ? Number(it.price) : 0);
            let unitPriceByn = unitPriceRaw;
            if (oCurr !== 'BYN') {
                if (fixedPnlRate > 0) {
                    unitPriceByn = unitPriceRaw * fixedPnlRate;
                } else {
                    unitPriceByn = (typeof _finToByn === 'function') ? _finToByn(unitPriceRaw, oCurr) : unitPriceRaw;
                }
            }
            m.rev += unitPriceByn * qty;
            const unitCostEur = typeof getSkuLatestLandedCostEur === 'function' ? getSkuLatestLandedCostEur(it.sku) : 0;
            if (unitCostEur > 0) {
                let skuGtdRate = 0;
                const _skuKey = String(it.sku || '').trim().toLowerCase();
                if (_skuKey && typeof supplies !== 'undefined' && Array.isArray(supplies)) {
                    const _supMatch = supplies
                        .filter(s => s && s.status !== 'deleted' && Number(s.costs && s.costs.gtdRate) > 1 && Number(s.costs && s.costs.gtdRate) < 20)
                        .slice()
                        .sort((a, b) => (b.id || 0) - (a.id || 0))
                        .find(s => (s.items || []).some(si => String(si.sku || '').trim().toLowerCase() === _skuKey));
                    if (_supMatch) skuGtdRate = Number(_supMatch.costs.gtdRate);
                }
                const costRateByn = skuGtdRate > 0 ? skuGtdRate : eurToBynRate;
                m.cost += unitCostEur * costRateByn * qty;
            }
        });
    });

    expenses.forEach(e => {
        if (!e || e.kind === 'income') return;
        const ts = _saParseRuDateTs(e.date, e.id > 1000000000000 ? e.id : 0);
        const mk = _finTsToMonthKey(ts || Date.now());
        const m = ensureM(mk);
        const byn = _finToByn(e.amount, e.currency);
        if (_finIsInCostPrice(e)) {
            m.inCostTotal += byn;
            const cLabel = _finIsTaxOrVatExpense(e) ? 'НДС и таможенные сборы' : (e.category || 'В себестоимость (поставка)');
            m.costCatTotals[cLabel] = (m.costCatTotals[cLabel] || 0) + byn;
            return;
        }
        m.opex += byn;
        const cat = e.category || 'Прочее';
        m.catTotals[cat] = (m.catTotals[cat] || 0) + byn;
    });

    // Ensure current month always appears
    ensureM(_finTsToMonthKey(Date.now()));

    const list = Object.values(months)
        .map(m => {
            const rev = +m.rev.toFixed(2);
            const cost = +m.cost.toFixed(2);
            const gross = +(rev - cost).toFixed(2);
            const grossPct = rev > 0 ? ((gross / rev) * 100) : 0;
            const opex = +m.opex.toFixed(2);
            const net = +(gross - opex).toFixed(2);
            const netPct = rev > 0 ? ((net / rev) * 100) : 0;
            return { ...m, label: _finFormatMonthKey(m.key), rev, cost, gross, grossPct, opex, net, netPct };
        })
        .sort((a, b) => b.key.localeCompare(a.key));

    return list;
}

function setFinanceSelectedMonth(mk) {
    _finSelectedMonth = mk || 'all';
    renderAdminFinancePage();
}

function exportMonthlyPnlExcel() {
    if (!requireXlsx()) return;
    const months = computeMonthlyPnlData();
    const wb = XLSX.utils.book_new();
    const rows = [['Месяц', 'Отгрузок', 'Выручка без НДС, BYN', 'Себестоимость, BYN', 'Валовая маржа, BYN', 'Маржа, %', 'Опер. расходы, BYN', 'Чистая прибыль, BYN', 'Чистая рентабельность, %']];
    let tOrd = 0, tRev = 0, tCost = 0, tGross = 0, tOpex = 0, tNet = 0;
    months.forEach(m => {
        tOrd += m.ordersCount; tRev += m.rev; tCost += m.cost; tGross += m.gross; tOpex += m.opex; tNet += m.net;
        rows.push([m.label, m.ordersCount, m.rev, m.cost, m.gross, +m.grossPct.toFixed(1), m.opex, m.net, +m.netPct.toFixed(1)]);
    });
    rows.push(['ИТОГО ЗА ВЕСЬ ПЕРИОД', tOrd, +tRev.toFixed(2), +tCost.toFixed(2), +tGross.toFixed(2), tRev > 0 ? +((tGross / tRev) * 100).toFixed(1) : 0, +tOpex.toFixed(2), +tNet.toFixed(2), tRev > 0 ? +((tNet / tRev) * 100).toFixed(1) : 0]);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), 'Помесячно (P&L)');

    const catAgg = {};
    months.forEach(m => {
        if (_finSelectedMonth !== 'all' && m.key !== _finSelectedMonth) return;
        Object.entries(m.catTotals).forEach(([c, v]) => { catAgg[c] = (catAgg[c] || 0) + v; });
    });
    const costAgg = {};
    months.forEach(m => {
        if (_finSelectedMonth !== 'all' && m.key !== _finSelectedMonth) return;
        Object.entries(m.costCatTotals || {}).forEach(([c, v]) => { costAgg[c] = (costAgg[c] || 0) + v; });
    });
    const cRows = [['Категория расходов', 'В P&L', 'Сумма (~BYN)']];
    Object.entries(catAgg).sort((a, b) => b[1] - a[1]).forEach(([c, v]) => cRows.push([c, 'Да', +v.toFixed(2)]));
    Object.entries(costAgg).sort((a, b) => b[1] - a[1]).forEach(([c, v]) => cRows.push([c, 'Нет (справочно)', +v.toFixed(2)]));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(cRows), 'Расходы по категориям');

    XLSX.writeFile(wb, `Отчет_PnL_помесячно_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

function setFinanceTab(tab) {
    _finTab = tab;
    renderAdminFinancePage();
}

function onFinanceFilterChange() {
    const pEl = document.getElementById('finPeriodSelect');
    const aEl = document.getElementById('finAccFilterSelect');
    const cEl = document.getElementById('finCatFilterSelect');
    const sEl = document.getElementById('finSortSelect');
    if (pEl) _finFilters.periodDays = parseInt(pEl.value, 10) || 0;
    if (aEl) _finFilters.accountId = aEl.value || 'all';
    if (cEl) _finFilters.category = cEl.value || 'all';
    if (sEl) _finFilters.sort = sEl.value || 'date_desc';
    renderAdminFinancePage();
}

function renderAdminFinancePage() {
    const root = document.getElementById('adminFinanceRoot');
    if (!root) return;
    const { accounts, expenses, transfers } = ensureFinanceState();
    const balances = computeFinanceAccountBalances();

    const tabsHtml =
        `<div class="card" style="padding:12px 16px; margin-bottom:14px;">` +
            `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">` +
                `<div style="display:flex; gap:6px; flex-wrap:wrap;">` +
                    `<button type="button" class="btn ${_finTab === 'accounts' ? '' : 'btn-outline'} crm-btn-xs" onclick="setFinanceTab('accounts')">💳 Счета и остатки</button>` +
                    `<button type="button" class="btn ${_finTab === 'expenses' ? '' : 'btn-outline'} crm-btn-xs" onclick="setFinanceTab('expenses')">🧾 Операции</button>` +
                    `<button type="button" class="btn ${_finTab === 'pnl' ? '' : 'btn-outline'} crm-btn-xs" onclick="setFinanceTab('pnl')">📈 Прибыль и отчёты (P&L)</button>` +
                `</div>` +
                `<div style="display:flex; gap:6px; flex-wrap:wrap;">` +
                    `<button type="button" class="btn btn-outline crm-btn-xs" onclick="openBankStatementImportModal()">📥 Выписка (DOCX / Excel)</button>` +
                    `<button type="button" class="btn btn-success crm-btn-xs" onclick="openAddExpenseModal()">+ Приход / Расход</button>` +
                `</div>` +
            `</div>` +
        `</div>`;

    if (_finTab === 'accounts') {
        const cardsHtml = balances.map(b => {
            const cColor = b.current >= 0 ? '#0f172a' : '#b91c1c';
            const badgeBg = b.currency === 'BYN' ? '#eff6ff; color:#2C2C2C' : (b.currency === 'EUR' ? '#f0fdf4; color:#15803d' : '#fef3c7; color:#92400e');
            return `<div class="card" style="padding:16px 18px; margin:0; display:flex; flex-direction:column; gap:10px;">` +
                `<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">` +
                    `<div>` +
                        `<div style="font-size:14px; font-weight:700; color:#0f172a;">${escapeHtml(b.name)}</div>` +
                        `<div style="font-size:11.5px; color:#64748b; margin-top:2px;">${escapeHtml(b.bank || 'Банк не указан')}${b.accountNum ? ' • ' + escapeHtml(b.accountNum) : ''}</div>` +
                    `</div>` +
                    `<span class="badge" style="background:${badgeBg}; font-weight:700;">${escapeHtml(b.currency)}</span>` +
                `</div>` +
                `<div style="font-size:24px; font-weight:800; color:${cColor}; letter-spacing:-0.02em;">${b.current.toFixed(2)} <span style="font-size:14px; font-weight:600;">${escapeHtml(b.currency)}</span></div>` +
                `<div style="font-size:12px; color:#475569; border-top:1px dashed #e2e8f0; padding-top:8px; display:flex; flex-direction:column; gap:3px;">` +
                    `<div style="display:flex; justify-content:space-between;"><span>Нач. остаток:</span><strong>${b.opening.toFixed(2)}</strong></div>` +
                    `<div style="display:flex; justify-content:space-between;"><span>+ От клиентов:</span><strong style="color:#065f46;">+${b.inClients.toFixed(2)}</strong></div>` +
                    `<div style="display:flex; justify-content:space-between;"><span>− Поставщикам:</span><strong style="color:#991b1b;">−${b.outSuppliers.toFixed(2)}</strong></div>` +
                    `<div style="display:flex; justify-content:space-between;"><span>− Все расходы:</span><strong style="color:#991b1b;">−${b.outExpenses.toFixed(2)}</strong></div>` +
                    `<div style="display:flex; justify-content:space-between;"><span>⇄ Переводы / обмен:</span><strong>${b.netTransfers >= 0 ? '+' : ''}${b.netTransfers.toFixed(2)}</strong></div>` +
                `</div>` +
            `</div>`;
        }).join('');

        const trRows = transfers.slice().sort((a, b) => (b.id || 0) - (a.id || 0)).map(t => {
            const fromAcc = accounts.find(a => a.id === t.fromAccountId) || { name: '?', currency: '' };
            const toAcc = accounts.find(a => a.id === t.toAccountId) || { name: '?', currency: '' };
            return `<tr>` +
                `<td class="crm-nowrap-sm">${escapeHtml(t.date || '')}</td>` +
                `<td>${escapeHtml(fromAcc.name)} → <strong>${escapeHtml(toAcc.name)}</strong></td>` +
                `<td class="price-cell crm-text-right" style="color:#991b1b;">−${Number(t.fromAmount || 0).toFixed(2)} ${escapeHtml(fromAcc.currency)}</td>` +
                `<td class="price-cell crm-text-right" style="color:#065f46;">+${Number(t.toAmount || 0).toFixed(2)} ${escapeHtml(toAcc.currency)}</td>` +
                `<td class="crm-muted-sm">${escapeHtml(t.note || '—')}</td>` +
                `<td class="crm-text-right"><button type="button" class="btn btn-outline crm-btn-xs" style="color:#b91c1c;" onclick="deleteAccountTransfer(${t.id})">Удалить</button></td>` +
            `</tr>`;
        }).join('');

        root.innerHTML = tabsHtml +
            `<div style="display:flex; justify-content:flex-end; margin-bottom:10px;">` +
                `<button type="button" class="btn btn-outline crm-btn-xs" onclick="openEditBankAccountsModal()">⚙ Настроить счета и начальные остатки</button>` +
            `</div>` +
            `<div class="crm-fin-accounts-grid" style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-bottom:14px;">${cardsHtml}</div>` +
            `<div class="card">` +
                `<h3 style="margin:0 0 10px;">Переводы и обмены валюты между счетами</h3>` +
                `<div style="overflow-x:auto;"><table><thead><tr><th>Дата</th><th>Операция</th><th class="crm-text-right">Списано</th><th class="crm-text-right">Зачислено</th><th>Примечание</th><th class="crm-text-right">Действие</th></tr></thead>` +
                `<tbody>${trRows || '<tr><td colspan="6" class="crm-table-empty">Переводов и обменов валюты пока нет</td></tr>'}</tbody></table></div>` +
            `</div>`;
        return;
    }

    if (_finTab === 'expenses') {
        const now = Date.now();
        const minTs = _finFilters.periodDays > 0 ? (now - _finFilters.periodDays * 86400000) : 0;
        const qExp = String(_finFilters.search || '').trim().toLowerCase();
        // Build unified bank-account ledger: expenses/top-ups + client payments + supplier payments
        const combinedRows = expenses.map(e => ({ ...e, _src: 'exp' }));
        (orders || []).forEach(o => {
            if (!o || o.status === 'deleted') return;
            const linkedClient = (clients || []).find(c =>
                c && ((o.clientId && String(c.id) === String(o.clientId)) || (o.clientName && c.name === o.clientName))
            );
            const orderCurr = o.currency || (linkedClient && linkedClient.currency) || 'BYN';
            const _oLedPays = (Array.isArray(o.payments) && o.payments.length > 0) ? o.payments : (Array.isArray(o.paymentHistory) ? o.paymentHistory : []);
            if (_oLedPays.length > 0) {
                _oLedPays.forEach((p, idx) => {
                    const amt = Number(p.amount) || 0;
                    if (amt <= 0) return;
                    const curr = p.currency || orderCurr;
                    const aid = p.accountId || _finFindAccountIdByCurrency(accounts, curr);
                    combinedRows.push({
                        id: `ordpay_${o.id}_${idx}`,
                        _src: 'client_pay',
                        _delKind: 'ord_pay',
                        _delParentId: o.id,
                        _delIdx: idx,
                        kind: 'income',
                        date: p.date || o.date || '',
                        accountId: aid,
                        currency: curr,
                        category: 'От клиента',
                        payee: o.clientName || (linkedClient ? linkedClient.name : ''),
                        note: `Счёт № ${o.invoiceNum}${p.docNum ? ' • док. №' + p.docNum : ''}${p.note ? ' — ' + p.note : ''}`,
                        amount: amt
                    });
                });
            }
        });
        (clients || []).forEach(c => {
            if (!c) return;
            const currFallback = c.currency || 'BYN';
            if (Array.isArray(c.directPayments)) {
                c.directPayments.forEach((dp, idx) => {
                    const amt = Number(dp.amount) || 0;
                    if (amt <= 0) return;
                    const curr = dp.currency || currFallback;
                    const aid = dp.accountId || _finFindAccountIdByCurrency(accounts, curr);
                    combinedRows.push({
                        id: `clidp_${c.id}_${idx}`,
                        _src: 'client_pay',
                        _delKind: 'cli_dp',
                        _delParentId: c.id,
                        _delIdx: idx,
                        kind: 'income',
                        date: dp.date || '',
                        accountId: aid,
                        currency: curr,
                        category: 'От клиента',
                        payee: c.name || '',
                        note: `Аванс${dp.docNum ? ' • док. №' + dp.docNum : ''}${dp.note ? ' — ' + dp.note : ''}`,
                        amount: amt
                    });
                });
            }
        });
        (supplies || []).forEach(s => {
            if (!s) return;
            const currFallback = s.currency || 'EUR';
            const _sLedPays = (Array.isArray(s.payments) && s.payments.length > 0) ? s.payments : (Array.isArray(s.paymentHistory) ? s.paymentHistory : []);
            if (_sLedPays.length > 0) {
                _sLedPays.forEach((p, idx) => {
                    const amt = Number(p.amount) || 0;
                    if (amt <= 0) return;
                    const curr = p.currency || currFallback;
                    const aid = p.accountId || _finFindAccountIdByCurrency(accounts, curr);
                    combinedRows.push({
                        id: `suppay_${s.id}_${idx}`,
                        _src: 'sup_pay',
                        _delKind: 'sup_pay',
                        _delParentId: s.id,
                        _delIdx: idx,
                        kind: 'expense',
                        inCostPrice: true,
                        date: p.date || s.date || '',
                        accountId: aid,
                        currency: curr,
                        category: 'Поставщику',
                        payee: s.supplierName || '',
                        note: `Приход № ${s.docNum || s.id}${p.docNum ? ' • док. №' + p.docNum : ''}${p.note ? ' — ' + p.note : ''}`,
                        amount: amt
                    });
                });
            }
        });
        (suppliers || []).forEach(sp => {
            if (!sp) return;
            const currFallback = sp.currency || 'EUR';
            if (Array.isArray(sp.directPayments)) {
                sp.directPayments.forEach((dp, idx) => {
                    const amt = Number(dp.amount) || 0;
                    if (amt <= 0) return;
                    const curr = dp.currency || currFallback;
                    const aid = dp.accountId || _finFindAccountIdByCurrency(accounts, curr);
                    combinedRows.push({
                        id: `supdp_${sp.id}_${idx}`,
                        _src: 'sup_pay',
                        _delKind: 'sup_dp',
                        _delParentId: sp.id,
                        _delIdx: idx,
                        kind: 'expense',
                        inCostPrice: true,
                        date: dp.date || '',
                        accountId: aid,
                        currency: curr,
                        category: 'Поставщику',
                        payee: sp.name || '',
                        note: `Аванс поставщику${dp.docNum ? ' • док. №' + dp.docNum : ''}${dp.note ? ' — ' + dp.note : ''}`,
                        amount: amt
                    });
                });
            }
        });

        const filtered = combinedRows.filter(e => {
            if (_finFilters.accountId !== 'all' && e.accountId !== _finFilters.accountId) return false;
            if (_finFilters.category !== 'all' && e.category !== _finFilters.category) return false;
            if (minTs > 0) {
                const ts = _saParseRuDateTs(e.date, e.id > 1000000000000 ? e.id : 0);
                if (ts > 0 && ts < minTs) return false;
            }
            if (qExp) {
                const acc = accounts.find(a => a.id === e.accountId);
                const hay = [e.date, e.category, e.payee, e.note, e.amount, e.currency, acc ? acc.name : ''].join(' ').toLowerCase();
                if (!hay.includes(qExp)) return false;
            }
            return true;
        }).sort((a, b) => {
            const mode = _finFilters.sort || 'date_desc';
            if (mode === 'amount_desc') return _finToByn(b.amount, b.currency) - _finToByn(a.amount, a.currency);
            if (mode === 'amount_asc') return _finToByn(a.amount, a.currency) - _finToByn(b.amount, b.currency);
            const tsA = _saParseRuDateTs(a.date, 0) || (a.id > 1000000000000 ? a.id : 0);
            const tsB = _saParseRuDateTs(b.date, 0) || (b.id > 1000000000000 ? b.id : 0);
            if (tsA !== tsB) return mode === 'date_asc' ? (tsA - tsB) : (tsB - tsA);
            return mode === 'date_asc' ? ((a.id || 0) - (b.id || 0)) : ((b.id || 0) - (a.id || 0));
        });

        const totalBynEq = filtered.filter(e => e.kind !== 'income' && e._src !== 'sup_pay').reduce((sum, e) => sum + _finToByn(e.amount, e.currency), 0);
        const totalInCostByn = filtered.filter(e => e.kind !== 'income' && e._src !== 'sup_pay' && _finIsInCostPrice(e)).reduce((sum, e) => sum + _finToByn(e.amount, e.currency), 0);
        const totalOpexByn = totalBynEq - totalInCostByn;
        const totalIncomeByn = filtered.filter(e => e.kind === 'income').reduce((sum, e) => sum + _finToByn(e.amount, e.currency), 0);
        const catOpts = getFinanceExpenseCategories().map(c => `<option value="${escapeHtml(c)}" ${_finFilters.category === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('');
        const accOpts = accounts.map(a => `<option value="${a.id}" ${_finFilters.accountId === a.id ? 'selected' : ''}>${escapeHtml(a.name)} (${escapeHtml(a.currency)})</option>`).join('');

        const rowsHtml = filtered.map(e => {
            const acc = accounts.find(a => a.id === e.accountId) || { name: e.currency || '?', currency: e.currency || '' };
            const isInc = e.kind === 'income';
            const isCost = !isInc && _finIsInCostPrice(e);
            const isLinkedPay = e._src === 'client_pay' || e._src === 'sup_pay';
            const curCat = String(e.category || 'Прочее');
            const rowCats = getFinanceExpenseCategories();
            const catListForRow = rowCats.includes(curCat) ? rowCats : [curCat, ...rowCats];
            const rowCatOpts = catListForRow.map(c => `<option value="${escapeHtml(c)}" ${c === curCat ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('');
            const catBadge = e._src === 'client_pay'
                ? `<span class="badge badge-green">От клиента</span>`
                : (e._src === 'sup_pay'
                    ? `<span class="badge badge-yellow">Поставщику</span>`
                    : (isInc
                        ? `<span class="badge badge-green">Приход</span>`
                        : `<select onchange="updateExpenseCategory(${e.id}, this.value)" style="font-size:12px; padding:3px 6px; min-height:28px; min-width:130px; max-width:210px; border-radius:6px; border:1px solid ${isCost ? '#e7d5a8' : 'rgba(0,0,0,0.14)'}; background:${isCost ? '#fdf9ee' : '#fff'};">${rowCatOpts}</select>` +
                          (isCost
                              ? (_finIsTaxOrVatExpense(e)
                                  ? `<div style="font-size:10.5px; color:#b45309; font-weight:600; margin-top:2px;">НДС / таможня • в графике</div>`
                                  : `<div style="font-size:10.5px; color:#64748b; margin-top:2px;">не в P&L • справочно</div>`)
                              : '')));
            const toggleBtn = (isInc || isLinkedPay)
                ? ''
                : (isCost
                    ? `<button type="button" class="btn btn-outline crm-btn-xs" style="margin-right:4px;" title="Вернуть в расходы P&L" onclick="toggleExpenseInCostPrice(${e.id})">В P&L</button>`
                    : `<button type="button" class="btn btn-outline crm-btn-xs" style="margin-right:4px;" title="Не вычитать в чистой прибыли P&L (показывать справочно)" onclick="toggleExpenseInCostPrice(${e.id})">Не в P&L</button>`);
            const amtHtml = isInc
                ? `<td class="price-cell crm-text-right" style="color:#065f46; font-weight:700;">+${Number(e.amount || 0).toFixed(2)} ${escapeHtml(e.currency || acc.currency)}</td>`
                : `<td class="price-cell crm-text-right" style="color:#991b1b; font-weight:700;">−${Number(e.amount || 0).toFixed(2)} ${escapeHtml(e.currency || acc.currency)}</td>`;
            return `<tr>` +
                `<td class="crm-nowrap-sm">${escapeHtml(e.date || '')}</td>` +
                `<td>${catBadge}</td>` +
                `<td>${escapeHtml(acc.name)}</td>` +
                `<td>${escapeHtml(e.payee || '—')}</td>` +
                `<td class="crm-muted-sm">${escapeHtml(e.note || '—')}</td>` +
                amtHtml +
                `<td class="crm-text-right" style="white-space:nowrap;">${isLinkedPay ? `<button type="button" class="btn btn-outline crm-btn-xs" style="color:#b91c1c;" onclick="deleteLinkedFinancePayment('${e._delKind}', ${JSON.stringify(String(e._delParentId)).replace(/"/g, '&quot;')}, ${e._delIdx})">Удалить</button>` : `${toggleBtn}<button type="button" class="btn btn-outline crm-btn-xs" style="color:#b91c1c;" onclick="deleteExpenseItem(${e.id})">Удалить</button>`}</td>` +
            `</tr>`;
        }).join('');

        root.innerHTML = tabsHtml +
            `<div class="card">` +
                `<div class="mob-filter-host fin-exp-filter-host" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; width:100%; margin-bottom:10px;">` +
                    `<div class="mob-filter-top-row fin-exp-top-row" style="display:flex; gap:8px; align-items:center; flex:1 1 220px;">` +
                        `<input type="text" id="finExpSearchInput" placeholder="Поиск по расходам..." value="${escapeHtml(_finFilters.search || '')}" oninput="onFinanceExpenseSearch(this)" style="flex:1 1 auto; min-width:160px; min-height:36px; font-size:13px;">` +
                        `<button type="button" class="btn btn-outline mob-filter-toggle-btn fin-exp-filter-toggle" onclick="const b=this.closest('.fin-exp-filter-host').querySelector('.fin-exp-filter-body'); const o=b.classList.toggle('is-open'); this.setAttribute('aria-expanded',o?'true':'false'); this.querySelector('.mob-filter-arrow').textContent=o?'▴':'▾';" aria-expanded="false"><span>Фильтры</span> <span class="mob-filter-arrow">▾</span></button>` +
                    `</div>` +
                    `<div class="mob-filter-body fin-exp-filter-body" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">` +
                        `<select id="finPeriodSelect" onchange="onFinanceFilterChange()" style="width:120px; min-height:32px; font-size:12.5px;">` +
                            `<option value="0" ${_finFilters.periodDays === 0 ? 'selected' : ''}>Всё время</option>` +
                            `<option value="30" ${_finFilters.periodDays === 30 ? 'selected' : ''}>30 дней</option>` +
                            `<option value="90" ${_finFilters.periodDays === 90 ? 'selected' : ''}>90 дней</option>` +
                            `<option value="180" ${_finFilters.periodDays === 180 ? 'selected' : ''}>180 дней</option>` +
                            `<option value="365" ${_finFilters.periodDays === 365 ? 'selected' : ''}>365 дней</option>` +
                        `</select>` +
                        `<select id="finAccFilterSelect" onchange="onFinanceFilterChange()" style="width:165px; min-height:32px; font-size:12.5px;"><option value="all">Все счета</option>${accOpts}</select>` +
                        `<select id="finCatFilterSelect" onchange="onFinanceFilterChange()" style="width:195px; min-height:32px; font-size:12.5px;"><option value="all">Все категории</option>${catOpts}</select>` +
                        `<select id="finSortSelect" onchange="onFinanceFilterChange()" style="width:165px; min-height:32px; font-size:12.5px;">` +
                            `<option value="date_desc" ${(!_finFilters.sort || _finFilters.sort === 'date_desc') ? 'selected' : ''}>Сначала новые ↓</option>` +
                            `<option value="date_asc" ${_finFilters.sort === 'date_asc' ? 'selected' : ''}>Сначала старые ↑</option>` +
                            `<option value="amount_desc" ${_finFilters.sort === 'amount_desc' ? 'selected' : ''}>Сначала крупные ↓</option>` +
                            `<option value="amount_asc" ${_finFilters.sort === 'amount_asc' ? 'selected' : ''}>Сначала мелкие ↑</option>` +
                        `</select>` +
                        `<button type="button" class="btn btn-outline crm-reset-filter-btn" onclick="resetFinanceExpenseFilters()" style="white-space:nowrap;">↺ Сбросить фильтр</button>` +
                        `<button type="button" class="btn btn-outline crm-btn-xs" onclick="openManageExpenseCategoriesModal()" title="Добавить, переименовать или удалить категории расходов" style="white-space:nowrap;">+ Категория</button>` +
                    `</div>` +
                `</div>` +
                `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:8px 12px; background:#F7F5F3; border:1px solid rgba(0,0,0,0.06); border-radius:10px; margin-bottom:12px;">` +
                    `<span style="font-size:13px; color:#475569;">Расходы (~BYN): <strong style="color:#991b1b;">−${totalBynEq.toFixed(2)}${BYN_ICON}</strong>${totalInCostByn > 0 ? ` <span style="font-size:11.5px; color:#6F5145;">(в P&L: −${totalOpexByn.toFixed(2)}, не в P&L: −${totalInCostByn.toFixed(2)})</span>` : ''}${totalIncomeByn > 0 ? ` <span style="margin-left:8px;">Приход: <strong style="color:#065f46;">+${totalIncomeByn.toFixed(2)}${BYN_ICON}</strong></span>` : ''}</span>` +
                    `<button type="button" class="btn btn-outline crm-btn-xs" onclick="exportExpensesExcel()" style="white-space:nowrap; margin-left:auto;">📊 Excel</button>` +
                `</div>` +
                `<div style="overflow-x:auto;"><table><thead><tr><th>Дата</th><th>Категория</th><th>Счёт</th><th>Получатель</th><th>Примечание</th><th class="crm-text-right">Сумма</th><th class="crm-text-right">Действие</th></tr></thead>` +
                `<tbody>${rowsHtml || '<tr><td colspan="7" class="crm-table-empty">Расходов по выбранным фильтрам пока нет</td></tr>'}</tbody></table></div>` +
            `</div>`;
        return;
    }

    // Вкладка P&L (Прибыль и отчёты — весь период + помесячно)
    const monthlyList = computeMonthlyPnlData();
    const monthOpts = monthlyList.map(m => `<option value="${escapeHtml(m.key)}" ${_finSelectedMonth === m.key ? 'selected' : ''}>${escapeHtml(m.label)}</option>`).join('');

    const now = Date.now();
    const minTs = (_finSelectedMonth === 'all' && _finFilters.periodDays > 0) ? (now - _finFilters.periodDays * 86400000) : 0;
    const minKey = minTs > 0 ? _finTsToMonthKey(minTs) : '';

    let fOrders = 0, fRev = 0, fCost = 0, fOpex = 0, fInCost = 0;
    const catTotals = {};
    const costCatTotals = {};
    monthlyList.forEach(m => {
        if (_finSelectedMonth !== 'all' && m.key !== _finSelectedMonth) return;
        if (minKey && m.key < minKey) return;
        fOrders += m.ordersCount;
        fRev += m.rev;
        fCost += m.cost;
        fOpex += m.opex;
        fInCost += (m.inCostTotal || 0);
        Object.entries(m.catTotals).forEach(([cat, val]) => {
            catTotals[cat] = (catTotals[cat] || 0) + val;
        });
        Object.entries(m.costCatTotals || {}).forEach(([cat, val]) => {
            costCatTotals[cat] = (costCatTotals[cat] || 0) + val;
        });
    });
    const fGross = +(fRev - fCost).toFixed(2);
    const fGrossPct = fRev > 0 ? ((fGross / fRev) * 100) : 0;
    const netProfit = +(fGross - fOpex).toFixed(2);
    const netMarginPct = fRev > 0 ? ((netProfit / fRev) * 100) : 0;

    let tOrd = 0, tRev = 0, tCost = 0, tGross = 0, tOpex = 0, tNet = 0;
    const monthlyRowsHtml = monthlyList.map(m => {
        tOrd += m.ordersCount; tRev += m.rev; tCost += m.cost; tGross += m.gross; tOpex += m.opex; tNet += m.net;
        const isSel = _finSelectedMonth === m.key;
        const netCol = m.net > 0.009 ? '#065f46' : (m.net < -0.009 ? '#991b1b' : '#475569');
        const netBg = isSel ? 'background:#eff6ff;' : '';
        return `<tr style="cursor:pointer; ${netBg}" onclick="setFinanceSelectedMonth('${escapeHtml(m.key)}')" title="Нажмите, чтобы показать детали за ${escapeHtml(m.label)}">` +
            `<td><strong>${escapeHtml(m.label)}</strong>${isSel ? ' <span class="badge crm-badge-blue" style="font-size:10px;">выбран</span>' : ''}</td>` +
            `<td class="crm-text-center">${m.ordersCount}</td>` +
            `<td class="price-cell crm-text-right">${m.rev.toFixed(2)}${BYN_ICON}</td>` +
            `<td class="price-cell crm-text-right">${m.cost.toFixed(2)}${BYN_ICON}</td>` +
            `<td class="price-cell crm-text-right" style="color:${m.gross >= 0 ? '#1e40af' : '#991b1b'}; font-weight:600;">${m.gross >= 0 ? '+' : ''}${m.gross.toFixed(2)}${BYN_ICON} <span style="font-size:11px; color:#64748b;">(${m.grossPct.toFixed(1)}%)</span></td>` +
            `<td class="price-cell crm-text-right" style="color:#991b1b;">${m.opex > 0 ? '−' + m.opex.toFixed(2) + BYN_ICON : '0.00'}</td>` +
            `<td class="price-cell crm-text-right" style="color:${netCol}; font-weight:800;">${m.net > 0 ? '+' : ''}${m.net.toFixed(2)}${BYN_ICON} <span style="font-size:11px;">(${m.netPct.toFixed(1)}%)</span></td>` +
        `</tr>`;
    }).join('');
    const totalGrossPct = tRev > 0 ? ((tGross / tRev) * 100) : 0;
    const totalNetPct = tRev > 0 ? ((tNet / tRev) * 100) : 0;
    const totalNetCol = tNet >= 0 ? '#065f46' : '#991b1b';

    const catRows = Object.entries(catTotals).sort((a, b) => b[1] - a[1]).map(([cat, sum]) => {
        const pct = fOpex > 0 ? (sum / fOpex) * 100 : 0;
        return `<div style="margin-bottom:8px;">` +
            `<div style="display:flex; justify-content:space-between; font-size:12.5px; margin-bottom:3px;"><span>${escapeHtml(cat)}</span><strong>−${sum.toFixed(2)}${BYN_ICON} (${pct.toFixed(1)}%)</strong></div>` +
            `<div style="height:6px; background:#f1f5f9; border-radius:99px; overflow:hidden;"><div style="height:100%; width:${Math.min(100, pct).toFixed(1)}%; background:#ef4444;"></div></div>` +
        `</div>`;
    }).join('');

    const costCatRows = Object.entries(costCatTotals).sort((a, b) => b[1] - a[1]).map(([cat, sum]) => {
        const pct = fInCost > 0 ? (sum / fInCost) * 100 : 0;
        const barCol = cat === 'НДС и таможенные сборы' ? '#d97706' : '#64748b';
        return `<div style="margin-bottom:8px;">` +
            `<div style="display:flex; justify-content:space-between; font-size:12.5px; margin-bottom:3px;"><span>${escapeHtml(cat)}</span><strong>−${sum.toFixed(2)}${BYN_ICON} (${pct.toFixed(1)}%)</strong></div>` +
            `<div style="height:6px; background:#f1f5f9; border-radius:99px; overflow:hidden;"><div style="height:100%; width:${Math.min(100, pct).toFixed(1)}%; background:${barCol};"></div></div>` +
        `</div>`;
    }).join('');

    const periodTitle = _finSelectedMonth !== 'all' ? _finFormatMonthKey(_finSelectedMonth) : 'Выбранный период';
    root.innerHTML = tabsHtml +
        `<div class="card" style="margin-bottom:14px;">` +
            `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">` +
                `<h3 style="margin:0;">Отчёт о прибылях и убытках (P&L) — ${escapeHtml(periodTitle)}</h3>` +
                `<div class="mob-filter-host fin-exp-filter-host" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; width:100%;">` +
                    `<div class="mob-filter-top-row fin-exp-top-row" style="display:flex; gap:8px; align-items:center; flex:1 1 220px;">` +
                        `<input type="text" id="finPnlSearchInput" placeholder="Поиск по месяцу или году..." value="${escapeHtml(_finFilters.pnlSearch || '')}" oninput="onFinancePnlSearch(this)" style="flex:1 1 auto; min-width:150px; min-height:36px; font-size:13px;">` +
                        `<button type="button" class="btn btn-outline mob-filter-toggle-btn fin-exp-filter-toggle" onclick="const b=this.closest('.fin-exp-filter-host').querySelector('.fin-exp-filter-body'); const o=b.classList.toggle('is-open'); this.setAttribute('aria-expanded',o?'true':'false'); this.querySelector('.mob-filter-arrow').textContent=o?'▴':'▾';" aria-expanded="false"><span>Фильтры</span> <span class="mob-filter-arrow">▾</span></button>` +
                    `</div>` +
                    `<div class="mob-filter-body fin-exp-filter-body" style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">` +
                        `<select id="finMonthSelect" onchange="setFinanceSelectedMonth(this.value)" style="width:165px; min-height:32px; font-size:12.5px;">` +
                            `<option value="all" ${_finSelectedMonth === 'all' ? 'selected' : ''}>Все месяцы</option>${monthOpts}` +
                        `</select>` +
                        `<select id="finPeriodSelect" onchange="onFinanceFilterChange()" style="width:120px; min-height:32px; font-size:12.5px;">` +
                            `<option value="0" ${_finFilters.periodDays === 0 ? 'selected' : ''}>Всё время</option>` +
                            `<option value="30" ${_finFilters.periodDays === 30 ? 'selected' : ''}>30 дней</option>` +
                            `<option value="90" ${_finFilters.periodDays === 90 ? 'selected' : ''}>90 дней</option>` +
                            `<option value="180" ${_finFilters.periodDays === 180 ? 'selected' : ''}>180 дней</option>` +
                            `<option value="365" ${_finFilters.periodDays === 365 ? 'selected' : ''}>365 дней</option>` +
                        `</select>` +
                        `<button type="button" class="btn btn-outline crm-reset-filter-btn" onclick="resetFinancePnlFilters()" style="white-space:nowrap;">↺ Сбросить фильтр</button>` +
                    `</div>` +
                    `<button type="button" class="btn btn-success crm-btn-xs" onclick="exportMonthlyPnlExcel()" style="white-space:nowrap; margin-left:auto;">📊 Excel P&L</button>` +
                `</div>` +
            `</div>` +
            `<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:16px;" class="crm-fin-pnl-grid">` +
                `<div style="background:#f8fafd; border:1px solid #e2e8f0; border-radius:10px; padding:12px;"><div style="font-size:11px; color:#64748b; font-weight:600;">Выручка без НДС (${fOrders} отгр.)</div><div style="font-size:18px; font-weight:800; margin-top:3px;">${fRev.toFixed(2)}${BYN_ICON}</div></div>` +
                `<div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:10px; padding:12px;"><div style="font-size:11px; color:#2C2C2C; font-weight:600;">Валовая маржа</div><div style="font-size:18px; font-weight:800; color:#1e3a8a; margin-top:3px;">${fGross >= 0 ? '+' : ''}${fGross.toFixed(2)}${BYN_ICON} <span style="font-size:12px;">(${fGrossPct.toFixed(1)}%)</span></div></div>` +
                `<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:12px;"><div style="font-size:11px; color:#991b1b; font-weight:600;">Операционные расходы (~BYN)</div><div style="font-size:18px; font-weight:800; color:#991b1b; margin-top:3px;">−${fOpex.toFixed(2)}${BYN_ICON}</div></div>` +
                `<div style="background:${netProfit >= 0 ? '#f0fdf4' : '#fef2f2'}; border:1px solid ${netProfit >= 0 ? '#bbf7d0' : '#fecaca'}; border-radius:10px; padding:12px;"><div style="font-size:11px; color:${netProfit >= 0 ? '#166534' : '#991b1b'}; font-weight:600;">Чистая прибыль</div><div style="font-size:19px; font-weight:800; color:${netProfit >= 0 ? '#065f46' : '#991b1b'}; margin-top:3px;">${netProfit >= 0 ? '+' : ''}${netProfit.toFixed(2)}${BYN_ICON} <span style="font-size:12px;">(${netMarginPct.toFixed(1)}%)</span></div></div>` +
            `</div>` +
            `<div><h4 style="margin:0 0 10px; font-size:14px; color:#334155;">Структура операционных расходов</h4>${catRows || '<div style="font-size:13px; color:#64748b;">Расходов за выбранный период нет.</div>'}</div>` +
            (fInCost > 0
                ? `<div style="margin-top:16px; padding-top:14px; border-top:1px dashed #e2e8f0;"><div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; margin-bottom:10px;"><h4 style="margin:0; font-size:14px; color:#475569;">НДС, таможня и расходы в себестоимости <span style="font-size:11.5px; font-weight:400; color:#64748b;">(справочно — не вычитаются из прибыли повторно)</span></h4><strong style="font-size:13px; color:#92400e;">−${fInCost.toFixed(2)}${BYN_ICON}</strong></div>${costCatRows}</div>`
                : '') +
            (() => {
                const fxData = _computeCurrencyConversionDiffs(expenses);
                const fRows = fxData.rows.filter(r => (_finSelectedMonth === 'all' || r.monthKey === _finSelectedMonth) && (!minKey || r.monthKey >= minKey));
                if (!fRows.length) return '';
                const fDiff = +fRows.reduce((s, r) => s + r.diffByn, 0).toFixed(2);
                const dColor = fDiff > 0 ? '#991b1b' : '#065f46';
                const trs = fRows.map(r => `<tr>` +
                    `<td class="crm-nowrap-sm">${escapeHtml(r.date)}</td>` +
                    `<td>№${escapeHtml(r.docNum)}</td>` +
                    `<td class="crm-text-right">${r.bynAmount.toFixed(2)} BYN → ${r.fxAmount.toFixed(2)} ${escapeHtml(r.currency)}</td>` +
                    `<td class="crm-text-right">${r.bankRate.toFixed(4)}</td>` +
                    `<td class="crm-text-right">${r.refRate.toFixed(4)} <span style="font-size:10.5px; color:#64748b;">(${escapeHtml(r.refLabel)})</span></td>` +
                    `<td class="crm-text-right" style="color:${r.diffByn > 0 ? '#991b1b' : '#065f46'}; font-weight:600;">${r.diffByn > 0 ? '−' + r.diffByn.toFixed(2) : '+' + Math.abs(r.diffByn).toFixed(2)}${BYN_ICON}</td>` +
                `</tr>`).join('');
                return `<div style="margin-top:16px; padding-top:14px; border-top:1px dashed #e2e8f0;">` +
                    `<div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px; margin-bottom:8px;">` +
                        `<h4 style="margin:0; font-size:14px; color:#475569;">Курсовые разницы при покупке валюты <span style="font-size:11.5px; font-weight:400; color:#64748b;">(справочно: курс банка vs ближайший курс ГТД)</span></h4>` +
                        `<strong style="font-size:13px; color:${dColor};">${fDiff > 0 ? '−' + fDiff.toFixed(2) : '+' + Math.abs(fDiff).toFixed(2)}${BYN_ICON}</strong>` +
                    `</div>` +
                    `<div style="overflow-x:auto;"><table style="font-size:12px;"><thead><tr><th>Дата</th><th>Док.</th><th class="crm-text-right">Операция</th><th class="crm-text-right">Курс банка</th><th class="crm-text-right">Ориентир</th><th class="crm-text-right">Разница</th></tr></thead><tbody>${trs}</tbody></table></div>` +
                `</div>`;
            })() +
        `</div>` +
        `<div class="card">` +
            `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">` +
                `<h3 style="margin:0; font-size:15px;">Помесячная сводка прибыли (нажмите на месяц для деталей)</h3>` +
                `<span style="font-size:12px; color:#64748b;">Месяцев в учёте: <strong>${monthlyList.length}</strong></span>` +
            `</div>` +
            `<div style="overflow-x:auto;"><table>` +
                `<thead><tr><th>Месяц</th><th class="crm-text-center">Отгрузок</th><th class="crm-text-right">Выручка без НДС</th><th class="crm-text-right">Себестоимость</th><th class="crm-text-right">Валовая маржа</th><th class="crm-text-right">Опер. расходы</th><th class="crm-text-right">Чистая прибыль</th></tr></thead>` +
                `<tbody>${monthlyRowsHtml}</tbody>` +
                `<tfoot><tr style="background:#f8fafd; font-weight:700;"><td>ИТОГО ЗА ВЕСЬ ПЕРИОД</td><td class="crm-text-center">${tOrd}</td><td class="price-cell crm-text-right">${tRev.toFixed(2)}${BYN_ICON}</td><td class="price-cell crm-text-right">${tCost.toFixed(2)}${BYN_ICON}</td><td class="price-cell crm-text-right" style="color:#2C2C2C;">${tGross >= 0 ? '+' : ''}${tGross.toFixed(2)}${BYN_ICON} (${totalGrossPct.toFixed(1)}%)</td><td class="price-cell crm-text-right" style="color:#991b1b;">−${tOpex.toFixed(2)}${BYN_ICON}</td><td class="price-cell crm-text-right" style="color:${totalNetCol}; font-size:14px;">${tNet >= 0 ? '+' : ''}${tNet.toFixed(2)}${BYN_ICON} (${totalNetPct.toFixed(1)}%)</td></tr></tfoot>` +
            `</table></div>` +
        `</div>`;
}

function openEditBankAccountsModal() {
    const { accounts } = ensureFinanceState();
    let modal = document.getElementById('finAccountsModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'finAccountsModal';
        modal.className = 'modal';
        modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2000; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
        document.body.appendChild(modal);
    }
    const fields = accounts.map((a, i) =>
        `<div style="background:#f8fafd; border:1px solid #e2e8f0; border-radius:10px; padding:12px; margin-bottom:10px;">` +
            `<div style="font-weight:700; font-size:13px; margin-bottom:8px; color:#0f172a;">Счёт в ${escapeHtml(a.currency)}</div>` +
            `<div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">` +
                `<div><label style="font-size:11.5px; color:#64748b;">Название</label><input type="text" id="finAccName_${i}" value="${escapeHtml(a.name)}"></div>` +
                `<div><label style="font-size:11.5px; color:#64748b;">Начальный остаток (${escapeHtml(a.currency)})</label><input type="number" step="0.01" id="finAccOpen_${i}" value="${Number(a.openingBalance || 0)}"></div>` +
                `<div><label style="font-size:11.5px; color:#64748b;">Банк</label><input type="text" id="finAccBank_${i}" value="${escapeHtml(a.bank || '')}" placeholder="Например, Альфа-Банк"></div>` +
                `<div><label style="font-size:11.5px; color:#64748b;">Номер счёта / IBAN</label><input type="text" id="finAccNum_${i}" value="${escapeHtml(a.accountNum || '')}" placeholder="BY..."></div>` +
            `</div>` +
        `</div>`
    ).join('');
    modal.innerHTML =
        `<div class="modal-content" style="background:#fff; border-radius:16px; max-width:680px; width:94vw; padding:22px 24px; max-height:90vh; overflow-y:auto;">` +
            `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;"><h3 style="margin:0;">⚙ Настройка расчётных счетов</h3><button type="button" class="btn btn-outline crm-btn-xs" onclick="document.getElementById('finAccountsModal').style.display='none'">✕</button></div>` +
            fields +
            `<div style="display:flex; justify-content:flex-end; gap:8px; margin-top:12px;">` +
                `<button type="button" class="btn btn-outline" onclick="document.getElementById('finAccountsModal').style.display='none'">Отмена</button>` +
                `<button type="button" class="btn btn-success" onclick="saveEditBankAccountsModal()">Сохранить</button>` +
            `</div>` +
        `</div>`;
    modal.style.display = 'flex';
}

function saveEditBankAccountsModal() {
    const { accounts } = ensureFinanceState();
    accounts.forEach((a, i) => {
        a.name = (document.getElementById(`finAccName_${i}`)?.value || a.name).trim();
        a.bank = (document.getElementById(`finAccBank_${i}`)?.value || '').trim();
        a.accountNum = (document.getElementById(`finAccNum_${i}`)?.value || '').trim();
        a.openingBalance = parseFloat(String(document.getElementById(`finAccOpen_${i}`)?.value || '0').replace(',', '.')) || 0;
    });
    saveFinanceAccounts(accounts);
    if (typeof settings === 'object' && settings) {
        accounts.forEach(a => {
            const c = String(a.currency || '').toUpperCase();
            if (c === 'BYN') settings.bankAccount = a.accountNum || '';
            else if (c === 'EUR') settings.bankAccountEUR = a.accountNum || '';
            else if (c === 'RUB') settings.bankAccountRUB = a.accountNum || '';
        });
        safeStorageSet('b2b_settings', settings);
        if (document.getElementById('adminBankAccount')) document.getElementById('adminBankAccount').value = settings.bankAccount || '';
        if (document.getElementById('adminBankAccountEUR')) document.getElementById('adminBankAccountEUR').value = settings.bankAccountEUR || '';
        if (document.getElementById('adminBankAccountRUB')) document.getElementById('adminBankAccountRUB').value = settings.bankAccountRUB || '';
    }
    document.getElementById('finAccountsModal').style.display = 'none';
    renderAdminFinancePage();
}

function _onFinExpKindChange() {
    const kind = document.getElementById('finExpKind')?.value || 'expense';
    const isInc = kind === 'income';
    const titleEl = document.getElementById('finExpModalTitle');
    const accLbl = document.getElementById('finExpAccLbl');
    const catWrap = document.getElementById('finExpCatWrap');
    const hintEl = document.getElementById('finExpCostHint');
    const saveBtn = document.getElementById('finExpSaveBtn');
    const payeeLbl = document.getElementById('finExpPayeeLbl');
    if (titleEl) titleEl.textContent = isInc ? '➕ Новый приход (пополнение)' : '➖ Новый расход';
    if (accLbl) accLbl.textContent = isInc ? 'Счёт зачисления *' : 'Счёт списания *';
    if (catWrap) catWrap.style.display = isInc ? 'none' : '';
    if (hintEl) hintEl.style.display = isInc ? 'none' : '';
    if (payeeLbl) payeeLbl.textContent = isInc ? 'От кого / источник' : 'Получатель / контрагент';
    if (saveBtn) saveBtn.textContent = isInc ? 'Сохранить приход (+)' : 'Сохранить расход (−)';
}
function openAddExpenseModal() {
    const { accounts } = ensureFinanceState();
    let modal = document.getElementById('finExpenseModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'finExpenseModal';
        modal.className = 'modal';
        modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2000; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
        document.body.appendChild(modal);
    }
    const todayStr = new Date().toLocaleDateString('ru-RU');
    const accOpts = accounts.map(a => `<option value="${a.id}">${escapeHtml(a.name)} (${escapeHtml(a.currency)})</option>`).join('');
    const catOpts = getFinanceExpenseCategories().map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    modal.innerHTML =
        `<div class="modal-content" style="background:#fff; border-radius:16px; max-width:560px; width:94vw; padding:22px 24px;">` +
            `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;"><h3 id="finExpModalTitle" style="margin:0;">➖ Новый расход</h3><button type="button" class="btn btn-outline crm-btn-xs" onclick="document.getElementById('finExpenseModal').style.display='none'">✕</button></div>` +
            `<div style="margin-bottom:12px;">` +
                `<label style="font-size:12px; font-weight:600;">Тип операции *</label>` +
                `<select id="finExpKind" onchange="_onFinExpKindChange()" style="font-weight:700;">` +
                    `<option value="expense">− Расход (списание со счёта)</option>` +
                    `<option value="income">+ Приход (пополнение счёта)</option>` +
                `</select>` +
            `</div>` +
            `<div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">` +
                `<div><label style="font-size:12px; font-weight:600;">Дата *</label><input type="date" id="finExpDate" value="${_todayIsoDate()}"></div>` +
                `<div><label id="finExpAccLbl" style="font-size:12px; font-weight:600;">Счёт списания *</label><select id="finExpAcc">${accOpts}</select></div>` +
                `<div id="finExpCatWrap"><div style="display:flex; justify-content:space-between; align-items:center;"><label style="font-size:12px; font-weight:600; margin:0;">Категория *</label><button type="button" onclick="openManageExpenseCategoriesModal()" style="background:none; border:none; color:#6F5145; font-size:11.5px; font-weight:600; cursor:pointer; padding:0;">+ Категория</button></div><select id="finExpCat" style="margin-top:4px;">${catOpts}</select></div>` +
                `<div><label style="font-size:12px; font-weight:600;">Сумма *</label><input type="text" inputmode="decimal" id="finExpAmount" placeholder="0.00"></div>` +
            `</div>` +
            `<div style="margin-bottom:12px;"><label id="finExpPayeeLbl" style="font-size:12px; font-weight:600;">Получатель / контрагент</label><input type="text" id="finExpPayee" placeholder="Например, Арендодатель / Белтелеком"></div>` +
            `<div style="margin-bottom:12px;"><label style="font-size:12px; font-weight:600;">Примечание</label><input type="text" id="finExpNote" placeholder="Комментарий к платежу"></div>` +
            `<div id="finExpCostHint" style="font-size:11.5px; color:#6F5145; background:#F7F5F3; border-radius:8px; padding:8px 10px; margin-bottom:14px;">Если платёж уже внесён в приход (таможня, брокер, доставка партии), выберите категорию <strong>«В себестоимость (поставка)»</strong> — деньги спишутся со счёта, но не задвоятся в P&L.</div>` +
            `<div style="display:flex; justify-content:flex-end; gap:8px;">` +
                `<button type="button" class="btn btn-outline" onclick="document.getElementById('finExpenseModal').style.display='none'">Отмена</button>` +
                `<button type="button" id="finExpSaveBtn" class="btn btn-success" onclick="submitAddExpenseModal()">Сохранить расход (−)</button>` +
            `</div>` +
        `</div>`;
    modal.style.display = 'flex';
}

async function confirmFinanceNegativeBalance(accountId, amount, actionLabel) {
    if (!accountId || !(Number(amount) > 0)) return true;
    const balances = computeFinanceAccountBalances();
    if (!Array.isArray(balances)) return true;
    const b = balances.find(x => x.id === accountId);
    if (!b) return true;
    const after = +(Number(b.current || 0) - Number(amount || 0)).toFixed(2);
    if (after < -0.009) {
        return await showConfirm(
            `На счёте «${b.name}» сейчас ${Number(b.current || 0).toFixed(2)} ${b.currency}. После операции «${actionLabel}» на ${Number(amount).toFixed(2)} ${b.currency} остаток уйдёт в минус: ${after.toFixed(2)} ${b.currency}. Продолжить?`,
            'Недостаточно средств на счёте',
            '⚠️',
            'Продолжить'
        );
    }
    return true;
}

async function submitAddExpenseModal() {
    const { accounts, expenses } = ensureFinanceState();
    const kind = document.getElementById('finExpKind')?.value === 'income' ? 'income' : 'expense';
    const isInc = kind === 'income';
    const accId = document.getElementById('finExpAcc')?.value || accounts[0].id;
    const acc = accounts.find(a => a.id === accId) || accounts[0];
    const amt = parseFloat(String(document.getElementById('finExpAmount')?.value || '').replace(/\s+/g, '').replace(',', '.')) || 0;
    if (amt <= 0) {
        showNotice('Укажите корректную сумму больше 0.', 'Ошибка', '⚠️');
        return;
    }
    if (!isInc) {
        const okBal = await confirmFinanceNegativeBalance(acc.id, amt, 'Новый расход');
        if (!okBal) return;
    }
    const cat = isInc ? 'Пополнение счёта' : (document.getElementById('finExpCat')?.value || 'Прочее');
    expenses.push({
        id: Date.now(),
        kind: kind,
        date: _anyDateToRu(document.getElementById('finExpDate')?.value) || new Date().toLocaleDateString('ru-RU'),
        accountId: acc.id,
        currency: acc.currency,
        category: cat,
        inCostPrice: isInc || cat === _FIN_COST_CATEGORY,
        amount: +amt.toFixed(2),
        payee: (document.getElementById('finExpPayee')?.value || '').trim(),
        note: (document.getElementById('finExpNote')?.value || '').trim()
    });
    saveFinanceExpenses(expenses);
    document.getElementById('finExpenseModal').style.display = 'none';
    _finTab = 'expenses';
    renderAdminFinancePage();
}

function updateExpenseCategory(id, newCat) {
    const { expenses } = ensureFinanceState();
    const item = expenses.find(e => e && e.id === id);
    if (!item || item.kind === 'income') return;
    const cat = String(newCat || 'Прочее').trim() || 'Прочее';
    item.category = cat;
    item.inCostPrice = (cat === _FIN_COST_CATEGORY);
    saveFinanceExpenses(expenses);
    renderAdminFinancePage();
}

function toggleExpenseInCostPrice(id) {
    const { expenses } = ensureFinanceState();
    const item = expenses.find(e => e && e.id === id);
    if (!item) return;
    const nowInCost = !_finIsInCostPrice(item);
    item.inCostPrice = nowInCost;
    if (nowInCost) {
        if (item.category !== _FIN_COST_CATEGORY) {
            item.prevCategory = item.category || 'Прочее';
            item.category = _FIN_COST_CATEGORY;
        }
    } else if (item.category === _FIN_COST_CATEGORY) {
        item.category = item.prevCategory || 'Доставка / логистика (общая)';
    }
    saveFinanceExpenses(expenses);
    renderAdminFinancePage();
}

async function deleteLinkedFinancePayment(kind, parentId, payIdx) {
    const pass = await showPrompt('Для удаления оплаты введите пароль администратора:', 'Удаление оплаты', 'password', 'Введите пароль администратора');
    if (pass === null) return;
    if (!(await isValidAdminPass(pass))) {
        showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
        return;
    }
    if (kind === 'ord_pay') {
        const order = (orders || []).find(o => o && String(o.id) === String(parentId));
        if (!order) return;
        const arr = (Array.isArray(order.payments) && order.payments.length > 0) ? order.payments : order.paymentHistory;
        if (!Array.isArray(arr) || !arr[payIdx]) return;
        arr.splice(payIdx, 1);
        const sumPaid = +arr.reduce((s, p) => s + (Number(p.amount) || 0), 0).toFixed(2);
        order.paidAmount = sumPaid;
        if (sumPaid + 0.009 < (Number(order.totalWithVat) || 0) && order.status === 'paid') {
            order.status = order.isShipped ? 'shipped' : 'reserved';
        }
        safeStorageSet('b2b_orders', orders);
        const cl = typeof findClientForOrder === 'function' ? findClientForOrder(order) : null;
        if (cl && typeof syncClientBalance === 'function') { syncClientBalance(cl); safeStorageSet('b2b_clients', clients); }
    } else if (kind === 'cli_dp') {
        const c = (clients || []).find(x => x && String(x.id) === String(parentId));
        if (!c || !Array.isArray(c.directPayments) || !c.directPayments[payIdx]) return;
        c.directPayments.splice(payIdx, 1);
        if (typeof syncClientBalance === 'function') syncClientBalance(c);
        safeStorageSet('b2b_clients', clients);
    } else if (kind === 'sup_pay') {
        const sup = (supplies || []).find(s => s && String(s.id) === String(parentId));
        if (!sup) return;
        const arr = (Array.isArray(sup.payments) && sup.payments.length > 0) ? sup.payments : sup.paymentHistory;
        if (!Array.isArray(arr) || !arr[payIdx]) return;
        arr.splice(payIdx, 1);
        sup.paidAmount = +arr.reduce((s, p) => s + (Number(p.amount) || 0), 0).toFixed(2);
        safeStorageSet('b2b_supplies', supplies);
    } else if (kind === 'sup_dp') {
        const sp = (suppliers || []).find(x => x && String(x.id) === String(parentId));
        if (!sp || !Array.isArray(sp.directPayments) || !sp.directPayments[payIdx]) return;
        sp.directPayments.splice(payIdx, 1);
        safeStorageSet('b2b_suppliers', suppliers);
    }
    if (typeof renderOrdersTable === 'function') renderOrdersTable();
    if (typeof renderClientsTable === 'function') renderClientsTable();
    if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
    if (typeof renderSuppliersTable === 'function') renderSuppliersTable();
    if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
    renderAdminFinancePage();
}

async function deleteExpenseItem(id) {
    const pass = await showPrompt('Для удаления записи о расходе введите пароль администратора:', 'Удаление расхода', 'password', 'Введите пароль администратора');
    if (pass === null) return;
    if (!(await isValidAdminPass(pass))) {
        showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
        return;
    }
    const { expenses } = ensureFinanceState();
    saveFinanceExpenses(expenses.filter(e => e.id !== id));
    renderAdminFinancePage();
}

async function deleteAccountTransfer(id) {
    const pass = await showPrompt('Для удаления операции перевода / обмена введите пароль администратора:', 'Удаление операции', 'password', 'Введите пароль администратора');
    if (pass === null) return;
    if (!(await isValidAdminPass(pass))) {
        showNotice('Неверный пароль администратора!', 'Ошибка доступа', '🔒');
        return;
    }
    const { transfers } = ensureFinanceState();
    saveFinanceTransfers(transfers.filter(t => t.id !== id));
    renderAdminFinancePage();
}


let _finStatementDraft = [];

function _finGuessExpenseCategory(payee, note) {
    return 'Прочее';
}

function _finIsCurrencyExchange(note) {
    const t = String(note || '').toLowerCase();
    return t.includes('покупкой валюты') || t.includes('покупка валюты') || t.includes('продаж') && t.includes('валюты') || t.includes('конверси');
}

async function _extractDocxDocumentXml(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const dv = new DataView(arrayBuffer);
    // Locate End of Central Directory (EOCD) signature 0x06054b50
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
        if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd === -1) throw new Error('Файл не является корректным архивом DOCX');
    const cdOffset = dv.getUint32(eocd + 16, true);
    const cdCount = dv.getUint16(eocd + 10, true);
    const dec = new TextDecoder('utf-8');
    let ptr = cdOffset;
    for (let i = 0; i < cdCount; i++) {
        if (dv.getUint32(ptr, true) !== 0x02014b50) break;
        const method = dv.getUint16(ptr + 10, true);
        const compSize = dv.getUint32(ptr + 20, true);
        const nameLen = dv.getUint16(ptr + 28, true);
        const extraLen = dv.getUint16(ptr + 30, true);
        const commentLen = dv.getUint16(ptr + 32, true);
        const localOffset = dv.getUint32(ptr + 42, true);
        const name = dec.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
        ptr += 46 + nameLen + extraLen + commentLen;
        if (name === 'word/document.xml') {
            const lhNameLen = dv.getUint16(localOffset + 26, true);
            const lhExtraLen = dv.getUint16(localOffset + 28, true);
            const dataStart = localOffset + 30 + lhNameLen + lhExtraLen;
            const compData = bytes.subarray(dataStart, dataStart + compSize);
            if (method === 0) return dec.decode(compData);
            if (method === 8) {
                if (typeof DecompressionStream !== 'function') {
                    throw new Error('Ваш браузер не поддерживает распаковку DOCX. Сохраните выписку в Excel (.xlsx) или обновите браузер.');
                }
                const ds = new DecompressionStream('deflate-raw');
                const writer = ds.writable.getWriter();
                writer.write(compData);
                writer.close();
                const res = await new Response(ds.readable).arrayBuffer();
                return dec.decode(new Uint8Array(res));
            }
            throw new Error('Неподдерживаемый метод сжатия в DOCX');
        }
    }
    throw new Error('Внутри DOCX не найден word/document.xml');
}

function _parseDocxStatementXml(xmlStr) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlStr, 'application/xml');
    const getLocal = (el, tag) => Array.from(el.children || []).filter(c => c.localName === tag);
    const getParasText = (cell) => getLocal(cell, 'p').map(p => {
        const texts = [];
        const walk = (node) => {
            if (node.localName === 't' && node.textContent) texts.push(node.textContent);
            else if (node.localName === 'br') texts.push(' ');
            else if (node.children) Array.from(node.children).forEach(walk);
        };
        walk(p);
        return texts.join('').replace(/\s+/g, ' ').trim();
    }).filter(Boolean);

    // Detect account currency from full text (933=BYN, 978=EUR, 643=RUB)
    const fullText = (doc.documentElement.textContent || '').replace(/\s+/g, ' ');
    let detectedCurr = '';
    const currMatch = fullText.match(/Счет клиента\s+[A-Z0-9\s]+?\b(933|978|643)\b/i);
    if (currMatch) {
        if (currMatch[1] === '933') detectedCurr = 'BYN';
        else if (currMatch[1] === '978') detectedCurr = 'EUR';
        else if (currMatch[1] === '643') detectedCurr = 'RUB';
    }

    const parseMoney = (s) => {
        const cleaned = String(s || '').replace(/\s+/g, '').replace(/[^\d,.\-]/g, '').replace(',', '.');
        const n = parseFloat(cleaned);
        return Number.isFinite(n) ? n : 0;
    };

    const tables = Array.from(doc.getElementsByTagName('*')).filter(el => el.localName === 'tbl');
    let opsTable = null;
    for (const tbl of tables) {
        const txt = (tbl.textContent || '').toLowerCase();
        if (txt.includes('дебет') && txt.includes('кредит') && (txt.includes('дата') || txt.includes('корреспондент'))) {
            opsTable = tbl;
            break;
        }
    }
    if (!opsTable) throw new Error('Не найдена таблица операций (с колонками «Дата», «Дебет», «Кредит»).');

    const rows = getLocal(opsTable, 'tr');
    const items = [];
    for (let i = 0; i < rows.length; i++) {
        const cells = getLocal(rows[i], 'tc');
        if (cells.length >= 6) {
            const c0 = getParasText(cells[0]).join(' ');
            const dateMatch = c0.match(/\d{2}\.\d{2}\.\d{4}/);
            if (!dateMatch) continue;
            const dateOnly = dateMatch[0];
            const docNum = cells[1] ? getParasText(cells[1]).join(' ').trim() : '';
            if (/сальдо|обороты/i.test(docNum) || /сальдо|обороты/i.test(c0)) continue;
            const isFx9Col = cells.length >= 9;
            const debit = parseMoney(getParasText(cells[isFx9Col ? 5 : cells.length - 2]).join(' '));
            const credit = parseMoney(getParasText(cells[isFx9Col ? 6 : cells.length - 1]).join(' '));
            if (debit < 0.01 && credit < 0.01) continue;

            // Next 1-cell row holds counterparty + payment description
            let payee = '', note = '';
            if (i + 1 < rows.length) {
                const nextCells = getLocal(rows[i + 1], 'tc');
                if (nextCells.length === 1) {
                    const lines = getParasText(nextCells[0]);
                    if (lines.length >= 1) payee = lines[0];
                    if (lines.length >= 2) note = lines.slice(1).join(' ');
                    i++;
                }
            }
            const isDebit = debit > 0.009;
            const isFx = isDebit && _finIsCurrencyExchange(note);
            const amount = +(isDebit ? debit : credit).toFixed(2);
            const kind = isFx ? 'fx' : (isDebit ? 'expense' : 'income');
            items.push({
                checked: isDebit && !isFx,
                kind,
                date: dateOnly,
                docNum,
                amount,
                payee,
                note,
                category: isDebit ? _finGuessExpenseCategory(payee, note) : 'Прочее'
            });
        }
    }
    return { items, detectedCurr };
}

function openBankStatementImportModal() {
    const { accounts } = ensureFinanceState();
    _finStatementDraft = [];
    let modal = document.getElementById('finStatementModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'finStatementModal';
        modal.className = 'modal';
        modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:2050; background:rgba(15,23,42,0.52); backdrop-filter:blur(2px); align-items:center; justify-content:center; padding:16px;';
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
        document.body.appendChild(modal);
    }
    const accOpts = accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${escapeHtml(a.currency)})</option>`).join('');
    modal.innerHTML =
        `<div class="modal-content" style="background:#fff; border-radius:12px; max-width:920px; width:96vw; padding:22px 24px; max-height:90vh; overflow-y:auto;">` +
            `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">` +
                `<h3 style="margin:0;">📥 Импорт банковской выписки (DOCX / Excel / CSV)</h3>` +
                `<button type="button" class="btn btn-outline crm-btn-xs" onclick="document.getElementById('finStatementModal').style.display='none'">✕</button>` +
            `</div>` +
            `<div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">` +
                `<div><label style="font-size:12px; font-weight:600;">Расчётный счёт *</label><select id="finStmtAccount" onchange="_finRecomputeStmtDuplicates(); renderBankStatementPreview();">${accOpts}</select></div>` +
                `<div><label style="font-size:12px; font-weight:600;">Файл выписки (.docx / .xlsx / .xls / .csv) *</label><input type="file" id="finStmtFile" accept=".docx,.xlsx,.xls,.csv" onchange="handleBankStatementFile(event)" style="padding:6px 8px;"></div>` +
            `</div>` +
            `<div style="font-size:12px; color:#767676; margin-bottom:10px;">Поддерживается выписка <b>БНБ-Банка (.docx)</b> и таблицы <b>Excel / CSV</b>. Списания (расходы) отмечаются автоматически, поступления и обмены валют — сняты, чтобы не попасть в расходы случайно.</div>` +
            `<div id="finStmtPreview" style="border:1px solid rgba(0,0,0,0.08); border-radius:8px; padding:14px; text-align:center; color:#767676; font-size:13px;">Выберите файл выписки для предпросмотра.</div>` +
            `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:14px; flex-wrap:wrap;">` +
                `<span id="finStmtCount" style="font-size:12.5px; color:#666;"></span>` +
                `<div style="display:flex; gap:8px;">` +
                    `<button type="button" class="btn btn-outline" onclick="document.getElementById('finStatementModal').style.display='none'">Отмена</button>` +
                    `<button type="button" class="btn btn-success" id="finStmtImportBtn" disabled onclick="commitBankStatementImport()">Импортировать расходы</button>` +
                `</div>` +
            `</div>` +
        `</div>`;
    modal.style.display = 'flex';
}

async function handleBankStatementFile(ev) {
    const file = ev && ev.target && ev.target.files ? ev.target.files[0] : null;
    if (!file) return;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const box = document.getElementById('finStmtPreview');
    if (box) { box.style.padding = '14px'; box.style.textAlign = 'center'; box.innerHTML = 'Разбор файла выписки…'; }

    if (ext === 'docx') {
        try {
            const buf = await file.arrayBuffer();
            const xmlStr = await _extractDocxDocumentXml(buf);
            const { items, detectedCurr } = _parseDocxStatementXml(xmlStr);
            if (detectedCurr) {
                const { accounts } = ensureFinanceState();
                const matchAcc = accounts.find(a => String(a.currency || '').toUpperCase() === detectedCurr);
                const accSel = document.getElementById('finStmtAccount');
                if (matchAcc && accSel) accSel.value = matchAcc.id;
            }
            items.sort((a, b) => (_saParseRuDateTs(b.date, 0) || 0) - (_saParseRuDateTs(a.date, 0) || 0));
            _finStatementDraft = items;
            _finRecomputeStmtDuplicates();
            renderBankStatementPreview();
        } catch (err) {
            if (box) box.innerHTML = 'Не удалось разобрать DOCX.';
            showNotice('Ошибка чтения DOCX-выписки: ' + (err && err.message ? err.message : err), 'Ошибка разбора выписки', '⚠️');
        }
        return;
    }

    if (!requireXlsx()) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const wb = XLSX.read(data, { type: 'array' });
            const ws = wb.Sheets[wb.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
            if (!rows || rows.length < 2) {
                showNotice('В файле выписки недостаточно строк.', 'Пустой файл', '⚠️');
                return;
            }
            let hdrIdx = 0;
            let colDate = -1, colAmt = -1, colDebit = -1, colCredit = -1, colPayee = -1, colNote = -1;
            for (let r = 0; r < Math.min(rows.length, 20); r++) {
                const line = rows[r].map(c => String(c || '').toLowerCase().trim());
                const d = line.findIndex(c => c.includes('дата') || c === 'date');
                const db = line.findIndex(c => c.includes('дебет') || c.includes('списан') || c.includes('расход') || c === 'debit');
                const cr = line.findIndex(c => c.includes('кредит') || c.includes('зачисл') || c.includes('приход') || c === 'credit');
                const am = line.findIndex(c => c.includes('сумма') || c === 'amount' || c === 'sum');
                const py = line.findIndex(c => c.includes('получат') || c.includes('контрагент') || c.includes('correspondent') || c.includes('payee'));
                const nt = line.findIndex(c => c.includes('назначен') || c.includes('описан') || c.includes('примеч') || c.includes('детал') || c.includes('comment'));
                if (d !== -1 && (db !== -1 || am !== -1)) {
                    hdrIdx = r; colDate = d; colDebit = db; colCredit = cr; colAmt = am; colPayee = py; colNote = nt;
                    break;
                }
            }
            if (colDate === -1 && colAmt === -1 && colDebit === -1) {
                if (box) box.innerHTML = 'Формат не распознан.';
                showNotice('Не удалось определить колонки выписки («Дата», «Сумма» или «Дебет»). Проверьте заголовки в файле.', 'Формат не распознан', '⚠️');
                return;
            }
            const parsed = [];
            for (let i = hdrIdx + 1; i < rows.length; i++) {
                const row = rows[i];
                if (!row || row.every(c => !String(c || '').trim())) continue;
                const parseNum = (v) => parseFloat(String(v || '').replace(/\s+/g, '').replace(/[^\d,.\-]/g, '').replace(',', '.')) || 0;
                const dbNum = colDebit !== -1 ? parseNum(row[colDebit]) : 0;
                const crNum = colCredit !== -1 ? parseNum(row[colCredit]) : 0;
                const amNum = colAmt !== -1 ? parseNum(row[colAmt]) : 0;
                let amount = 0, isDebit = false;
                if (colDebit !== -1 && (Math.abs(dbNum) >= 0.01 || Math.abs(crNum) >= 0.01)) {
                    if (Math.abs(dbNum) >= 0.01) { amount = Math.abs(dbNum); isDebit = true; }
                    else { amount = Math.abs(crNum); isDebit = false; }
                } else if (Math.abs(amNum) >= 0.01) {
                    amount = Math.abs(amNum); isDebit = amNum < 0;
                } else {
                    continue;
                }
                const dateVal = colDate !== -1 ? String(row[colDate] || '').trim() : new Date().toLocaleDateString('ru-RU');
                const payeeVal = colPayee !== -1 ? String(row[colPayee] || '').trim() : '';
                const noteVal = colNote !== -1 ? String(row[colNote] || '').trim() : '';
                const isFx = isDebit && _finIsCurrencyExchange(noteVal);
                parsed.push({
                    checked: isDebit && !isFx,
                    kind: isFx ? 'fx' : (isDebit ? 'expense' : 'income'),
                    date: dateVal || new Date().toLocaleDateString('ru-RU'),
                    docNum: '',
                    amount: +amount.toFixed(2),
                    payee: payeeVal,
                    note: noteVal,
                    category: isDebit ? _finGuessExpenseCategory(payeeVal, noteVal) : 'Прочее'
                });
            }
            parsed.sort((a, b) => (_saParseRuDateTs(b.date, 0) || 0) - (_saParseRuDateTs(a.date, 0) || 0));
            _finStatementDraft = parsed;
            _finRecomputeStmtDuplicates();
            renderBankStatementPreview();
        } catch (err) {
            if (box) box.innerHTML = 'Ошибка чтения файла.';
            showNotice('Ошибка чтения файла выписки: ' + (err && err.message ? err.message : err), 'Ошибка', '⚠️');
        }
    };
    reader.readAsArrayBuffer(file);
}

function _finIsStmtRowDuplicate(row, accId, existingExpenses) {
    if (!row || !accId) return false;
    const rDate = String(row.date || '').trim();
    const rAmt = Number(row.amount) || 0;
    const rDoc = String(row.docNum || '').trim();
    const rPayee = String(row.payee || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const matchEntry = (eDate, eAmt, eDoc, eNote, ePayee, eAccId, requireAccMatch) => {
        if (requireAccMatch && eAccId && String(eAccId) !== String(accId)) return false;
        if (String(eDate || '').trim() !== rDate) return false;
        if (Math.abs((Number(eAmt) || 0) - rAmt) >= 0.01) return false;
        const dStr = String(eDoc || '').trim();
        const nStr = String(eNote || '');
        if (rDoc && ((dStr && dStr === rDoc) || nStr.includes(`№${rDoc}:`) || nStr.includes(`№${rDoc} `) || nStr.includes(`№${rDoc}—`) || nStr.endsWith(`№${rDoc}`))) return true;
        const pStr = String(ePayee || '').toLowerCase().replace(/\s+/g, ' ').trim();
        if (rPayee && pStr && (pStr === rPayee || (rPayee.length >= 4 && pStr.includes(rPayee.slice(0, 18))) || (pStr.length >= 4 && rPayee.includes(pStr.slice(0, 18))))) return true;
        if (!rDoc && !rPayee) return true;
        return false;
    };
    if (Array.isArray(existingExpenses) && existingExpenses.some(e =>
        matchEntry(e.date, e.amount, e.docNum, e.note, e.payee, e.accountId, true) && String(e.accountId || '') === String(accId)
    )) return true;
    const checkLinked = (arr, getPays, getPayee, kindWanted) => {
        if (row.kind && row.kind !== kindWanted) return false;
        return (arr || []).some(parent => {
            if (!parent || parent.status === 'deleted') return false;
            const pays = getPays(parent);
            if (!Array.isArray(pays) || !pays.length) return false;
            return pays.some(p => p && matchEntry(p.date || parent.date, p.amount, p.docNum, p.note, getPayee(parent), p.accountId, true));
        });
    };
    if (checkLinked(orders, o => (Array.isArray(o.payments) && o.payments.length) ? o.payments : o.paymentHistory, o => o.clientName, 'income')) return true;
    if (checkLinked(clients, c => c.directPayments, c => c.name, 'income')) return true;
    if (checkLinked(supplies, s => (Array.isArray(s.payments) && s.payments.length) ? s.payments : s.paymentHistory, s => s.supplierName, 'expense')) return true;
    if (checkLinked(suppliers, sp => sp.directPayments, sp => sp.name, 'expense')) return true;
    return false;
}

function _finMatchClientByUnp(payee, note) {
    const txt = `${payee || ''} ${note || ''}`;
    const matches = txt.match(/\b\d{9}\b/g) || [];
    if (!matches.length) return null;
    const myUnp = String(settings && settings.unp || '').replace(/\D/g, '');
    for (const code of matches) {
        if (myUnp && code === myUnp) continue;
        const found = (clients || []).find(c => c && String(c.unp || '').replace(/\D/g, '') === code);
        if (found) return found;
    }
    return null;
}
function _finMatchSupplierByContract(payee, note) {
    const txt = `${payee || ''} ${note || ''}`.toLowerCase();
    const list = (suppliers || []).filter(s => s && String(s.contractNum || '').trim().length >= 2);
    // Prefer longest matching contract number first
    list.sort((a, b) => String(b.contractNum || '').trim().length - String(a.contractNum || '').trim().length);
    for (const s of list) {
        const cn = String(s.contractNum || '').trim().toLowerCase();
        if (cn && txt.includes(cn)) return s;
    }
    return null;
}
function _finRecomputeStmtDuplicates() {
    if (!Array.isArray(_finStatementDraft) || !_finStatementDraft.length) return;
    const { accounts, expenses } = ensureFinanceState();
    const accId = document.getElementById('finStmtAccount')?.value || (accounts[0] ? accounts[0].id : '');
    _finStatementDraft.forEach(r => {
        if (r.kind === 'income' && r.clientId === undefined) {
            const matched = _finMatchClientByUnp(r.payee, r.note);
            if (matched) {
                r.clientId = String(matched.id);
                r.allocMode = 'fifo';
                r.orderId = '';
                r._unpMatched = true;
            } else {
                r.clientId = '';
                r.allocMode = 'fifo';
                r.orderId = '';
                r._unpMatched = false;
            }
        }
        if (r.kind === 'expense' && r.supplierId === undefined) {
            const matchedSup = _finMatchSupplierByContract(r.payee, r.note);
            if (matchedSup) {
                r.supplierId = String(matchedSup.id);
                r.supAllocMode = 'fifo';
                r.supplyId = '';
                r._contractMatched = true;
            } else {
                r.supplierId = '';
                r.supAllocMode = 'fifo';
                r.supplyId = '';
                r._contractMatched = false;
            }
        }
        const dup = _finIsStmtRowDuplicate(r, accId, expenses);
        r.isDup = dup;
        if (dup) r.checked = false;
        else if (r.kind === 'expense' && r._autoUncheckedByDup) r.checked = true;
        r._autoUncheckedByDup = dup;
    });
}

function renderBankStatementPreview() {
    const box = document.getElementById('finStmtPreview');
    const cnt = document.getElementById('finStmtCount');
    const btn = document.getElementById('finStmtImportBtn');
    if (!box) return;
    if (!_finStatementDraft.length) {
        box.style.padding = '14px';
        box.style.textAlign = 'center';
        box.innerHTML = 'Подходящих операций с суммами не найдено.';
        if (cnt) cnt.textContent = '';
        if (btn) btn.disabled = true;
        return;
    }
    const catOpts = (curr) => getFinanceExpenseCategories().map(c => `<option value="${escapeHtml(c)}" ${c === curr ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('');
    box.style.padding = '0';
    box.style.textAlign = 'left';
    box.style.overflowX = 'auto';
    box.innerHTML =
        `<table style="width:100%; border-collapse:collapse; font-size:12.5px;">` +
            `<thead><tr style="background:#F7F5F3; border-bottom:1px solid rgba(0,0,0,0.08);">` +
                `<th style="padding:8px; width:34px;"></th>` +
                `<th style="padding:8px;">Дата</th>` +
                `<th style="padding:8px;">Тип</th>` +
                `<th style="padding:8px; text-align:right;">Сумма</th>` +
                `<th style="padding:8px;">Категория</th>` +
                `<th style="padding:8px;">Контрагент / назначение</th>` +
            `</tr></thead><tbody>` +
            _finStatementDraft.map((r, i) => {
                const badge = r.isDup
                    ? '<span class="badge crm-badge-gray">Уже есть</span>'
                    : (r.kind === 'income'
                        ? '<span class="badge badge-green">Приход</span>'
                        : (r.kind === 'fx'
                            ? '<span class="badge badge-yellow">Обмен валюты</span>'
                            : '<span class="badge crm-badge-red">Расход</span>'));
                const desc = [r.payee, r.note].filter(Boolean).join(' — ') || '—';
                const rowBg = r.isDup ? 'background:#f6f5f4; color:#888;' : (r.kind === 'income' ? 'background:#fafbfa;' : (r.kind === 'fx' ? 'background:#fdfbf8;' : ''));
                let midCellHtml = `<select onchange="_finStatementDraft[${i}].category=this.value" style="font-size:12px; padding:4px 6px; min-height:28px; width:100%;">${catOpts(r.category)}</select>`;
                if (r.kind === 'expense') {
                    const supOpts = `<option value="">— Обычный расход —</option>` +
                        (suppliers || []).map(s => `<option value="${escapeHtml(String(s.id))}" ${String(r.supplierId || '') === String(s.id) ? 'selected' : ''}>🏭 ${escapeHtml(s.name)}${s.contractNum ? ' (дог. ' + escapeHtml(s.contractNum) + ')' : ''}</option>`).join('');
                    const selSup = r.supplierId ? (suppliers || []).find(s => String(s.id) === String(r.supplierId)) : null;
                    let supAllocHtml = '';
                    if (selSup) {
                        const smode = r.supAllocMode || 'fifo';
                        let supDocHtml = '';
                        if (smode === 'supply') {
                            const unpaidSups = typeof getSupplierUnpaidSuppliesForAllocation === 'function' ? getSupplierUnpaidSuppliesForAllocation(selSup) : [];
                            if (unpaidSups.length && !unpaidSups.some(u => String(u.supply.id) === String(r.supplyId || ''))) {
                                r.supplyId = String(unpaidSups[0].supply.id);
                            }
                            const sDocOpts = unpaidSups.length
                                ? unpaidSups.map(u => `<option value="${u.supply.id}" ${String(r.supplyId || '') === String(u.supply.id) ? 'selected' : ''}>№${escapeHtml(u.supply.docNum || u.supply.id)} от ${escapeHtml(String(u.supply.date || '').split(',')[0])} (долг ${u.left.toFixed(2)})</option>`).join('')
                                : `<option value="">Нет неоплаченных поставок (в аванс)</option>`;
                            supDocHtml = `<select onchange="_finStatementDraft[${i}].supplyId=this.value" style="font-size:11.5px; padding:3px 5px; min-height:26px; width:100%; margin-top:3px;">${sDocOpts}</select>`;
                        }
                        supAllocHtml =
                            `<select onchange="_finStatementDraft[${i}].supAllocMode=this.value; renderBankStatementPreview();" style="font-size:11.5px; padding:3px 5px; min-height:26px; width:100%; margin-top:3px;">` +
                                `<option value="fifo" ${smode === 'fifo' ? 'selected' : ''}>Автоматически закрывать неоплаченные (FIFO)</option>` +
                                `<option value="supply" ${smode === 'supply' ? 'selected' : ''}>Конкретная поставка / приход</option>` +
                                `<option value="direct" ${smode === 'direct' ? 'selected' : ''}>Без привязки (в свободный аванс)</option>` +
                            `</select>` + supDocHtml;
                    }
                    const contractTag = r._contractMatched && selSup ? `<div style="font-size:10.5px; color:#065f46; margin-top:2px;">✓ Поставщик найден по договору</div>` : '';
                    if (selSup) {
                        midCellHtml = `<select onchange="_finStatementDraft[${i}].supplierId=this.value; _finStatementDraft[${i}]._contractMatched=false; renderBankStatementPreview();" style="font-size:11.5px; padding:3px 5px; min-height:26px; width:100%;">${supOpts}</select>${contractTag}${supAllocHtml}`;
                    }
                }
                if (r.kind === 'income') {
                    const cliOpts = `<option value="">— Пополнение (без клиента) —</option>` +
                        (clients || []).map(c => `<option value="${escapeHtml(String(c.id))}" ${String(r.clientId || '') === String(c.id) ? 'selected' : ''}>${escapeHtml(c.name)}${c.unp ? ' (' + escapeHtml(c.unp) + ')' : ''}</option>`).join('');
                    const selCli = r.clientId ? (clients || []).find(c => String(c.id) === String(r.clientId)) : null;
                    let allocHtml = '';
                    if (selCli) {
                        const mode = r.allocMode || 'fifo';
                        let ordHtml = '';
                        if (mode === 'order') {
                            const unpaid = typeof getClientUnpaidOrdersForAllocation === 'function' ? getClientUnpaidOrdersForAllocation(selCli) : [];
                            if (unpaid.length && !unpaid.some(u => String(u.order.id) === String(r.orderId || ''))) {
                                r.orderId = String(unpaid[0].order.id);
                            }
                            const ordOpts = unpaid.length
                                ? unpaid.map(u => `<option value="${u.order.id}" ${String(r.orderId || '') === String(u.order.id) ? 'selected' : ''}>№${escapeHtml(u.order.invoiceNum)} от ${escapeHtml(String(u.order.date || '').split(',')[0])} (долг ${u.left.toFixed(2)})</option>`).join('')
                                : `<option value="">Нет неоплаченных счетов (пойдёт в аванс)</option>`;
                            ordHtml = `<select onchange="_finStatementDraft[${i}].orderId=this.value" style="font-size:11.5px; padding:3px 5px; min-height:26px; width:100%; margin-top:3px;">${ordOpts}</select>`;
                        }
                        allocHtml =
                            `<select onchange="_finStatementDraft[${i}].allocMode=this.value; renderBankStatementPreview();" style="font-size:11.5px; padding:3px 5px; min-height:26px; width:100%; margin-top:3px;">` +
                                `<option value="fifo" ${mode === 'fifo' ? 'selected' : ''}>Автоматически закрывать неоплаченные (FIFO)</option>` +
                                `<option value="order" ${mode === 'order' ? 'selected' : ''}>Конкретный счёт / накладная</option>` +
                                `<option value="direct" ${mode === 'direct' ? 'selected' : ''}>Без привязки (в свободный аванс)</option>` +
                            `</select>` + ordHtml;
                    }
                    const unpTag = r._unpMatched && selCli ? `<div style="font-size:10.5px; color:#065f46; margin-top:2px;">✓ Клиент найден по УНП</div>` : '';
                    midCellHtml = selCli
                        ? `<select onchange="_finStatementDraft[${i}].clientId=this.value; _finStatementDraft[${i}]._unpMatched=false; renderBankStatementPreview();" style="font-size:11.5px; padding:3px 5px; min-height:26px; width:100%; min-width:190px;">${cliOpts}</select>${unpTag}${allocHtml}`
                        : `<span style="font-size:12px; color:#64748b;">Пополнение счёта</span>`;
                }
                return `<tr style="border-bottom:1px solid rgba(0,0,0,0.06); ${rowBg}">` +
                    `<td style="padding:6px 8px; text-align:center;"><input type="checkbox" ${r.checked ? 'checked' : ''} onchange="_finStatementDraft[${i}].checked=this.checked; updateBankStmtCount();"></td>` +
                    `<td style="padding:6px 8px; white-space:nowrap;">${escapeHtml(r.date)}</td>` +
                    `<td style="padding:6px 8px; white-space:nowrap;">${badge}</td>` +
                    `<td style="padding:6px 8px; white-space:nowrap; text-align:right; font-weight:600; color:${r.kind === 'income' ? '#065f46' : '#991b1b'};">${r.kind === 'income' ? '+' : '-'}${r.amount.toFixed(2)}</td>` +
                    `<td style="padding:6px 8px; min-width:200px;">${midCellHtml}</td>` +
                    `<td style="padding:6px 8px; max-width:300px;">${escapeHtml(desc)}</td>` +
                `</tr>`;
            }).join('') +
            `</tbody></table>`;
    updateBankStmtCount();
}

function updateBankStmtCount() {
    const sel = _finStatementDraft.filter(r => r.checked);
    const dups = _finStatementDraft.filter(r => r.isDup).length;
    const cnt = document.getElementById('finStmtCount');
    const btn = document.getElementById('finStmtImportBtn');
    const total = sel.reduce((s, r) => s + r.amount, 0);
    const dupText = dups > 0 ? ` • Уже есть (пропущено): ${dups}` : '';
    if (cnt) cnt.textContent = `Выбрано к импорту: ${sel.length} из ${_finStatementDraft.length} (сумма расходов: ${total.toFixed(2)})${dupText}`;
    if (btn) btn.disabled = sel.length === 0;
}

function commitBankStatementImport() {
    const { accounts, expenses } = ensureFinanceState();
    const accId = document.getElementById('finStmtAccount')?.value || accounts[0].id;
    const acc = accounts.find(a => a.id === accId) || accounts[0];
    const picked = _finStatementDraft.filter(r => r.checked);
    if (!picked.length) return;
    const baseId = Date.now();
    let expCount = 0;
    let clientPayCount = 0;
    let supPayCount = 0;
    let touchedOrders = false;
    let touchedClients = false;
    let touchedSupplies = false;
    let touchedSuppliers = false;
    const payMethodLabel = `${acc.name} (${acc.currency})`;

    picked.forEach((r, i) => {
        const prefix = r.docNum ? `Выписка док. №${r.docNum}: ` : 'Выписка: ';
        const fullNote = r.note ? `${prefix}${r.note}` : (r.docNum ? `Выписка док. №${r.docNum}` : 'Импорт из выписки');
        const isIncome = r.kind === 'income';
        const linkedClient = isIncome && r.clientId ? (clients || []).find(c => c && String(c.id) === String(r.clientId)) : null;

        if (linkedClient) {
            let remaining = +Number(r.amount || 0).toFixed(2);
            const mode = r.allocMode || 'fifo';
            const docNum = r.docNum || 'п/п';
            const allocatedParts = [];

            if (mode === 'fifo' && typeof getClientUnpaidOrdersForAllocation === 'function' && typeof applyPaymentToOrder === 'function') {
                const unpaid = getClientUnpaidOrdersForAllocation(linkedClient);
                for (const item of unpaid) {
                    if (remaining <= 0.009) break;
                    const take = +Math.min(remaining, item.left).toFixed(2);
                    applyPaymentToOrder(item.order, take, { date: r.date, docNum, method: payMethodLabel, accountId: acc.id, currency: acc.currency, note: `${payMethodLabel}: ${fullNote} (FIFO)` });
                    allocatedParts.push(`№${item.order.invoiceNum}`);
                    remaining = +(remaining - take).toFixed(2);
                    touchedOrders = true;
                }
            } else if (mode === 'order' && typeof getClientUnpaidOrdersForAllocation === 'function' && typeof applyPaymentToOrder === 'function') {
                const unpaidList = getClientUnpaidOrdersForAllocation(linkedClient);
                const target = unpaidList.find(u => String(u.order.id) === String(r.orderId || '')) || unpaidList[0];
                if (target && target.left > 0.009) {
                    const take = +Math.min(remaining, target.left).toFixed(2);
                    applyPaymentToOrder(target.order, take, { date: r.date, docNum, method: payMethodLabel, accountId: acc.id, currency: acc.currency, note: `${payMethodLabel}: ${fullNote}` });
                    allocatedParts.push(`№${target.order.invoiceNum}`);
                    remaining = +(remaining - take).toFixed(2);
                    touchedOrders = true;
                }
            }

            if (remaining > 0.009) {
                if (!Array.isArray(linkedClient.directPayments)) linkedClient.directPayments = [];
                linkedClient.directPayments.push({
                    createdAt: baseId + i,
                    date: r.date,
                    amount: remaining,
                    docNum: docNum,
                    accountId: acc.id,
                    method: payMethodLabel,
                    currency: acc.currency,
                    note: `${payMethodLabel}: ${fullNote}${allocatedParts.length ? ' (остаток в аванс)' : ''}`
                });
            }
            if (typeof syncClientBalance === 'function') syncClientBalance(linkedClient);
            touchedClients = true;
            clientPayCount++;
            return;
        }

        const linkedSup = !isIncome && r.supplierId ? (suppliers || []).find(s => s && String(s.id) === String(r.supplierId)) : null;
        if (linkedSup) {
            let remaining = +Number(r.amount || 0).toFixed(2);
            const smode = r.supAllocMode || 'fifo';
            const docNum = r.docNum || 'п/п';
            const allocatedParts = [];
            if (smode === 'fifo' && typeof getSupplierUnpaidSuppliesForAllocation === 'function' && typeof applyPaymentToSupply === 'function') {
                const unpaidSups = getSupplierUnpaidSuppliesForAllocation(linkedSup);
                for (const item of unpaidSups) {
                    if (remaining <= 0.009) break;
                    const take = +Math.min(remaining, item.left).toFixed(2);
                    applyPaymentToSupply(item.supply, take, { date: r.date, docNum, method: payMethodLabel, accountId: acc.id, currency: acc.currency, note: `${payMethodLabel}: ${fullNote} (FIFO)` });
                    allocatedParts.push(`№${item.supply.docNum || item.supply.id}`);
                    remaining = +(remaining - take).toFixed(2);
                    touchedSupplies = true;
                }
            } else if (smode === 'supply' && typeof getSupplierUnpaidSuppliesForAllocation === 'function' && typeof applyPaymentToSupply === 'function') {
                const unpaidSupList = getSupplierUnpaidSuppliesForAllocation(linkedSup);
                const target = unpaidSupList.find(u => String(u.supply.id) === String(r.supplyId || '')) || unpaidSupList[0];
                if (target && target.left > 0.009) {
                    const take = +Math.min(remaining, target.left).toFixed(2);
                    applyPaymentToSupply(target.supply, take, { date: r.date, docNum, method: payMethodLabel, accountId: acc.id, currency: acc.currency, note: `${payMethodLabel}: ${fullNote}` });
                    allocatedParts.push(`№${target.supply.docNum || target.supply.id}`);
                    remaining = +(remaining - take).toFixed(2);
                    touchedSupplies = true;
                }
            }
            if (remaining > 0.009) {
                if (!Array.isArray(linkedSup.directPayments)) linkedSup.directPayments = [];
                linkedSup.directPayments.push({
                    createdAt: baseId + i,
                    date: r.date,
                    amount: remaining,
                    docNum: docNum,
                    accountId: acc.id,
                    method: payMethodLabel,
                    currency: acc.currency,
                    note: `${payMethodLabel}: ${fullNote}${allocatedParts.length ? ' (остаток в аванс)' : ''}`
                });
            }
            touchedSuppliers = true;
            supPayCount++;
            return;
        }

        expenses.push({
            id: baseId + i,
            kind: isIncome ? 'income' : 'expense',
            date: r.date,
            docNum: r.docNum || '',
            accountId: acc.id,
            currency: acc.currency,
            category: isIncome ? 'Пополнение счёта' : (r.category || 'Прочее'),
            inCostPrice: isIncome || (r.category || '') === _FIN_COST_CATEGORY,
            amount: +r.amount.toFixed(2),
            payee: r.payee || '',
            note: fullNote
        });
        expCount++;
    });

    if (expCount > 0) saveFinanceExpenses(expenses);
    if (touchedOrders) safeStorageSet('b2b_orders', orders);
    if (touchedClients) safeStorageSet('b2b_clients', clients);
    if (touchedSupplies) safeStorageSet('b2b_supplies', supplies);
    if (touchedSuppliers) safeStorageSet('b2b_suppliers', suppliers);
    if (touchedOrders || touchedClients) {
        if (typeof renderOrdersTable === 'function') renderOrdersTable();
        if (typeof renderClientsTable === 'function') renderClientsTable();
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
    }
    document.getElementById('finStatementModal').style.display = 'none';
    _finTab = expCount > 0 ? 'expenses' : 'accounts';
    renderAdminFinancePage();
    const parts = [];
    if (expCount > 0) parts.push(`операций: ${expCount}`);
    if (clientPayCount > 0) parts.push(`оплат от клиентов: ${clientPayCount}`);
    if (supPayCount > 0) parts.push(`оплат поставщикам: ${supPayCount}`);
    showNotice(`Импортировано (${parts.join(', ')}) на счёт «${acc.name}».`, 'Выписка загружена', '✅');
}

function exportExpensesExcel() {
    if (!requireXlsx()) return;
    const { accounts, expenses } = ensureFinanceState();
    const ledger = [];
    expenses.forEach(e => {
        const isInc = e.kind === 'income';
        ledger.push({
            date: e.date || '',
            type: isInc ? 'Приход' : 'Расход',
            category: isInc ? 'Приход' : (e.category || ''),
            inPnl: isInc ? 'Нет (пополнение)' : (_finIsInCostPrice(e) ? 'Нет (в себестоимости)' : 'Да'),
            accountId: e.accountId,
            currency: e.currency,
            payee: e.payee || '',
            note: e.note || '',
            amount: isInc ? Math.abs(Number(e.amount || 0)) : -Math.abs(Number(e.amount || 0))
        });
    });
    (orders || []).forEach(o => {
        if (!o || o.status === 'deleted') return;
        const linkedClient = (clients || []).find(c => c && ((o.clientId && String(c.id) === String(o.clientId)) || (o.clientName && c.name === o.clientName)));
        const orderCurr = o.currency || (linkedClient && linkedClient.currency) || 'BYN';
        const pays = (Array.isArray(o.payments) && o.payments.length > 0) ? o.payments : (Array.isArray(o.paymentHistory) ? o.paymentHistory : []);
        pays.forEach(p => {
            const amt = Number(p.amount) || 0;
            if (amt <= 0) return;
            const curr = p.currency || orderCurr;
            ledger.push({
                date: p.date || o.date || '',
                type: 'От клиента',
                category: 'От клиента',
                inPnl: 'Нет (оплата счёта)',
                accountId: p.accountId || _finFindAccountIdByCurrency(accounts, curr),
                currency: curr,
                payee: o.clientName || (linkedClient ? linkedClient.name : ''),
                note: `Счёт № ${o.invoiceNum}${p.docNum ? ' • док. №' + p.docNum : ''}${p.note ? ' — ' + p.note : ''}`,
                amount: amt
            });
        });
    });
    (clients || []).forEach(c => {
        if (!c || !Array.isArray(c.directPayments)) return;
        c.directPayments.forEach(dp => {
            const amt = Number(dp.amount) || 0;
            if (amt <= 0) return;
            const curr = dp.currency || c.currency || 'BYN';
            ledger.push({
                date: dp.date || '',
                type: 'От клиента',
                category: 'От клиента',
                inPnl: 'Нет (аванс)',
                accountId: dp.accountId || _finFindAccountIdByCurrency(accounts, curr),
                currency: curr,
                payee: c.name || '',
                note: `Аванс${dp.docNum ? ' • док. №' + dp.docNum : ''}${dp.note ? ' — ' + dp.note : ''}`,
                amount: amt
            });
        });
    });
    (supplies || []).forEach(s => {
        if (!s) return;
        const pays = (Array.isArray(s.payments) && s.payments.length > 0) ? s.payments : (Array.isArray(s.paymentHistory) ? s.paymentHistory : []);
        pays.forEach(p => {
            const amt = Number(p.amount) || 0;
            if (amt <= 0) return;
            const curr = p.currency || s.currency || 'EUR';
            ledger.push({
                date: p.date || s.date || '',
                type: 'Поставщику',
                category: 'Поставщику',
                inPnl: 'Нет (в себестоимости)',
                accountId: p.accountId || _finFindAccountIdByCurrency(accounts, curr),
                currency: curr,
                payee: s.supplierName || '',
                note: `Приход № ${s.docNum || s.id}${p.docNum ? ' • док. №' + p.docNum : ''}${p.note ? ' — ' + p.note : ''}`,
                amount: -amt
            });
        });
    });
    (suppliers || []).forEach(sp => {
        if (!sp || !Array.isArray(sp.directPayments)) return;
        sp.directPayments.forEach(dp => {
            const amt = Number(dp.amount) || 0;
            if (amt <= 0) return;
            const curr = dp.currency || sp.currency || 'EUR';
            ledger.push({
                date: dp.date || '',
                type: 'Поставщику',
                category: 'Поставщику',
                inPnl: 'Нет (аванс поставщику)',
                accountId: dp.accountId || _finFindAccountIdByCurrency(accounts, curr),
                currency: curr,
                payee: sp.name || '',
                note: `Аванс поставщику${dp.docNum ? ' • док. №' + dp.docNum : ''}${dp.note ? ' — ' + dp.note : ''}`,
                amount: -amt
            });
        });
    });
    ledger.sort((a, b) => parseRuDateToTs(b.date) - parseRuDateToTs(a.date));
    const rows = [['Дата', 'Тип', 'Категория', 'В P&L', 'Счёт', 'Контрагент / Получатель', 'Примечание', 'Сумма', 'Валюта', 'Эквивалент BYN']];
    ledger.forEach(r => {
        const acc = accounts.find(a => a.id === r.accountId) || { name: r.currency || '', currency: r.currency || '' };
        const curr = r.currency || acc.currency;
        rows.push([r.date, r.type, r.category, r.inPnl, acc.name, r.payee, r.note, +Number(r.amount || 0).toFixed(2), curr, +_finToByn(r.amount, curr).toFixed(2)]);
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), 'Операции');
    XLSX.writeFile(wb, `Операции_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

function openBuyerTermsModal() {
    let modal = document.getElementById('buyerTermsModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'buyerTermsModal';
        modal.className = 'modal';
        modal.style.zIndex = '2050';
        modal.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
        modal.innerHTML =
            '<div class="modal-content" style="max-width:520px; width:94%; padding:26px 26px 22px;">' +
                '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:18px;">' +
                    '<div>' +
                        '<h3 style="margin:0 0 4px; font-size:19px;">Персональные условия</h3>' +
                        '<div id="buyerTermsClientSub" style="font-size:13px; color:#767676;"></div>' +
                    '</div>' +
                    '<button type="button" onclick="document.getElementById(\'buyerTermsModal\').style.display=\'none\'" style="background:none; border:0; font-size:20px; cursor:pointer; color:#767676; line-height:1;">✕</button>' +
                '</div>' +
                '<div id="buyerTermsBody" style="display:grid; gap:10px;"></div>' +
                '<div style="margin-top:20px; display:flex; justify-content:flex-end;">' +
                    '<button type="button" class="btn" onclick="document.getElementById(\'buyerTermsModal\').style.display=\'none\'">Понятно</button>' +
                '</div>' +
            '</div>';
        document.body.appendChild(modal);
    }

    const c = (typeof currentClient === 'object' && currentClient) ? currentClient : null;
    const s = (typeof settings === 'object' && settings) ? settings : {};
    const sub = document.getElementById('buyerTermsClientSub');
    if (sub) sub.textContent = c ? (c.name || 'Покупатель') : 'Общие условия сотрудничества';

    const discountNum = c && Number(c.discount) > 0 ? Number(c.discount) : 0;
    const delayDays = c && Number(c.delayDays) > 0 ? Number(c.delayDays) : 0;
    const payTerms = (c && c.payTerms) ? String(c.payTerms) : (delayDays > 0 ? `Отсрочка платежа ${delayDays} дн.` : 'Предоплата 100%');
    const creditLimit = c && Number(c.creditLimit) > 0 ? Number(c.creditLimit) : 0;
    const minOrder = s && Number(s.minOrder) > 0 ? Number(s.minOrder) : 0;
    const reserveHrs = (s && Number(s.reserveHours) > 0) ? Number(s.reserveHours) : 48;
    const preorderTerm = (s && s.preorderTerm) ? String(s.preorderTerm) : '10–14 раб. дн.';
    const extraNote = (c && (c.personalTerms || c.notes || c.comment)) ? String(c.personalTerms || c.notes || c.comment).trim() : '';

    const row = (label, val, highlight = false) =>
        `<div style="display:flex; justify-content:space-between; align-items:baseline; gap:16px; padding:11px 14px; border:1px solid rgba(0,0,0,0.08); border-radius:8px; background:${highlight ? '#F8F3EF' : '#FFFFFF'};">` +
            `<span style="font-size:13px; color:#666666;">${escapeHtml(label)}</span>` +
            `<strong style="font-size:13px; color:${highlight ? '#6F5145' : '#111111'}; text-align:right;">${escapeHtml(val)}</strong>` +
        `</div>`;

    let html = '';
    html += row('Ваша персональная скидка', discountNum > 0 ? `${discountNum}% от базового прайса` : 'Базовый прайс', discountNum > 0);
    html += row('Условия оплаты', payTerms, delayDays > 0);
    if (creditLimit > 0) html += row('Кредитный лимит', `${creditLimit.toFixed(2)} BYN`);
    if (minOrder > 0) html += row('Минимальный заказ', `${minOrder.toFixed(2)} BYN`);
    html += row('Срок резерва на складе', `${reserveHrs} ч.`);
    html += row('Срок поставки под заказ', preorderTerm);

    if (extraNote) {
        html += `<div style="padding:12px 14px; border:1px solid rgba(164,119,100,0.28); border-radius:8px; background:#F8F3EF;">` +
                    `<div style="font-size:11px; text-transform:uppercase; letter-spacing:0.6px; color:#8A6A58; margin-bottom:4px; font-weight:600;">Индивидуальная заметка</div>` +
                    `<div style="font-size:13px; color:#2C2C2C; line-height:1.45; white-space:pre-line;">${escapeHtml(extraNote)}</div>` +
                `</div>`;
    }

    const contacts = [];
    if (s.phone) contacts.push(`Тел.: ${s.phone}`);
    if (s.email) contacts.push(`Email: ${s.email}`);
    if (s.website) contacts.push(s.website);
    if (contacts.length > 0) {
        html += `<div style="margin-top:4px; padding-top:12px; border-top:1px solid rgba(0,0,0,0.08); font-size:12px; color:#767676; text-align:center;">` +
                    `По вопросам условий: ${escapeHtml(contacts.join(' • '))}` +
                `</div>`;
    }

    const body = document.getElementById('buyerTermsBody');
    if (body) body.innerHTML = html;
    modal.style.display = 'flex';
}

/* === MOBILE COLLAPSIBLE FILTER DRAWERS === */
function resetFiltersForBar(searchInputId) {
    const clear = (id, val = '') => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    };
    if (searchInputId === 'searchInput') {
        clear('searchInput', '');
        clear('categoryFilter', '');
        clear('stockFilter', 'all');
        clear('priceSort', 'default');
        if (typeof renderCatalog === 'function') renderCatalog(false);
    } else if (searchInputId === 'adminCatSearch') {
        clear('adminCatSearch', '');
        clear('adminCatCategory', '');
        clear('adminCatStock', 'all');
        clear('adminCatSort', 'default');
        if (typeof renderAdminCatalogView === 'function') renderAdminCatalogView();
    } else if (searchInputId === 'clientSearchInput') {
        clear('clientSearchInput', '');
        clear('clientConditionFilter', 'all');
        clear('clientSort', 'name_asc');
        if (typeof setClientSaldoFilter === 'function') setClientSaldoFilter('all');
        else if (typeof renderClientsTable === 'function') renderClientsTable();
    } else if (searchInputId === 'orderSearchInput') {
        clear('orderSearchInput', '');
        clear('orderClientFilter', '');
        clear('orderSort', 'newest');
        clear('orderDateFrom', '');
        clear('orderDateTo', '');
        if (typeof setJournalStatusFilter === 'function') setJournalStatusFilter('all');
        else if (typeof renderOrdersTable === 'function') renderOrdersTable();
    } else if (searchInputId === 'paymentSearchInput') {
        clear('paymentSearchInput', '');
        clear('paymentClientFilter', '');
        clear('paymentTypeFilter', 'all');
        clear('paymentDateFrom', '');
        clear('paymentDateTo', '');
        if (typeof renderPaymentsTable === 'function') renderPaymentsTable();
    } else if (searchInputId === 'supplierSearchInput') {
        clear('supplierSearchInput', '');
        clear('supplierCurrencyFilter', 'all');
        clear('supplierSort', 'name_asc');
        if (typeof setSupplierSaldoFilter === 'function') setSupplierSaldoFilter('all');
        else if (typeof renderSuppliersTable === 'function') renderSuppliersTable();
    } else if (searchInputId === 'supplySearchInput') {
        clear('supplySearchInput', '');
        clear('supplySupplierFilter', '');
        clear('supplySort', 'newest');
        clear('supplyDateFrom', '');
        clear('supplyDateTo', '');
        if (typeof setSupplyStatusFilter === 'function') setSupplyStatusFilter('all');
        else if (typeof renderSuppliesTable === 'function') renderSuppliesTable();
    }
}

function makeResetFilterBtn(searchInputId) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-outline crm-reset-filter-btn';
    btn.textContent = '↺ Сбросить фильтр';
    btn.addEventListener('click', () => resetFiltersForBar(searchInputId));
    return btn;
}

function wrapCollapsibleFilterBar(searchInputId, toggleLabel) {
    const searchEl = document.getElementById(searchInputId);
    if (!searchEl || !searchEl.parentElement) return;
    if (searchEl.dataset.mobFilterWrapped === '1' || searchEl.closest('.mob-filter-host')) return;

    // Special case: Buyer #searchInput moved into .crm-combo-input-row above the selects row
    if (searchInputId === 'searchInput' && searchEl.parentElement.classList.contains('crm-combo-input-row')) {
        const comboRow = searchEl.parentElement;
        const comboBar = comboRow.parentElement;
        const filterRow = comboBar ? comboBar.nextElementSibling : null;
        if (filterRow && filterRow.querySelector('#categoryFilter, #stockFilter, #priceSort') && !filterRow.dataset.mobFilterWrapped) {
            searchEl.dataset.mobFilterWrapped = '1';
            filterRow.dataset.mobFilterWrapped = '1';
            comboBar.classList.add('mob-filter-host');

            const topRow = document.createElement('div');
            topRow.className = 'mob-filter-top-row';

            const toggleBtn = document.createElement('button');
            toggleBtn.type = 'button';
            toggleBtn.className = 'btn btn-outline mob-filter-toggle-btn';
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.innerHTML = '<span>' + (toggleLabel || 'Фильтры') + '</span> <span class="mob-filter-arrow">▾</span>';

            const body = document.createElement('div');
            body.className = 'mob-filter-body';
            Array.from(filterRow.children).forEach(el => body.appendChild(el));

            comboBar.insertBefore(topRow, comboRow);
            topRow.appendChild(comboRow);
            comboRow.style.flex = '1 1 auto';
            comboRow.style.minWidth = '0';
            topRow.appendChild(toggleBtn);
            body.appendChild(makeResetFilterBtn(searchInputId));
            filterRow.appendChild(body);

            toggleBtn.addEventListener('click', () => {
                const isOpen = body.classList.toggle('is-open');
                toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                const arrow = toggleBtn.querySelector('.mob-filter-arrow');
                if (arrow) arrow.textContent = isOpen ? '▴' : '▾';
            });
            return;
        }
    }

    const row = searchEl.parentElement;
    if (row.dataset.mobFilterWrapped === '1') return;
    const siblings = Array.from(row.children).filter(el => el !== searchEl);
    if (siblings.length < 2) return;

    searchEl.dataset.mobFilterWrapped = '1';
    row.dataset.mobFilterWrapped = '1';
    row.classList.add('mob-filter-host');

    const topRow = document.createElement('div');
    topRow.className = 'mob-filter-top-row';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn btn-outline mob-filter-toggle-btn';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.innerHTML = '<span>' + (toggleLabel || 'Фильтры') + '</span> <span class="mob-filter-arrow">▾</span>';

    const body = document.createElement('div');
    body.className = 'mob-filter-body';

    siblings.forEach(el => body.appendChild(el));
    body.appendChild(makeResetFilterBtn(searchInputId));

    row.insertBefore(topRow, searchEl);
    topRow.appendChild(searchEl);
    topRow.appendChild(toggleBtn);
    row.appendChild(body);

    toggleBtn.addEventListener('click', () => {
        const isOpen = body.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const arrow = toggleBtn.querySelector('.mob-filter-arrow');
        if (arrow) arrow.textContent = isOpen ? '▴' : '▾';
    });
}

function moveSaldoBarIntoFilterBody(searchInputId, barId) {
    const bar = document.getElementById(barId);
    const searchEl = document.getElementById(searchInputId);
    if (!bar || !searchEl) return;
    const host = searchEl.closest('.mob-filter-host');
    const body = host ? host.querySelector('.mob-filter-body') : null;
    if (!body || body.contains(bar)) return;
    const resetBtn = body.querySelector('.crm-reset-filter-btn');
    if (resetBtn) body.insertBefore(bar, resetBtn);
    else body.appendChild(bar);
}

function initMobileCollapsibleFilters() {
    [
        'searchInput',
        'adminCatSearch',
        'clientSearchInput',
        'orderSearchInput',
        'paymentSearchInput',
        'supplierSearchInput',
        'supplySearchInput'
    ].forEach(id => wrapCollapsibleFilterBar(id, 'Фильтры'));
    moveSaldoBarIntoFilterBody('clientSearchInput', 'clientSaldoFilterBar');
    moveSaldoBarIntoFilterBody('supplierSearchInput', 'supplierSaldoFilterBar');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(initMobileCollapsibleFilters, 350));
} else {
    setTimeout(initMobileCollapsibleFilters, 350);
}

function onFinanceExpenseSearch(inp) {
    const val = inp ? inp.value : '';
    const pos = inp && typeof inp.selectionStart === 'number' ? inp.selectionStart : val.length;
    if (typeof _finFilters === 'object' && _finFilters) _finFilters.search = val;
    if (typeof renderAdminFinancePage === 'function') renderAdminFinancePage();
    const nextInp = document.getElementById('finExpSearchInput');
    if (nextInp) {
        nextInp.focus();
        try { nextInp.setSelectionRange(pos, pos); } catch (e) {}
    }
}

function resetFinanceExpenseFilters() {
    if (typeof _finFilters === 'object' && _finFilters) {
        _finFilters.periodDays = 0;
        _finFilters.accountId = 'all';
        _finFilters.category = 'all';
        _finFilters.search = '';
    }
    if (typeof renderAdminFinancePage === 'function')     _finFilters.sort = 'date_desc';
    renderAdminFinancePage();
}

function onFinancePnlSearch(inp) {
    const val = inp ? inp.value : '';
    if (typeof _finFilters === 'object' && _finFilters) _finFilters.pnlSearch = val;
    const q = val.trim().toLowerCase();
    const tables = document.querySelectorAll('#adminFinanceRoot table');
    const pnlTable = tables.length ? tables[tables.length - 1] : null;
    if (!pnlTable) return;
    pnlTable.querySelectorAll('tbody tr').forEach(tr => {
        if (!q) { tr.style.display = ''; return; }
        tr.style.display = (tr.textContent || '').toLowerCase().includes(q) ? '' : 'none';
    });
}

function resetFinancePnlFilters() {
    if (typeof _finFilters === 'object' && _finFilters) {
        _finFilters.periodDays = 0;
        _finFilters.pnlSearch = '';
    }
    if (typeof _finSelectedMonth !== 'undefined') _finSelectedMonth = 'all';
    if (typeof renderAdminFinancePage === 'function') renderAdminFinancePage();
}
