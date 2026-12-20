:root {
    --primary: #1769e8;
    --primary-hover: #0f55c5;
    --bg: #f1f4fa;
    --card: #ffffff;
    --text: #111b35;
    --text-muted: #748099;
    --border: #e6ebf3;
    --success: #07945e;
    --danger: #dc3545;
}
* { box-sizing: border-box; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--text); }
header {
    background: var(--card); border-bottom: 1px solid var(--border);
    padding: 12px 24px; display: flex; justify-content: space-between; align-items: center;
    position: sticky; top: 0; z-index: 100;
}
.brand { display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 18px; }
.brand img { height: 36px; width: auto; border-radius: 4px; display: none; }
.mode-switch { display: flex; gap: 8px; background: var(--bg); padding: 4px; border-radius: 8px; }
.mode-btn {
    border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer;
    font-weight: 600; background: transparent; color: var(--text-muted);
}
.mode-btn.active { background: var(--card); color: var(--primary); box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.container { max-width: 1760px; width: 100%; margin: 20px auto; padding: 0 24px; }
.card { background: var(--card); border-radius: 16px; padding: 20px; border: 1px solid #e7ecf4; margin-bottom: 16px; box-shadow: 0 5px 18px rgba(24,44,77,.045); }
h2, h3 { margin-top: 0; color: #14203c; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.form-group { margin-bottom: 12px; }
label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 4px; color: var(--text-muted); }
input, select {
    width: 100%; padding: 9px 12px; border: 1px solid #dfe6f0;
    border-radius: 9px; font-size: 14px; min-height: 39px; background: #fff; color: #1b2944;
}
input:focus, select:focus { outline: 3px solid #1769e81c; border-color: #78a9f6; }
        .btn {
    background: var(--primary); color: white; border: 1px solid transparent;
    height: 36px !important; line-height: 1 !important; padding: 0 15px !important;
    border-radius: 9px; font-weight: 700; cursor: pointer; font-size: 13px !important;
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    white-space: nowrap; box-sizing: border-box !important; transition: .18s;
}
.btn:hover { background: var(--primary-hover); }
.btn:disabled { background: #9ca3af; cursor: not-allowed; }
.btn-outline { background: white; color: #2C2C2C; border: 1px solid #cbd9ee; }
.btn-outline:hover { background: var(--primary); color: #ffffff !important; border-color: var(--primary); }
.btn-danger { background: var(--danger); }
.btn-success { background: var(--success); }
td .btn {
    height: 26px !important;
    line-height: 1 !important;
    padding: 0 10px !important;
    font-size: 12px !important;
    border-radius: 7px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 4px;
    white-space: nowrap;
    box-sizing: border-box !important;
}

table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 13px; font-variant-numeric: tabular-nums; }

th, td { text-align: left; padding: 12px 13px; border-bottom: 1px solid #edf0f5; }
th { background: #f3f6fb; font-weight: 700; color: #65728a; border-bottom: 1px solid #e5eaf2; white-space: nowrap; }
tbody tr { transition: background .12s; }
tbody tr:hover { background: #f8faff; }
.crm-stat strong, .price-cell, .cart-row strong, .cart-total { font-variant-numeric: tabular-nums; }
        table, th, td, tbody tr {
    -webkit-user-select: text !important;
    user-select: text !important;
    cursor: text;
}
td a, td button, td input, td select {
    cursor: pointer;
}
td input[type="text"], td input[type="number"] {
    cursor: text;
}

.qty-input { width: 88px !important; min-width: 88px !important; text-align: center !important; padding: 6px 8px !important; }
.price-cell { white-space: nowrap; }
.byn-sign { display: inline-block; width: 0.62em; height: 0.75em; vertical-align: -0.05em; margin-left: 3px; }
.badge { padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; display: inline-block; white-space: nowrap; text-align: center; }
.badge-green { background: #d1fae5; color: #065f46; }
.badge-yellow { background: #fef3c7; color: #92400e; }
.buyer-layout { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 16px; align-items: start; }
.buyer-layout > .card { min-width: 0; }
.cart-panel { position: sticky; top: 20px; }
.cart-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; }
.cart-total { font-size: 18px; font-weight: 700; border-top: 1px solid var(--border); padding-top: 12px; margin-top: 12px; }
.alert-box { background: #fef2f2; color: #991b1b; padding: 10px; border-radius: 6px; font-size: 13px; margin: 12px 0; }
.modal { display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.52); backdrop-filter: blur(3px); align-items: center; justify-content: center; z-index: 1100; padding: 16px; }
.modal-content { background: white; padding: 24px; border-radius: 16px; max-width: 700px; width: 95%; max-height: 90vh; overflow-y: auto; box-shadow: 0 24px 48px rgba(15, 23, 42, 0.22); animation: crmModalIn .18s ease-out; }
@keyframes crmModalIn { from { opacity: 0; transform: translateY(8px) scale(0.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
.crm-toast-stack { position: fixed; right: 20px; bottom: 20px; z-index: 1250; display: flex; flex-direction: column; gap: 8px; max-width: 360px; pointer-events: none; }
.crm-toast { background: #142342; color: #fff; padding: 12px 16px; border-radius: 12px; font-size: 13px; font-weight: 600; box-shadow: 0 12px 28px rgba(15, 23, 42, 0.28); display: flex; align-items: center; gap: 10px; pointer-events: auto; animation: crmModalIn .18s ease-out; border-left: 4px solid #3485ff; }
.crm-toast.is-success { border-left-color: #10b981; }
.crm-toast.is-warn { border-left-color: #f59e0b; }
.crm-toast.is-error { border-left-color: #ef4444; }
.cart-qty-stepper { display: inline-flex; align-items: center; gap: 4px; margin-top: 4px; }
.cart-qty-btn { width: 22px; height: 22px; border-radius: 6px; border: 1px solid #cbd9ee; background: #f8fafd; color: #2C2C2C; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; line-height: 1; padding: 0; }
.cart-qty-btn:hover { background: #1769e8; color: #fff; border-color: #2C2C2C; }
.crm-analytics-strip { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
.crm-mini-metric { background: #fff; border: 1px solid #e8edf5; border-radius: 14px; padding: 14px 16px; box-shadow: 0 4px 14px rgba(24,44,77,.04); }
.crm-mini-metric small { display: block; font-size: 12px; color: var(--text-muted); margin-bottom: 4px; font-weight: 600; }
.crm-mini-metric strong { font-size: 20px; color: #14203c; font-weight: 800; font-variant-numeric: tabular-nums; }
.crm-mini-metric .sub { font-size: 11px; color: var(--text-muted); margin-top: 3px; }
@media(max-width: 900px) { .crm-analytics-strip { grid-template-columns: 1fr; } }
.hidden { display: none !important; }
body.crm-redesigned { min-height: 100vh; padding-left: 252px; }
body.crm-redesigned > header { display: none !important; }
body.crm-redesigned .container { max-width: none; width: auto; margin: 0; padding: 24px 28px 4px; }
.crm-sidebar { position: fixed; inset: 0 auto 0 0; width: 252px; background: linear-gradient(180deg, #142342 0%, #1b2e52 100%); color: #eaf0ff; padding: 22px 14px; display: flex; flex-direction: column; z-index: 500; box-shadow: 8px 0 28px rgba(18,34,65,.08); }
.crm-brand { height: 82px; display: flex; align-items: center; gap: 12px; padding: 0 12px 20px; border-bottom: 1px solid rgba(255,255,255,.1); margin-bottom: 20px; }
.crm-brand-mark { width: 44px; height: 44px; border-radius: 14px; background: linear-gradient(145deg, #3485ff, #155bd1); display: grid; place-items: center; color: #fff; font-size: 21px; font-weight: 800; box-shadow: 0 8px 20px #0b54c966; overflow: hidden; flex-shrink: 0; }
.crm-brand-mark img { width: 100%; height: 100%; object-fit: contain; background: #fff; padding: 3px; }
.crm-brand strong { font-size: 20px; letter-spacing: .3px; }
.crm-brand small { display: block; color: #9eacc8; font-size: 11px; margin-top: 3px; }
.crm-nav-label { font-size: 10px; font-weight: 800; letter-spacing: 1.2px; color: #8292b1; padding: 12px 13px 8px; text-transform: uppercase; }
.crm-nav { display: flex; flex-direction: column; gap: 6px; }
.crm-nav button { width: 100%; border: 0; background: transparent; color: #c5d0e5; border-radius: 11px; padding: 12px 13px; display: flex; align-items: center; gap: 12px; text-align: left; font-size: 14px; font-weight: 600; cursor: pointer; transition: .18s; }
.crm-nav button:hover { background: #ffffff12; color: white; }
.crm-nav button.active { background: linear-gradient(100deg, #2478f3, #1764df); color: white; box-shadow: 0 8px 18px #0758ce55; position: relative; }
.crm-nav button.active:before { content: ""; position: absolute; left: -14px; top: 8px; bottom: 8px; width: 3px; border-radius: 0 4px 4px 0; background: #fff; }
.crm-nav .nav-ico { width: 22px; text-align: center; font-size: 17px; }
.crm-sidebar-spacer { flex: 1; }
.crm-user { border-top: 1px solid #ffffff1a; padding: 16px 8px 4px; display: flex; align-items: center; gap: 10px; color: #fff; }
.crm-avatar { width: 36px; height: 36px; border-radius: 50%; background: #dce8ff; color: #2459a8; display: grid; place-items: center; font-weight: 800; }
.crm-user small { display: block; color: #9eacc8; font-size: 11px; margin-top: 3px; }
.crm-dashboard-banner { position: relative; overflow: hidden; border-radius: 18px; padding: 25px 30px; margin: 0 0 18px; background: linear-gradient(105deg, #163d7b 0%, #2469c8 58%, #8ab8ed 100%); color: #fff; min-height: 126px; display: flex; align-items: center; box-shadow: 0 12px 28px #245eaa22; }
.crm-banner-avatar { width: 62px; height: 62px; border-radius: 50%; background: #ffffffdf; color: #2d5b9b; display: grid; place-items: center; font-size: 28px; margin-right: 18px; z-index: 1; }
.crm-dashboard-banner h1 { font-size: 25px; margin: 0 0 5px; }
.crm-dashboard-banner p { margin: 0; color: #d9e8ff; font-size: 14px; }
.crm-banner-chip { margin-left: auto; z-index: 1; background: #ffffff20; border: 1px solid #ffffff35; border-radius: 999px; padding: 8px 13px; font-size: 12px; }
             .crm-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin: 0 0 18px; }
.crm-stat { background: #fff; border: 1px solid #e8edf5; border-radius: 15px; padding: 16px 17px; display: flex; align-items: center; gap: 13px; box-shadow: 0 5px 16px #243a5a08; }
.crm-stat-icon { width: 48px; height: 48px; flex: 0 0 48px; border-radius: 13px; background: #eaf2ff; color: #2C2C2C; display: grid; place-items: center; font-size: 22px; }
.crm-stat:nth-child(2) .crm-stat-icon { background: #e5f8f0; color: #0b9863; }
.crm-stat:nth-child(3) .crm-stat-icon { background: #f0eaff; color: #8053db; }
.crm-stat:nth-child(4) .crm-stat-icon { background: #fff4df; color: #d58b09; }
.crm-stat:nth-child(5) .crm-stat-icon { background: #e0f2fe; color: #0284c7; }
.crm-stat:nth-child(6) .crm-stat-icon { background: #fce7f3; color: #db2777; }

.crm-stat strong { font-size: 21px; display: block; color: #16213d; }
.crm-stat span { font-size: 12px; color: #7a869b; display: block; margin-top: 3px; }

                               .crm-admin-stats-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.crm-admin-stats-grid .crm-stat {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    min-height: 155px;
    padding: 22px 24px;
    border-radius: 18px;
    gap: 6px;
    transition: .18s;
}
.crm-admin-stats-grid .crm-stat strong { font-size: 32px; font-weight: 800; line-height: 1.1; }
.crm-admin-stats-grid .crm-stat span { font-size: 14px; font-weight: 600; margin-top: 6px; opacity: 0.9; }

/* 1. РћРїР»Р°С‡РµРЅРЅС‹Рµ Р·Р°РєР°Р·С‹ вЂ” РіРѕР»СѓР±РѕР№ */
.crm-admin-stats-grid .crm-stat:nth-child(1) { background: #eaf2ff; border-color: #cfe0ff; }
.crm-admin-stats-grid .crm-stat:nth-child(1) strong,
.crm-admin-stats-grid .crm-stat:nth-child(1) span { color: #2C2C2C; }

/* 2. РђРєС‚РёРІРЅС‹Рµ СЂРµР·РµСЂРІС‹ вЂ” РјСЏС‚РЅРѕ-Р·РµР»С‘РЅС‹Р№ */
.crm-admin-stats-grid .crm-stat:nth-child(2) { background: #e5f8f0; border-color: #c2eedb; }
.crm-admin-stats-grid .crm-stat:nth-child(2) strong,
.crm-admin-stats-grid .crm-stat:nth-child(2) span { color: #0b9863; }

/* 3. РџРѕР·РёС†РёР№ РІ РїСЂР°Р№СЃРµ вЂ” Р»Р°РІР°РЅРґРѕРІС‹Р№ */
.crm-admin-stats-grid .crm-stat:nth-child(3) { background: #f0eaff; border-color: #ddd0ff; }
.crm-admin-stats-grid .crm-stat:nth-child(3) strong,
.crm-admin-stats-grid .crm-stat:nth-child(3) span { color: #8053db; }

/* 4. РћРїС‚РѕРІС‹С… РєР»РёРµРЅС‚РѕРІ вЂ” С‚С‘РїР»С‹Р№ СЏРЅС‚Р°СЂРЅС‹Р№ */
.crm-admin-stats-grid .crm-stat:nth-child(4) { background: #fff4df; border-color: #fce2b3; }
.crm-admin-stats-grid .crm-stat:nth-child(4) strong,
.crm-admin-stats-grid .crm-stat:nth-child(4) span { color: #d58b09; }

/* 5. РџРѕСЃС‚Р°РІС‰РёРєРѕРІ вЂ” РЅРµР±РµСЃРЅРѕ-СЃРёРЅРёР№ */
.crm-admin-stats-grid .crm-stat:nth-child(5) { background: #e0f2fe; border-color: #bae6fd; }
.crm-admin-stats-grid .crm-stat:nth-child(5) strong,
.crm-admin-stats-grid .crm-stat:nth-child(5) span { color: #0284c7; }

/* 6. РџРѕСЃС‚Р°РІРѕРє (РІ РїСѓС‚Рё / РІСЃРµРіРѕ) вЂ” РЅРµР¶РЅРѕ-СЂРѕР·РѕРІС‹Р№ */
.crm-admin-stats-grid .crm-stat:nth-child(6) { background: #fce7f3; border-color: #fbcfe8; }
.crm-admin-stats-grid .crm-stat:nth-child(6) strong,
.crm-admin-stats-grid .crm-stat:nth-child(6) span { color: #db2777; }

.crm-nav .nav-ico { width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; opacity: .9; }
.crm-stat-icon,
.crm-banner-avatar,
.crm-promo-icon {
    display: none !important;
}


.crm-pages { display: block; width: 100%; }
.crm-page { display: none; }
.crm-page.is-current { display: block; }
.crm-page-heading { display: flex; align-items: flex-end; justify-content: space-between; margin: 2px 2px 20px; }
.crm-page-heading h1 { font-size: 27px; line-height: 1.2; font-weight: 800; letter-spacing: -.7px; color: #14203c; margin: 0; }
.crm-page-heading p { font-size: 13px; color: #7c879b; margin: 7px 0 0; }
.crm-admin-overview { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.crm-admin-overview button { min-height: 130px; text-align: left; border: 1px solid #e5ebf4; background: #fff; border-radius: 16px; padding: 22px; display: flex; flex-direction: column; align-items: flex-start; gap: 7px; cursor: pointer; box-shadow: 0 5px 18px rgba(24,44,77,.045); transition: .18s; }
.crm-admin-overview button:hover { border-color: #9bbcf4; transform: translateY(-2px); box-shadow: 0 10px 24px rgba(24,80,160,.1); }
.crm-admin-overview button span { font-size: 23px; color: #2C2C2C; background: #edf4ff; border-radius: 11px; width: 42px; height: 42px; display: grid; place-items: center; }
.crm-admin-overview button strong { font-size: 16px; color: #14203c; }
.crm-admin-overview button small { font-size: 12px; color: #7c879b; }
.crm-home-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: stretch; margin-bottom: 16px; }
.crm-home-col { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.crm-home-col:last-child > .card { flex: 1; display: flex; flex-direction: column; justify-content: flex-start; margin-bottom: 0 !important; }
.crm-home-stats-2x2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.crm-stat-clickable { cursor: pointer; transition: .18s; }
.crm-stat-clickable:hover { border-color: #9bbcf4; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(23,105,232,.1); }
.crm-reserve-box { background: #fff; border: 1px solid #e8edf5; border-radius: 16px; padding: 18px 20px; box-shadow: 0 5px 18px rgba(24,44,77,.045); }
.crm-reserve-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.crm-reserve-head h3 { margin: 0; font-size: 16px; display: flex; align-items: center; gap: 8px; }
.crm-link-btn { background: none; border: 0; color: #2C2C2C; font-weight: 700; font-size: 13px; cursor: pointer; padding: 0; }
.crm-link-btn:hover { text-decoration: underline; }
.crm-progress-row { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.crm-progress-track { flex: 1; height: 8px; background: #e8eef7; border-radius: 999px; overflow: hidden; }
.crm-progress-fill { height: 100%; background: linear-gradient(90deg, #2478f3, #1764df); border-radius: 999px; transition: width .3s; }
.crm-reserve-time { font-size: 12px; font-weight: 700; color: #1e293b; background: #f1f5fb; padding: 5px 10px; border-radius: 999px; white-space: nowrap; }
.crm-reserve-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.crm-promo-banner { background: linear-gradient(100deg, #f0f6ff 0%, #e4eeff 100%); border: 1px solid #d4e3fc; border-radius: 16px; padding: 18px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.crm-promo-left { display: flex; align-items: center; gap: 16px; }
.crm-promo-icon { width: 48px; height: 48px; border-radius: 50%; background: #1769e8; color: #fff; display: grid; place-items: center; font-size: 20px; font-weight: 800; flex-shrink: 0; }
.crm-promo-banner h4 { margin: 0 0 4px; font-size: 16px; color: #14203c; }
.crm-promo-banner p { margin: 0; font-size: 13px; color: #5b6b88; }
.crm-profile-item { background: #f8fafd; border: 1px solid #e7ecf4; border-radius: 12px; padding: 14px 16px; }
.crm-profile-item small { display: block; color: #748099; font-size: 12px; margin-bottom: 4px; }
.crm-profile-item strong { font-size: 15px; color: #14203c; }
.crm-side-switch { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 10px 6px 12px; border-top: 1px solid #ffffff1a; }
.crm-side-switch button { border: 1px solid #ffffff26; background: #ffffff0d; color: #c5d0e5; border-radius: 9px; padding: 8px 6px; font-size: 11px; font-weight: 700; cursor: pointer; transition: .18s; text-align: center; line-height: 1.2; }
.crm-side-switch button:hover { background: #ffffff1c; color: #fff; }
.crm-side-switch button.is-active { background: #1769e8; border-color: #3485ff; color: #fff; box-shadow: 0 4px 12px #0758ce55; }
.crm-side-rate { background: #ffffff0f; border: 1px solid #ffffff1f; border-radius: 11px; padding: 10px; margin: 0 4px 10px; }
.crm-side-rate label { color: #9eacc8; font-size: 11px; margin-bottom: 6px; display: block; }
.crm-side-rate-row { display: flex; gap: 6px; align-items: center; margin-bottom: 6px; }
.crm-side-rate input { background: #fff; color: #111b35; padding: 5px 7px; min-height: 32px; font-size: 13px; border-radius: 7px; border: 0; }
.crm-side-rate .btn { width: 100%; padding: 6px 10px; font-size: 12px; background: #fff; color: #2C2C2C; }
.crm-side-rate .btn:hover { background: #eaf2ff; }
body.crm-redesigned .container, body.crm-redesigned #buyerView, body.crm-redesigned #catalogBox:not(.hidden), body.crm-redesigned #catalogBox > .crm-pages { display: flex; flex-direction: column; flex: 1; min-height: calc(100vh - 28px); }
body.crm-redesigned #buyerView, body.crm-redesigned #catalogBox:not(.hidden), body.crm-redesigned #catalogBox > .crm-pages { min-height: 0; }
.crm-page[data-page="buyer-home"].is-current { display: flex !important; flex-direction: column; flex: 1; }
#crmBuyerDashboard { flex: 1; display: flex !important; flex-direction: column; }
#crmPromoBanner { margin-top: auto !important; }
.crm-mobile-switch { display: none !important; }
@media(max-width: 1100px) { body.crm-redesigned { padding-left: 218px; } .crm-sidebar { width: 218px; } body.crm-redesigned #buyerView .buyer-layout { grid-template-columns: 1fr; } }
@media(max-width: 1024px) { .crm-home-grid { grid-template-columns: 1fr; } .crm-promo-banner { flex-direction: column; align-items: flex-start; } }
@media(max-width: 720px) { body.crm-redesigned { padding-left: 0; padding-bottom: 72px; } .crm-sidebar { inset: auto 0 0; width: 100%; height: 66px; padding: 6px 8px; flex-direction: row; align-items: center; justify-content: center; } .crm-brand, .crm-nav-label, .crm-sidebar-spacer, .crm-user, .crm-side-switch, .crm-side-rate { display: none !important; } .crm-nav { width: 100%; display: flex; flex-direction: row; justify-content: space-around; gap: 4px; } .crm-nav button { width: auto; flex: 1; justify-content: center; flex-direction: column; gap: 3px; padding: 7px 3px; font-size: 10px; } .crm-mobile-switch { display: inline-flex !important; } body.crm-redesigned .container { padding: 14px 12px 30px; } .crm-admin-overview { grid-template-columns: 1fr; } }

/* === Mobile & Tablet Polish === */
.card [style*="overflow-x: auto"],
.card [style*="overflow-x:auto"] {
    -webkit-overflow-scrolling: touch;
}

@media (max-width: 900px) {
    .grid-3 { grid-template-columns: repeat(2, 1fr); }
    .crm-dashboard-banner { padding: 20px; }
    .crm-dashboard-banner h1 { font-size: 21px; }
    .crm-page-heading h1 { font-size: 23px; }
}

@media (max-width: 720px) {
    .grid-2,
    .grid-3,
    .crm-home-stats-2x2,
    .crm-admin-stats-grid,
    .crm-reserve-actions {
        grid-template-columns: 1fr;
    }
    .crm-admin-stats-grid .crm-stat {
        min-height: 92px;
        padding: 16px 18px;
    }
    .crm-admin-stats-grid .crm-stat strong {
        font-size: 26px;
    }
    .card {
        padding: 14px;
        border-radius: 13px;
    }
    .modal {
        padding: 10px;
    }
    .modal-content {
        width: 100% !important;
        max-height: 92vh;
        padding: 16px !important;
        border-radius: 14px;
    }
    .crm-sidebar {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        justify-content: flex-start;
    }
    .crm-nav {
        width: max-content;
        min-width: 100%;
        justify-content: flex-start;
        gap: 2px;
    }
    .crm-nav button {
        flex: 0 0 auto;
        min-width: 66px;
        padding: 6px 8px;
        white-space: nowrap;
    }
    .crm-toast-stack {
        left: 12px;
        right: 12px;
        bottom: 78px;
        max-width: none;
    }
    th, td {
        padding: 9px 10px;
    }
    .cart-panel {
        position: static;
    }
}

/* === РЈС‚РёР»РёС‚Р°СЂРЅС‹Рµ РєР»Р°СЃСЃС‹ (РІС‹РЅРµСЃРµРЅС‹ РёР· inline-СЃС‚РёР»РµР№ app.js) === */
.crm-text-center { text-align: center; }
.crm-text-right { text-align: right; }
.crm-muted { color: var(--text-muted); }
.crm-muted-sm { font-size: 12px; color: var(--text-muted); }
.crm-fs-12 { font-size: 12px; }
.crm-fs-13 { font-size: 13px; }
.crm-nowrap-sm { font-size: 12px; white-space: nowrap; }
.crm-btn-sm { padding: 4px 10px; font-size: 12px; }
.crm-btn-xs { padding: 4px 8px; font-size: 12px; }
.crm-badge-red { background: #fee2e2; color: #991b1b; }
.crm-badge-indigo { background: #e0e7ff; color: #2C2C2C; }
.crm-badge-blue { background: #dbeafe; color: #2C2C2C; }
.crm-badge-gray { background: #f3f4f6; color: #6b7280; }
.crm-flex-badges { display: flex; gap: 4px; flex-wrap: wrap; }
.crm-doc-link { color: var(--primary); font-weight: 700; text-decoration: none; }
.crm-doc-link-ok { color: var(--success); font-weight: 700; text-decoration: none; }
.crm-summary-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
.crm-table-empty { text-align: center; color: var(--text-muted); padding: 16px; }
.crm-overflow-x { overflow-x: auto; }
.crm-danger { color: var(--danger); }
.crm-success { color: var(--success); }
.crm-primary { color: var(--primary); }

/* === Р”РµР»РѕРІРѕР№ B2B-СЂРµРґРёР·Р°Р№РЅ (Stripe / Linear СЃС‚РёР»СЊ) === */
:root {
    --b2b-border: #e2e8f0;
    --b2b-border-strong: #cbd5e1;
    --b2b-surface: #ffffff;
    --b2b-bg: #f4f6fa;
    --b2b-ink: #0f172a;
    --b2b-muted: #64748b;
    --b2b-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.03);
    --b2b-shadow-hover: 0 2px 6px rgba(15, 23, 42, 0.05), 0 10px 24px rgba(15, 23, 42, 0.06);
}

body.crm-redesigned {
    background: var(--b2b-bg);
    color: var(--b2b-ink);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

/* РљР°СЂС‚РѕС‡РєРё Рё Р°РЅР°Р»РёС‚РёС‡РµСЃРєР°СЏ РїРѕР»РѕСЃР° */
.card,
.crm-mini-metric {
    background: var(--b2b-surface);
    border: 1px solid var(--b2b-border);
    border-radius: 12px;
    box-shadow: var(--b2b-shadow);
}

.crm-mini-metric {
    transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}

.crm-mini-metric small {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--b2b-muted);
}

.crm-mini-metric strong {
    color: var(--b2b-ink);
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
}

/* Р¤РёРєСЃ РІС‹СЃРѕС‚С‹ РїСЂР°РІРѕР№ РєРѕР»РѕРЅРєРё РіР»Р°РІРЅРѕР№: РїРѕСЃР»РµРґРЅРёРµ Р·Р°РєР°Р·С‹ РїРѕ СЃРѕРґРµСЂР¶РёРјРѕРјСѓ, РѕС‚С‡С‘С‚С‹ СЃРЅРёР·Сѓ */
.crm-home-col:last-child > .card:first-child {
    flex: 0 0 auto;
}
.crm-home-col:last-child > #crmAdminReportsCard {
    flex: 1 1 auto;
}

/* РЎС‚СЂРѕРіРёРµ Р±РµР»С‹Рµ KPI-РїР»РёС‚РєРё СЃ С‚РѕРЅРєРѕР№ Р»РµРІРѕР№ Р°РєС†РµРЅС‚РЅРѕР№ РїРѕР»РѕСЃРєРѕР№ РІРјРµСЃС‚Рѕ РїР°СЃС‚РµР»СЊРЅС‹С… С„РѕРЅРѕРІ */
.crm-admin-stats-grid .crm-stat {
    background: #ffffff !important;
    border: 1px solid var(--b2b-border) !important;
    border-left-width: 3px !important;
    border-radius: 12px !important;
    box-shadow: var(--b2b-shadow);
    padding: 18px 20px;
    transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}

.crm-admin-stats-grid .crm-stat strong {
    color: var(--b2b-ink) !important;
    font-size: 30px;
    font-weight: 750;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
}

.crm-admin-stats-grid .crm-stat span {
    color: var(--b2b-muted) !important;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    opacity: 1;
}


.crm-stat-clickable:hover {
    border-color: var(--b2b-border-strong) !important;
    box-shadow: var(--b2b-shadow-hover);
    transform: translateY(-1px);
}

/* РўР°Р±Р»РёС†С‹: СЃРїРѕРєРѕР№РЅР°СЏ С€Р°РїРєР°, РІРѕР·РґСѓС…, С‚Р°Р±Р»РёС‡РЅС‹Рµ С†РёС„СЂС‹ */
table {
    font-variant-numeric: tabular-nums;
}

thead th {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.045em;
    color: var(--b2b-muted);
    background: #f8fafc;
    border-bottom: 1px solid var(--b2b-border);
    padding: 10px 12px;
}

tbody td {
    padding: 11px 12px;
    border-bottom: 1px solid #f1f5f9;
    color: var(--b2b-ink);
}

tbody tr {
    transition: background-color 0.12s ease;
}

tbody tr:hover {
    background: #f8fafc;
}

tbody tr:last-child td {
    border-bottom: none;
}

/* РљРЅРѕРїРєРё: Р°РєРєСѓСЂР°С‚РЅРѕРµ СЃРєСЂСѓРіР»РµРЅРёРµ 8px Рё РјСЏРіРєРёР№ РѕС‚РєР»РёРє */
.btn {
    border-radius: 8px;
    font-weight: 600;
    letter-spacing: 0.005em;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease, transform 0.08s ease;
}

.btn:active:not(:disabled) {
    transform: translateY(1px);
}

.btn-outline {
    background: #ffffff;
    border-color: var(--b2b-border-strong);
    color: #1e293b;
}

.btn-outline:hover {
    background: #f8fafc;
    color: var(--b2b-ink) !important;
    border-color: #94a3b8;
}

/* РџРѕР»СЏ РІРІРѕРґР° Рё РІС‹РїР°РґР°СЋС‰РёРµ СЃРїРёСЃРєРё */
input[type="text"],
input[type="number"],
input[type="password"],
input[type="date"],
input[type="email"],
select,
textarea {
    border-radius: 8px;
    border-color: var(--b2b-border-strong);
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

input[type="text"]:focus,
input[type="number"]:focus,
input[type="password"]:focus,
input[type="date"]:focus,
input[type="email"]:focus,
select:focus,
textarea:focus {
    outline: none;
    border-color: var(--primary, #1769e8);
    box-shadow: 0 0 0 3px rgba(23, 105, 232, 0.12);
}

/* РЎРґРµСЂР¶Р°РЅРЅС‹Рµ СЃС‚Р°С‚СѓСЃРЅС‹Рµ Р±РµР№РґР¶Рё СЃ С‚РѕРЅРєРѕР№ РѕР±РІРѕРґРєРѕР№ */
.badge {
    border-radius: 6px;
    padding: 3px 9px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.01em;
    box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.06);
}

.badge-green {
    background: #ecfdf5;
    color: #047857;
    box-shadow: inset 0 0 0 1px rgba(4, 120, 87, 0.15);
}

.badge-yellow {
    background: #fffbeb;
    color: #b45309;
    box-shadow: inset 0 0 0 1px rgba(180, 83, 9, 0.16);
}

.crm-badge-red {
    background: #fef2f2;
    color: #b91c1c;
    box-shadow: inset 0 0 0 1px rgba(185, 28, 28, 0.15);
}

.crm-badge-blue {
    background: #eff6ff;
    color: #2C2C2C;
    box-shadow: inset 0 0 0 1px rgba(29, 78, 216, 0.15);
}

.crm-badge-indigo {
    background: #eef2ff;
    color: #4338ca;
    box-shadow: inset 0 0 0 1px rgba(67, 56, 202, 0.15);
}

.crm-badge-gray {
    background: #f8fafc;
    color: #475569;
    box-shadow: inset 0 0 0 1px rgba(71, 85, 105, 0.15);
}

/* РљРѕРЅС‚СѓСЂРЅС‹Рµ SVG-РёРєРѕРЅРєРё РІ РєРЅРѕРїРєР°С… Рё Р·Р°РіРѕР»РѕРІРєР°С… */
.crm-inline-icon {
    opacity: 0.88;
}

/* === РљРѕРјРїР°РєС‚РЅС‹Рµ РґРµР»РѕРІС‹Рµ KPI-РєР°СЂС‚РѕС‡РєРё СЃ РёРєРѕРЅРєРѕР№ СЃРїСЂР°РІР° === */
.crm-admin-stats-grid .crm-stat {
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 14px !important;
    min-height: 98px !important;
    height: auto !important;
    padding: 16px 18px !important;
}

.crm-admin-stats-grid .crm-stat > div:first-child {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
}

.crm-admin-stats-grid .crm-stat span {
    margin-top: 0 !important;
    margin-bottom: 4px !important;
    font-size: 11px !important;
    line-height: 1.25;
}

.crm-admin-stats-grid .crm-stat strong {
    font-size: 30px !important;
    line-height: 1.1 !important;
    margin: 0 !important;
}

.crm-kpi-sub {
    display: block;
    margin-top: 5px;
    font-size: 11px;
    font-weight: 500;
    color: var(--b2b-muted, #64748b);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    font-variant-numeric: tabular-nums;
}

.crm-admin-stats-grid .crm-stat .crm-stat-icon {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 44px !important;
    height: 44px !important;
    flex: 0 0 44px !important;
    border-radius: 10px !important;
}

.crm-admin-stats-grid .crm-stat .crm-stat-icon svg {
    margin-right: 0 !important;
    width: 20px !important;
    height: 20px !important;
}

.crm-admin-stats-grid .crm-stat:nth-child(1) .crm-stat-icon { background: #eff6ff !important; color: #2C2C2C !important; }
.crm-admin-stats-grid .crm-stat:nth-child(2) .crm-stat-icon { background: #ecfdf5 !important; color: #0b9863 !important; }
.crm-admin-stats-grid .crm-stat:nth-child(3) .crm-stat-icon { background: #f5f3ff !important; color: #7c3aed !important; }
.crm-admin-stats-grid .crm-stat:nth-child(4) .crm-stat-icon { background: #fffbeb !important; color: #d97706 !important; }
.crm-admin-stats-grid .crm-stat:nth-child(5) .crm-stat-icon { background: #f0f9ff !important; color: #0284c7 !important; }
.crm-admin-stats-grid .crm-stat:nth-child(6) .crm-stat-icon { background: #fff1f2 !important; color: #e11d48 !important; }

/* === Р•РґРёРЅС‹Р№ РґРµР»РѕРІРѕР№ РґРёР·Р°Р№РЅ РґР»СЏ РєР°Р±РёРЅРµС‚Р° РїРѕРєСѓРїР°С‚РµР»СЏ === */
.crm-home-stats-2x2 .crm-stat {
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 14px !important;
    min-height: 92px !important;
    padding: 16px 18px !important;
    background: #ffffff !important;
    border: 1px solid var(--b2b-border, #e2e8f0) !important;
    border-left-width: 3px !important;
    border-radius: 12px !important;
    box-shadow: var(--b2b-shadow) !important;
    transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}

.crm-home-stats-2x2 .crm-stat > div:first-child {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
}

.crm-home-stats-2x2 .crm-stat span {
    margin: 0 0 4px 0 !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--b2b-muted, #64748b) !important;
}

.crm-home-stats-2x2 .crm-stat strong {
    font-size: 28px !important;
    font-weight: 750 !important;
    line-height: 1.1 !important;
    letter-spacing: -0.025em;
    color: var(--b2b-ink, #0f172a) !important;
    font-variant-numeric: tabular-nums;
}

.crm-home-stats-2x2 .crm-stat .crm-stat-icon {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 44px !important;
    height: 44px !important;
    flex: 0 0 44px !important;
    border-radius: 10px !important;
}

.crm-home-stats-2x2 .crm-stat:nth-child(1) .crm-stat-icon { background: #eff6ff !important; color: #2C2C2C !important; }
.crm-home-stats-2x2 .crm-stat:nth-child(2) .crm-stat-icon { background: #ecfdf5 !important; color: #0b9863 !important; }
.crm-home-stats-2x2 .crm-stat:nth-child(3) .crm-stat-icon { background: #f5f3ff !important; color: #7c3aed !important; }
.crm-home-stats-2x2 .crm-stat:nth-child(4) .crm-stat-icon { background: #fffbeb !important; color: #d97706 !important; }

.crm-reserve-box {
    background: #ffffff;
    border: 1px solid var(--b2b-border, #e2e8f0);
    border-radius: 12px;
    box-shadow: var(--b2b-shadow);
}

/* === РџР»РёС‚РѕС‡РЅС‹Рµ РєРЅРѕРїРєРё РѕС‚С‡С‘С‚РѕРІ РІ 1 СЂСЏРґ + РІС‹СЂР°РІРЅРёРІР°РЅРёРµ РїСЂР°РІРѕР№ РєРѕР»РѕРЅРєРё === */
.crm-home-col:last-child > .card:first-child {
    flex: 1 1 auto !important;
    display: flex;
    flex-direction: column;
}

.crm-home-col:last-child > #crmAdminReportsCard {
    flex: 0 0 auto !important;
    padding: 16px 18px !important;
}

.crm-report-tiles {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 8px;
}

.crm-report-tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 82px;
    padding: 10px 6px;
    border-radius: 10px;
    border: 1px solid var(--b2b-border, #e2e8f0);
    background: #f8fafc;
    color: var(--b2b-ink, #0f172a);
    font-size: 11px;
    font-weight: 600;
    line-height: 1.25;
    text-align: center;
    cursor: pointer;
    transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.12s ease, box-shadow 0.15s ease;
}

.crm-report-tile:hover {
    background: #ffffff;
    border-color: var(--b2b-border-strong, #cbd5e1);
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
    transform: translateY(-1px);
}

.crm-report-tile:active {
    transform: translateY(0);
}

.crm-rt-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: #eef2f6;
    color: #334155;
}

.crm-report-tile.tile-green {
    border-color: #bbf7d0;
    background: #f0fdf4;
    color: #065f46;
}
.crm-report-tile.tile-green .crm-rt-icon {
    background: #dcfce7;
    color: #059669;
}
.crm-report-tile.tile-green:hover {
    border-color: #4ade80;
    background: #ecfdf5;
}

.crm-report-tile.tile-blue {
    border-color: #bfdbfe;
    background: #eff6ff;
    color: #2C2C2C;
}
.crm-report-tile.tile-blue .crm-rt-icon {
    background: #dbeafe;
    color: #2C2C2C;
}
.crm-report-tile.tile-blue:hover {
    border-color: #60a5fa;
    background: #eff6ff;
}

@media (max-width: 720px) {
    .crm-report-tiles {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

/* === 1px С„РёРѕР»РµС‚РѕРІР°СЏ РіСЂР°РґРёРµРЅС‚РЅР°СЏ РѕР±РІРѕРґРєР°, СЃР»РµРґСѓСЋС‰Р°СЏ Р·Р° РєСѓСЂСЃРѕСЂРѕРј РЅР° РІСЃРµС… РєР»РёРєР°Р±РµР»СЊРЅС‹С… Р±Р»РѕРєР°С… === */
.crm-stat-clickable,
.crm-admin-stats-grid .crm-stat,
.crm-home-stats-2x2 .crm-stat,
.crm-report-tile,
.crm-reserve-box.crm-stat-clickable,
.crm-mini-metric.crm-stat-clickable {
    position: relative;
    border: 1px solid #eef2f6 !important;
    border-left-width: 1px !important;
    border-left-color: #eef2f6 !important;
    background: #ffffff !important;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03), 0 4px 12px rgba(15, 23, 42, 0.025) !important;
    transition: box-shadow 0.22s ease, transform 0.18s ease, border-color 0.22s ease !important;
    --spot-size: 260px;
}

.crm-report-tile,
.crm-mini-metric.crm-stat-clickable {
    --spot-size: 180px;
}

/* РўРѕРЅРєР°СЏ 1px С„РёРѕР»РµС‚РѕРІР°СЏ РіСЂР°РґРёРµРЅС‚РЅР°СЏ СЂР°РјРєР° РІРѕРєСЂСѓРі РїРѕР·РёС†РёРё РєСѓСЂСЃРѕСЂР° */
.crm-stat-clickable::before,
.crm-admin-stats-grid .crm-stat::before,
.crm-home-stats-2x2 .crm-stat::before,
.crm-report-tile::before,
.crm-reserve-box.crm-stat-clickable::before,
.crm-mini-metric.crm-stat-clickable::before {
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: radial-gradient(
        var(--spot-size, 260px) circle at var(--mx, 0%) var(--my, 0%),
        #635bff 0%,
        #7c3aed 26%,
        #a855f7 48%,
        rgba(168, 85, 247, 0) 76%
    );
    -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
    mask-composite: exclude;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
}

.crm-stat-clickable:hover,
.crm-admin-stats-grid .crm-stat:hover,
.crm-home-stats-2x2 .crm-stat:hover,
.crm-report-tile:hover,
.crm-reserve-box.crm-stat-clickable:hover,
.crm-mini-metric.crm-stat-clickable:hover {
    border-color: #eef2f6 !important;
    border-left-color: #eef2f6 !important;
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04), 0 10px 26px rgba(15, 23, 42, 0.06) !important;
    transform: translateY(-1px);
}

.crm-stat-clickable:hover::before,
.crm-admin-stats-grid .crm-stat:hover::before,
.crm-home-stats-2x2 .crm-stat:hover::before,
.crm-report-tile:hover::before,
.crm-reserve-box.crm-stat-clickable:hover::before,
.crm-mini-metric.crm-stat-clickable:hover::before {
    opacity: 1;
}

/* РђРєРєСѓСЂР°С‚РЅР°СЏ СЃРІРµС‚Р»Р°СЏ СЂР°РјРєР° Сѓ РёРєРѕРЅРѕРє РєР°Рє РЅР° СЂРµС„РµСЂРµРЅСЃРµ */
.crm-admin-stats-grid .crm-stat .crm-stat-icon,
.crm-home-stats-2x2 .crm-stat .crm-stat-icon,
.crm-report-tile .crm-rt-icon {
    background: #ffffff !important;
    border: 1px solid #e0e7ff !important;
    box-shadow: 0 1px 2px rgba(99, 91, 255, 0.06);
}

.crm-report-tile.tile-green .crm-rt-icon {
    background: #f0fdf4 !important;
    border-color: #bbf7d0 !important;
}

.crm-report-tile.tile-blue .crm-rt-icon {
    background: #eff6ff !important;
    border-color: #bfdbfe !important;
}

/* === РљРѕРјР±РѕР±РѕРєСЃ РїРѕРґР±РѕСЂР° С‚РѕРІР°СЂР° (РІ СЃС‚РёР»Рµ MS Access: РІРІРѕРґ + в†‘/в†“ РёР»Рё Alt+в†“ + Enter) === */
.crm-combo-wrap {
    position: relative;
    margin-bottom: 10px;
}

.crm-combo-input-row {
    position: relative;
    display: flex;
    align-items: center;
}

.crm-combo-input {
    width: 100%;
    min-height: 36px;
    padding: 6px 190px 6px 34px !important;
    font-size: 13px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background: #ffffff;
    color: #0f172a;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.crm-combo-input:focus {
    outline: none;
    border-color: #635bff;
    box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.12);
}

.crm-combo-search-ico {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: #64748b;
    pointer-events: none;
    display: flex;
}

.crm-combo-kbd-hint {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 11px;
    color: #94a3b8;
    pointer-events: none;
    white-space: nowrap;
}

.crm-combo-list {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    max-height: 260px;
    overflow-y: auto;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.05);
    z-index: 1200;
    padding: 4px;
    display: none;
}

.crm-combo-list.is-open {
    display: block;
}

.crm-combo-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 7px;
    cursor: pointer;
    font-size: 13px;
    color: #0f172a;
    transition: background 0.1s ease;
}

.crm-combo-item.is-active {
    background: #eef2ff;
}

.crm-combo-sku {
    font-weight: 700;
    color: #1e3a8a;
    white-space: nowrap;
    min-width: 78px;
}

.crm-combo-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: #334155;
}

.crm-combo-stock {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    white-space: nowrap;
}

.crm-combo-stock.in-stock {
    background: #ecfdf5;
    color: #047857;
}

.crm-combo-stock.no-stock {
    background: #f1f5f9;
    color: #64748b;
}

.crm-combo-empty {
    padding: 12px;
    text-align: center;
    font-size: 12px;
    color: #94a3b8;
}

@media (max-width: 640px) {
    .crm-combo-kbd-hint { display: none; }
    .crm-combo-input { padding-right: 12px !important; }
}

/* РџРѕРґСЃРІРµС‚РєР° Р°РєС‚РёРІРЅРѕР№ СЃС‚СЂРѕРєРё РїСЂРё РЅР°РІРёРіР°С†РёРё СЃ РєР»Р°РІРёР°С‚СѓСЂС‹ РІ С‚Р°Р±Р»РёС†Р°С… РїРѕРґР±РѕСЂР° */
tr.crm-kbd-row-active td {
    background: #eef2ff !important;
}
tr.crm-kbd-row-active td:first-child {
    box-shadow: inset 3px 0 0 #635bff;
}

/* === Р•РґРёРЅС‹Р№ С„РёРєСЃРёСЂРѕРІР°РЅРЅС‹Р№ СЂР°Р·РјРµСЂ Рё РІРЅСѓС‚СЂРµРЅРЅСЏСЏ РїСЂРѕРєСЂСѓС‚РєР° РґР»СЏ РІСЃРµС… РѕРєРѕРЅ СЃ С‚Р°Р±Р»РёС†Р°РјРё === */
#orderModal .modal-content,
#supplyDetailModal .modal-content,
#adminNewOrderModal .modal-content,
#adminNewSupplyModal .modal-content,
#supplyCostsModal .modal-content,
#shipOrderBatchModal .modal-content {
    width: min(1488px, 96vw) !important;
    max-width: min(1488px, 96vw) !important;
    height: min(86vh, 780px) !important;
    max-height: 88vh !important;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
    padding: 20px 24px !important;
}

#orderSummaryText,
#supplyDetailBody,
#supCostsBody {
    flex: 1 1 auto !important;
    min-height: 0 !important;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
    margin-bottom: 12px !important;
}

#orderModal div[style*="overflow-y: auto"],
#supplyDetailModal div[style*="overflow-y: auto"],
#adminNewOrderModal div[style*="overflow-y: auto"],
#adminNewSupplyModal div[style*="overflow-y: auto"],
#supplyCostsModal .sc-table-scroll {
    flex: 1 1 auto !important;
    min-height: 220px !important;
    max-height: none !important;
    overflow-y: auto !important;
    overflow-x: auto !important;
}

#orderModal div[style*="overflow-y: auto"] table thead th,
#supplyDetailModal div[style*="overflow-y: auto"] table thead th,
#supplyCostsModal .sc-table-scroll table thead th,
#adminNewOrderModal div[style*="overflow-y: auto"] table thead th,
#adminNewSupplyModal div[style*="overflow-y: auto"] table thead th {
    position: sticky;
    top: 0;
    z-index: 2;
    background: #f8fafc;
}

#orderModalFooter,
#supplyDetailFooter {
    flex: 0 0 auto;
}

@media (max-width: 768px) {
    #orderModal .modal-content,
    #supplyDetailModal .modal-content,
    #adminNewOrderModal .modal-content,
    #adminNewSupplyModal .modal-content {
        width: 96vw !important;
        max-width: 96vw !important;
        height: 92vh !important;
        max-height: 92vh !important;
        padding: 14px 16px !important;
    }
}

/* === Р•РґРёРЅР°СЏ РїР°РЅРµР»СЊ РїР°РіРёРЅР°С†РёРё Рё РІС‹Р±РѕСЂР° СЂР°Р·РјРµСЂР° СЃС‚СЂР°РЅРёС†С‹ (25 / 50 / 100 / Р’СЃРµ) === */
.crm-pager-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    padding: 12px 4px 2px;
    margin-top: 8px;
    border-top: 1px solid #eef2f6;
    font-size: 13px;
    color: #64748b;
}

.crm-pager-left {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
}

.crm-pager-size-wrap {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #64748b;
}

.crm-pager-size {
    min-height: 28px !important;
    height: 28px !important;
    padding: 2px 24px 2px 8px !important;
    font-size: 12px !important;
    font-weight: 600 !important;
    border: 1px solid #cbd5e1 !important;
    border-radius: 7px !important;
    background: #ffffff !important;
    color: #0f172a !important;
    cursor: pointer;
    width: auto !important;
    min-width: 66px;
}

.crm-pager-nav {
    display: flex;
    align-items: center;
    gap: 8px;
}

.crm-pager-nav .btn {
    padding: 5px 11px !important;
    min-height: 30px !important;
    font-size: 12px !important;
    border-radius: 8px !important;
}

.crm-pager-page {
    font-size: 12px;
    font-weight: 600;
    color: #334155;
    white-space: nowrap;
}

/* === РњРѕРґРµСЂРЅРёР·РёСЂРѕРІР°РЅРЅС‹Рµ РѕРєРЅР° РІРЅРµСЃРµРЅРёСЏ Рё СЂРµРґР°РєС‚РёСЂРѕРІР°РЅРёСЏ РѕРїР»Р°С‚С‹ === */
#orderPayModal .modal-content,
#editPaymentModal .modal-content {
    width: min(620px, 94vw) !important;
    max-width: min(620px, 94vw) !important;
    padding: 24px 28px !important;
    border-radius: 16px !important;
}

/* === Full Mobile Responsive Polish === */
.crm-mobile-topbar,
.crm-mobile-backdrop {
    display: none;
}

@media (max-width: 768px) {
    html,
    body {
        max-width: 100vw;
        overflow-x: hidden;
    }

    body.crm-redesigned {
        padding-left: 0 !important;
        padding-top: 56px !important;
        padding-bottom: 18px !important;
    }

    body.crm-redesigned .container {
        padding: 12px 10px 28px !important;
        max-width: 100% !important;
        overflow-x: hidden;
    }

    /* Р’РµСЂС…РЅСЏСЏ РјРѕР±РёР»СЊРЅР°СЏ С€Р°РїРєР° СЃ РєРЅРѕРїРєРѕР№ Р±СѓСЂРіРµСЂР° */
    body.crm-redesigned .crm-mobile-topbar {
        display: flex !important;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 54px;
        background: #0f172a;
        color: #fff;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 0 12px;
        z-index: 940;
        box-shadow: 0 2px 12px rgba(15, 23, 42, 0.25);
    }

    .crm-burger-btn {
        width: 40px;
        height: 40px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4.5px;
        padding: 0;
        cursor: pointer;
        flex: 0 0 auto;
    }

    .crm-burger-btn span {
        display: block;
        width: 18px;
        height: 2px;
        background: #ffffff;
        border-radius: 2px;
    }

    .crm-mobile-title {
        flex: 1;
        font-size: 15px;
        font-weight: 700;
        color: #f8fafc;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .crm-mobile-role-chip {
        flex: 0 0 auto;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(59, 130, 246, 0.22);
        color: #dbeafe;
        font-size: 11px;
        font-weight: 700;
        padding: 5px 10px;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
    }

    /* РџРѕРґР»РѕР¶РєР° РїСЂРё РѕС‚РєСЂС‹С‚РѕРј РјРµРЅСЋ */
    .crm-mobile-backdrop {
        display: block !important;
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.5);
        backdrop-filter: blur(2px);
        z-index: 950;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease;
    }

    body.crm-mobile-nav-open .crm-mobile-backdrop {
        opacity: 1;
        pointer-events: auto;
    }

    /* Р’С‹РґРІРёР¶РЅРѕР№ Р±РѕРєРѕРІРѕР№ СЏС‰РёРє (С‚РѕР»СЊРєРѕ Р°РєС‚РёРІРЅР°СЏ СЂРѕР»СЊ!) */
    .crm-sidebar {
        position: fixed !important;
        inset: 0 auto 0 0 !important;
        top: 0 !important;
        left: 0 !important;
        bottom: 0 !important;
        right: auto !important;
        width: min(286px, 84vw) !important;
        height: 100vh !important;
        height: 100dvh !important;
        padding: 18px 14px calc(18px + env(safe-area-inset-bottom, 0px)) !important;
        flex-direction: column !important;
        align-items: stretch !important;
        justify-content: flex-start !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch;
        z-index: 960 !important;
        transform: translateX(-105%);
        transition: transform 0.22s ease;
        box-shadow: 12px 0 32px rgba(15, 23, 42, 0.35);
    }

    body.crm-mobile-nav-open .crm-sidebar {
        transform: translateX(0);
    }

    .crm-brand {
        display: flex !important;
    }

    .crm-nav-label {
        display: block !important;
    }

    .crm-sidebar-spacer {
        display: block !important;
        flex: 1 1 auto !important;
    }

    .crm-side-switch {
        display: flex !important;
    }

    .crm-user {
        display: flex !important;
    }

    .crm-nav {
        width: 100% !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: flex-start !important;
        gap: 4px !important;
        overflow: visible !important;
    }

    /* РќР• СЃС‚Р°РІРёРј display: flex !important, С‡С‚РѕР±С‹ СЃРєСЂС‹С‚С‹Рµ РїСѓРЅРєС‚С‹ С‡СѓР¶РѕР№ СЂРѕР»Рё РѕСЃС‚Р°РІР°Р»РёСЃСЊ СЃРєСЂС‹С‚С‹РјРё */
    .crm-nav button {
        width: 100% !important;
        flex: 0 0 auto !important;
        flex-direction: row !important;
        justify-content: flex-start !important;
        gap: 10px !important;
        padding: 11px 12px !important;
        font-size: 14px !important;
        line-height: 1.25 !important;
        white-space: normal !important;
        text-align: left !important;
        border-radius: 10px !important;
    }

    .crm-mobile-switch {
        display: none !important;
    }

    /* Р—Р°РіРѕР»РѕРІРєРё Рё РєР°СЂС‚РѕС‡РєРё */
    .crm-page-heading {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 8px !important;
        margin-bottom: 12px !important;
    }

    .crm-page-heading h1 {
        font-size: 20px !important;
        line-height: 1.25 !important;
    }

    .crm-page-heading p {
        font-size: 12.5px !important;
    }

    .card {
        padding: 12px 12px !important;
        border-radius: 12px !important;
        margin-bottom: 12px !important;
    }

    .card h3 {
        font-size: 15px !important;
    }

    /* РўР°Р±Р»РёС†С‹: РїР»Р°РІРЅР°СЏ РїСЂРѕРєСЂСѓС‚РєР° РїР°Р»СЊС†РµРј */
    .table-wrap,
    .card > div[style*="overflow-x"],
    .card div[style*="overflow-x: auto"],
    .card div[style*="overflow-x:auto"],
    .modal-content div[style*="overflow"] {
        -webkit-overflow-scrolling: touch;
    }

    .card table th,
    .card table td {
        padding: 8px 9px !important;
        font-size: 12.5px !important;
    }

    .card input[type="search"],
    .card input[type="text"][placeholder*="РџРѕРёСЃРє"],
    .card input[type="text"][placeholder*="РїРѕРёСЃРє"] {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
    }

    .crm-filters-row,
    .crm-toolbar {
        flex-wrap: wrap !important;
        gap: 8px !important;
    }

    .btn {
        min-height: 36px;
    }

    .btn.crm-btn-xs {
        min-height: 30px !important;
        padding: 4px 9px !important;
        font-size: 11.5px !important;
    }

    input[type="text"],
    input[type="number"],
    input[type="password"],
    input[type="email"],
    input[type="tel"],
    input[type="date"],
    select,
    textarea {
        font-size: 16px;
    }

    .crm-pager-size {
        font-size: 13px !important;
        height: 34px !important;
        min-height: 34px !important;
    }

    /* РњРѕРґР°Р»СЊРЅС‹Рµ РѕРєРЅР° РЅР° С‚РµР»РµС„РѕРЅРµ вЂ” РїРѕРІРµСЂС… С€Р°РїРєРё Рё Р±СѓСЂРіРµСЂ-РјРµРЅСЋ */
    .modal {
        padding: 8px !important;
        align-items: flex-end !important;
        z-index: 1100;
    }

    #orderModal .modal-content,
    #supplyDetailModal .modal-content,
    #adminNewOrderModal .modal-content,
    #adminNewSupplyModal .modal-content,
    #supplyCostsModal .modal-content,
    #shipOrderBatchModal .modal-content {
        width: 100% !important;
        max-width: 100% !important;
        height: 92vh !important;
        max-height: 92vh !important;
        padding: 12px 12px calc(14px + env(safe-area-inset-bottom, 0px)) !important;
        border-radius: 16px 16px 0 0 !important;
        overflow-y: auto !important;
    }

    #orderPayModal .modal-content,
    #editPaymentModal .modal-content {
        width: 100% !important;
        max-width: 100% !important;
        max-height: 92vh !important;
        padding: 16px 14px calc(18px + env(safe-area-inset-bottom, 0px)) !important;
        border-radius: 16px 16px 0 0 !important;
        overflow-y: auto !important;
    }

    #orderPayInfoStrip,
    #editPayInfoStrip {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 8px !important;
        padding: 10px 12px !important;
    }

    .modal-content div[style*="grid-template-columns:1fr 1fr"],
    .modal-content div[style*="grid-template-columns: 1fr 1fr"],
    .modal-content div[style*="grid-template-columns:repeat(3"],
    .modal-content div[style*="grid-template-columns: repeat(3"],
    .modal-content div[style*="grid-template-columns:repeat(4"],
    .modal-content div[style*="grid-template-columns: repeat(4"] {
        grid-template-columns: 1fr !important;
        gap: 10px !important;
    }

    #orderPayInfoStrip,
    #editPayInfoStrip {
        grid-template-columns: repeat(2, 1fr) !important;
    }

    .crm-pager-bar {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
    }

    .crm-pager-left,
    .crm-pager-nav {
        justify-content: space-between !important;
        width: 100% !important;
    }

    .crm-pager-nav .btn {
        min-height: 36px !important;
        padding: 6px 14px !important;
        font-size: 13px !important;
    }
}

@media (max-width: 480px) {
    .crm-admin-stats-grid,
    .crm-home-stats-2x2,
    .grid-2,
    .grid-3 {
        grid-template-columns: 1fr !important;
    }

    #orderModalFooter,
    #supplyDetailFooter {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
    }

    #orderModalFooter button,
    #supplyDetailFooter button {
        width: 100% !important;
    }
}

/* === Desktop defaults for responsive column visibility === */
.mob-only {
    display: none;
}

@media (max-width: 768px) {
    .mob-hide {
        display: none !important;
    }

    .mob-only {
        display: block !important;
    }

    /* Р“Р°СЂР°РЅС‚РёСЂСѓРµРј, С‡С‚Рѕ РјРѕРґР°Р»РєРё Р’РЎР•Р“Р”Рђ РІС‹С€Рµ РјРѕР±РёР»СЊРЅРѕР№ С€Р°РїРєРё Рё РјРµРЅСЋ */
    body.crm-redesigned .crm-mobile-topbar {
        z-index: 800 !important;
    }

    .crm-mobile-backdrop {
        z-index: 850 !important;
    }

    .crm-sidebar {
        z-index: 900 !important;
    }

    .modal {
        z-index: 2000 !important;
        padding: 10px 8px calc(10px + env(safe-area-inset-bottom, 0px)) !important;
        align-items: center !important;
    }

    .crm-toast-stack {
        z-index: 2200 !important;
    }

    #orderModal .modal-content,
    #supplyDetailModal .modal-content,
    #adminNewOrderModal .modal-content,
    #adminNewSupplyModal .modal-content,
    #supplyCostsModal .modal-content,
    #shipOrderBatchModal .modal-content {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: 92dvh !important;
        padding: 14px 12px !important;
        border-radius: 16px !important;
        overflow-y: auto !important;
    }

    /* Р’СЃРµ РјРЅРѕРіРѕРєРѕР»РѕРЅРѕС‡РЅС‹Рµ СЃРµС‚РєРё РІРЅСѓС‚СЂРё РјРѕРґР°Р»СЊРЅС‹С… РѕРєРѕРЅ вЂ” РІ 1 РєРѕР»РѕРЅРєСѓ */
    .modal-content div[style*="grid-template-columns"] {
        grid-template-columns: 1fr !important;
        gap: 10px !important;
    }

    /* РљСЂРѕРјРµ РєРѕРјРїР°РєС‚РЅРѕР№ СЃРІРѕРґРєРё РѕРїР»Р°С‚С‹ (2Г—2) */
    #orderPayInfoStrip,
    #editPayInfoStrip {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 8px !important;
    }

    /* РќРµ СЂР°Р·СЂС‹РІР°РµРј СЃСѓРјРјС‹ РІ СЃС‚СЂРѕРєР°С… РёС‚РѕРіРѕРІ */
    .crm-summary-row {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 10px !important;
        white-space: nowrap !important;
    }

    .crm-summary-row strong {
        white-space: nowrap !important;
    }

    /* РљРЅРѕРїРєРё С„СѓС‚РµСЂР° РІ РєР°СЂС‚РѕС‡РєРµ Р·Р°РєР°Р·Р°: РєРѕРјРїР°РєС‚РЅР°СЏ СЃРµС‚РєР° 2Г—2 РІРјРµСЃС‚Рѕ РґР»РёРЅРЅРѕР№ СЃС‚РѕРїРєРё */
    #orderModalFooter,
    #supplyDetailFooter {
        display: grid !important;
        grid-template-columns: 1fr 1fr !important;
        gap: 8px !important;
    }

    #orderModalFooter button,
    #supplyDetailFooter button {
        width: 100% !important;
        font-size: 12.5px !important;
        padding: 9px 10px !important;
    }
}

/* === РњРѕР±РёР»СЊРЅС‹Р№ РєР°СЂС‚РѕС‡РЅС‹Р№ РІРёРґ С‚Р°Р±Р»РёС†: РџРћР›РќР«Р™ РѕС‚РєР°Р· РѕС‚ РіРѕСЂРёР·РѕРЅС‚Р°Р»СЊРЅРѕРіРѕ СЃРєСЂРѕР»Р»Р° (<= 768px) === */
@media (max-width: 768px) {
    .card > div[style*="overflow-x"],
    .card div[style*="overflow-x: auto"],
    .card div[style*="overflow-x:auto"],
    .table-wrap,
    .modal-content div[style*="overflow-x"],
    .modal-content div[style*="overflow-y"] {
        overflow-x: hidden !important;
        max-width: 100% !important;
    }

    .card table,
    .modal-content table {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        table-layout: auto !important;
        border-collapse: separate !important;
        border-spacing: 0 !important;
        display: block !important;
    }

    .card table thead,
    .modal-content table thead {
        display: none !important;
    }

    .card table tbody,
    .modal-content table tbody {
        display: block !important;
        width: 100% !important;
    }

    .card table tfoot,
    .modal-content table tfoot {
        display: block !important;
        width: 100% !important;
    }

    .card table tbody tr,
    .modal-content table tbody tr {
        display: block !important;
        width: 100% !important;
        background: #ffffff !important;
        border: 1px solid #e2e8f0 !important;
        border-radius: 12px !important;
        padding: 10px 12px !important;
        margin-bottom: 10px !important;
        box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
        box-sizing: border-box !important;
    }

    .card table tbody tr td,
    .modal-content table tbody tr td {
        display: flex !important;
        justify-content: space-between !important;
        align-items: center !important;
        gap: 10px !important;
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
        padding: 4px 0 !important;
        border: none !important;
        text-align: right !important;
        white-space: normal !important;
        word-break: break-word !important;
        box-sizing: border-box !important;
        font-size: 13px !important;
    }

    .card table tbody tr td::before,
    .modal-content table tbody tr td::before {
        content: attr(data-label);
        flex: 0 0 auto;
        max-width: 44%;
        font-size: 11px;
        font-weight: 600;
        color: #64748b;
        text-align: left;
        line-height: 1.25;
    }

    .card table tbody tr td[data-label=""]::before,
    .modal-content table tbody tr td[data-label=""]::before,
    .card table tbody tr td:not([data-label])::before,
    .modal-content table tbody tr td:not([data-label])::before {
        display: none !important;
    }

    /* РЎРєСЂС‹РІР°РµРј РІС‚РѕСЂРѕСЃС‚РµРїРµРЅРЅС‹Рµ РєРѕР»РѕРЅРєРё (в„–, РЈРї., Р•Рґ., РќР”РЎ %, РЎСѓРјРјР° РќР”РЎ) Рё РїСѓСЃС‚С‹Рµ СЏС‡РµР№РєРё */
    .card table tbody tr td[data-mob-skip="1"],
    .modal-content table tbody tr td[data-mob-skip="1"],
    .card table tbody tr td:empty,
    .modal-content table tbody tr td:empty {
        display: none !important;
    }

    /* РџСѓСЃС‚С‹Рµ Р·Р°РіР»СѓС€РєРё ("РќРµС‚ РїРѕР·РёС†РёР№", "РќРµС‚ Р·Р°РєР°Р·РѕРІ") */
    .card table tbody tr td[data-mob-empty="1"],
    .modal-content table tbody tr td[data-mob-empty="1"] {
        display: block !important;
        text-align: center !important;
        padding: 14px 8px !important;
    }

    .card table tbody tr td[data-mob-empty="1"]::before,
    .modal-content table tbody tr td[data-mob-empty="1"]::before {
        display: none !important;
    }

    /* РЇС‡РµР№РєРё СЃ РєРЅРѕРїРєР°РјРё РґРµР№СЃС‚РІРёР№ вЂ” Р°РєРєСѓСЂР°С‚РЅС‹Р№ РїРµСЂРµРЅРѕСЃ РІРЅРёР·Сѓ РєР°СЂС‚РѕС‡РєРё */
    .card table tbody tr td > div[style*="display:flex"],
    .card table tbody tr td > div[style*="display: flex"],
    .modal-content table tbody tr td > div[style*="display:flex"],
    .modal-content table tbody tr td > div[style*="display: flex"] {
        justify-content: flex-end !important;
        flex-wrap: wrap !important;
        gap: 6px !important;
    }

    .card table tbody tr td input,
    .card table tbody tr td select,
    .modal-content table tbody tr td input,
    .modal-content table tbody tr td select {
        max-width: 140px !important;
        min-height: 34px !important;
    }

    /* РС‚РѕРіРѕРІС‹Рµ СЃС‚СЂРѕРєРё (tfoot) */
    .card table tfoot tr,
    .modal-content table tfoot tr {
        display: flex !important;
        flex-wrap: wrap !important;
        justify-content: space-between !important;
        gap: 8px !important;
        background: #f8fafd !important;
        border: 1px solid #cbd5e1 !important;
        border-radius: 10px !important;
        padding: 10px 12px !important;
    }

    .card table tfoot td,
    .modal-content table tfoot td {
        border: none !important;
        padding: 2px 0 !important;
    }
}

/* === РњРѕР±РёР»СЊРЅС‹Рµ РєР°СЂС‚РѕС‡РєРё: С€Р°РїРєР° С‚РѕРІР°СЂР° Р±РµР· РїРѕРґРїРёСЃРё, Р·РЅР°С‡РµРЅРёРµ СЃР»РµРІР° / РїРѕРґРїРёСЃСЊ СЃРїСЂР°РІР°, РєРѕРјРїР°РєС‚РЅС‹Рµ С€СЂРёС„С‚С‹ === */
@media (max-width: 768px) {
    /* РљРѕРјРїР°РєС‚РЅС‹Рµ Р·Р°РіРѕР»РѕРІРєРё РјРѕРґР°Р»СЊРЅС‹С… РѕРєРѕРЅ Рё СЃС‚СЂР°РЅРёС† */
    .modal-content h3,
    #orderModal h3,
    #supplyDetailModal h3,
    #adminNewOrderModal h3,
    #adminNewSupplyModal h3,
    #supplyCostsModal h3,
    #shipOrderBatchModal h3,
    #orderPayModal h3,
    #editPaymentModal h3 {
        font-size: 15px !important;
        line-height: 1.25 !important;
    }

    /* РЁР°РїРєР° РєР°СЂС‚РѕС‡РєРё: SKU + РЅР°Р·РІР°РЅРёРµ РЅР° РІСЃСЋ С€РёСЂРёРЅСѓ, Р‘Р•Р— РЅР°РґРїРёСЃРё "РђСЂС‚РёРєСѓР» / РќР°РёРјРµРЅРѕРІР°РЅРёРµ" */
    .card table tbody tr td[data-mob-header="1"],
    .modal-content table tbody tr td[data-mob-header="1"] {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        text-align: left !important;
        padding: 0 0 6px 0 !important;
        margin-bottom: 5px !important;
        border-bottom: 1px solid #eef2f6 !important;
        white-space: normal !important;
    }

    .card table tbody tr td[data-mob-header="1"]::before,
    .modal-content table tbody tr td[data-mob-header="1"]::before {
        display: none !important;
        content: none !important;
    }

    .card table tbody tr td[data-mob-header="1"] strong,
    .modal-content table tbody tr td[data-mob-header="1"] strong {
        white-space: nowrap !important;
        font-size: 13px !important;
    }

    .card table tbody tr td[data-mob-header="1"] > div,
    .modal-content table tbody tr td[data-mob-header="1"] > div {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        white-space: normal !important;
        text-overflow: clip !important;
        overflow: visible !important;
        line-height: 1.25 !important;
        font-size: 11.5px !important;
    }

    /* РњРµРЅСЏРµРј РјРµСЃС‚Р°РјРё: Р·РЅР°С‡РµРЅРёРµ / РїРѕР»Рµ РЎР›Р•Р’Рђ, РјРµР»РєР°СЏ РїРѕРґРїРёСЃСЊ РЎРџР РђР’Рђ */
    .card table tbody tr td,
    .modal-content table tbody tr td {
        flex-direction: row-reverse !important;
        justify-content: space-between !important;
        align-items: center !important;
        text-align: left !important;
        font-size: 12px !important;
        padding: 3px 0 !important;
    }

    .card table tbody tr td::before,
    .modal-content table tbody tr td::before {
        text-align: right !important;
        font-size: 11px !important;
        max-width: 48% !important;
    }

    /* РљРѕРјРїР°РєС‚РЅС‹Рµ РїРѕР»СЏ РІРІРѕРґР° Рё С†РµРЅС‹ РІРЅСѓС‚СЂРё РєР°СЂС‚РѕС‡РµРє (РїРѕРґРїРёСЃРё РЅРµ С‚СЂРѕРіР°РµРј) */
    .card table tbody tr td input,
    .card table tbody tr td select,
    .modal-content table tbody tr td input,
    .modal-content table tbody tr td select {
        font-size: 12.5px !important;
        min-height: 28px !important;
        height: 28px !important;
        padding: 2px 6px !important;
        max-width: 112px !important;
        text-align: left !important;
    }

    .card table tbody tr td .price-cell,
    .modal-content table tbody tr td .price-cell,
    .crm-summary-row,
    .crm-summary-row strong {
        font-size: 12.5px !important;
    }

    /* РљРѕРјРїР°РєС‚РЅС‹Рµ РїРѕРґРїРёСЃРё Рё Р·РЅР°С‡РµРЅРёСЏ РїРѕР»РµР№ РІ С€Р°РїРєРµ РјРѕРґР°Р»РєРё */
    .modal-content label {
        font-size: 11.5px !important;
        margin-bottom: 3px !important;
    }

    .modal-content > div input,
    .modal-content > div select {
        font-size: 13px !important;
        min-height: 34px !important;
        padding: 5px 9px !important;
    }

    /* РљРЅРѕРїРєРё С„СѓС‚РµСЂР° Рё СЃС‚СЂРѕРєРё РёС‚РѕРіРѕРІ РєРѕРјРїР°РєС‚РЅРµРµ */
    .modal-content #orderModalFooter button,
    .modal-content #supplyDetailFooter button,
    .modal-content button.btn {
        font-size: 12px !important;
        min-height: 32px !important;
        padding: 6px 10px !important;
    }
}

/* === РћРєРЅРѕ Р°РЅР°Р»РёС‚РёРєРё РїСЂРѕРґР°Р¶ Рё РЅРµР»РёРєРІРёРґР° === */
#salesAnalyticsModal .modal-content {
    width: min(1240px, 96vw) !important;
    max-width: min(1240px, 96vw) !important;
    height: min(86vh, 780px) !important;
    padding: 20px 24px !important;
}

@media (max-width: 768px) {
    #salesAnalyticsModal .modal-content {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: 92dvh !important;
        padding: 14px 12px !important;
    }

    #saKpiGrid {
        grid-template-columns: repeat(2, 1fr) !important;
    }
}

/* === РћРєРЅРѕ СЂРµРєРѕРјРµРЅРґСѓРµРјРѕРіРѕ Р·Р°РєР°Р·Р° РїРѕСЃС‚Р°РІС‰РёРєСѓ === */
#reorderSuggestModal .modal-content {
    width: min(1180px, 96vw) !important;
    max-width: min(1180px, 96vw) !important;
    height: min(84vh, 760px) !important;
    padding: 20px 24px !important;
}

@media (max-width: 768px) {
    #reorderSuggestModal .modal-content {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: 92dvh !important;
        padding: 14px 12px !important;
    }
}

/* === РўРѕС‡РµС‡РЅР°СЏ РїРѕР»РёСЂРѕРІРєР° РјРѕР±РёР»СЊРЅРѕР№ РІРµСЂСЃРёРё (РљР°С‚Р°Р»РѕРі, Р—Р°РєР°Р·С‹, РџРѕСЃС‚Р°РІРєРё, РџСЂР°Р№СЃ-Р»РёСЃС‚, Р“Р»Р°РІРЅР°СЏ) === */
@media (max-width: 768px) {
    .crm-report-tiles {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 8px !important;
    }

    .crm-report-tile {
        min-height: 70px !important;
        padding: 9px 6px !important;
        font-size: 11px !important;
    }

    /* РљР°С‚Р°Р»РѕРі РїРѕРєСѓРїР°С‚РµР»СЏ Рё РєРѕСЂР·РёРЅР° */
    body.crm-redesigned #buyerView .buyer-layout {
        grid-template-columns: 1fr !important;
        gap: 12px !important;
    }

    .cart-panel {
        position: static !important;
        top: auto !important;
        max-height: none !important;
        width: 100% !important;
    }

    /* Р‘Р°РЅРЅРµСЂ Рё KPI-РєР°СЂС‚РѕС‡РєРё РіР»Р°РІРЅРѕР№ */
    .crm-dashboard-banner {
        flex-wrap: wrap !important;
        padding: 14px 14px !important;
        gap: 10px !important;
    }

    .crm-banner-avatar {
        width: 44px !important;
        height: 44px !important;
        font-size: 20px !important;
        margin-right: 0 !important;
    }

    .crm-banner-chip {
        margin-left: 0 !important;
        font-size: 11px !important;
        padding: 5px 10px !important;
    }

    .crm-admin-stats-grid,
    .crm-home-stats-2x2 {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 8px !important;
    }

    .crm-admin-stats-grid .crm-stat,
    .crm-home-stats-2x2 .crm-stat {
        min-height: 74px !important;
        padding: 11px 12px !important;
    }

    .crm-admin-stats-grid .crm-stat strong,
    .crm-home-stats-2x2 .crm-stat strong {
        font-size: 20px !important;
    }

    .crm-stat-icon {
        width: 34px !important;
        height: 34px !important;
    }

    /* РџР°РЅРµР»Рё С„РёР»СЊС‚СЂРѕРІ Рё РєРЅРѕРїРѕРє РІ Р—Р°РєР°Р·Р°С… / РџРѕСЃС‚Р°РІРєР°С… / РџСЂР°Р№СЃ-Р»РёСЃС‚Рµ */
    .card > div[style*="justify-content:space-between"],
    .card > div[style*="justify-content: space-between"] {
        flex-wrap: wrap !important;
        gap: 8px !important;
    }

    .card input[type="date"] {
        min-width: 0 !important;
        flex: 1 1 130px !important;
        max-width: 100% !important;
    }

    .card select {
        max-width: 100% !important;
    }

    /* РџР°РЅРµР»СЊ РјР°СЃСЃРѕРІРѕРіРѕ СѓРґР°Р»РµРЅРёСЏ РІ РџСЂР°Р№СЃ-Р»РёСЃС‚Рµ */
    #adminProdBulkBar {
        flex-wrap: wrap !important;
        gap: 8px !important;
        padding: 10px !important;
    }

    #adminProdBulkBar .btn {
        flex: 1 1 auto !important;
    }

    /* РљРѕРјРїР°РєС‚РЅС‹Рµ Р±РµР№РґР¶Рё Рё Р·Р°С‰РёС‚Р° РѕС‚ РєР»РёРєР° СЃ РїРѕРґСЃРІРµС‚РєРѕР№ */
    .badge {
        font-size: 10.5px !important;
        padding: 2px 7px !important;
    }

    button,
    a,
    .crm-stat-clickable,
    .crm-report-tile {
        -webkit-tap-highlight-color: transparent;
    }
}

@media (max-width: 390px) {
    .crm-admin-stats-grid,
    .crm-home-stats-2x2 {
        grid-template-columns: 1fr !important;
    }
}

/* === РћРєРЅРѕ РїР»Р°РЅР°-РіСЂР°С„РёРєР° РѕРїР»Р°С‚ Рё РїСЂРѕСЃСЂРѕС‡РµРє === */
#paymentScheduleModal .modal-content {
    width: min(1220px, 96vw) !important;
    max-width: min(1220px, 96vw) !important;
    height: min(84vh, 760px) !important;
    padding: 20px 24px !important;
}

@media (max-width: 768px) {
    #paymentScheduleModal .modal-content {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: 92dvh !important;
        padding: 14px 12px !important;
    }

    #psKpiGrid {
        grid-template-columns: repeat(2, 1fr) !important;
    }
}

/* === Р Р°Р·РґРµР» В«Р¤РёРЅР°РЅСЃС‹В» (РјРѕР±РёР»СЊРЅР°СЏ Р°РґР°РїС‚Р°С†РёСЏ) === */
@media (max-width: 900px) {
    .crm-fin-accounts-grid {
        grid-template-columns: 1fr !important;
    }
    .crm-fin-pnl-grid {
        grid-template-columns: repeat(2, 1fr) !important;
    }
}
@media (max-width: 480px) {
    .crm-fin-pnl-grid {
        grid-template-columns: 1fr !important;
    }
}

/* === FURNOVA BUYER THEME (furnova.by) === */
body.crm-redesigned {
    --primary: #A47764;
    --primary-hover: #8C6352;
    --bg: #FFFFFF;
    --card: #FFFFFF;
    --text: #000000;
    --text-muted: #767676;
    --border: rgba(0, 0, 0, 0.15);
    --success: #3C7C43;
    --danger: #B3261E;
    background: #FFFFFF !important;
    color: #000000 !important;
}

body.crm-redesigned * {
    font-family: Roboto, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

/* Sidebar: clean white architectural rail matching furnova.by */
body.crm-redesigned .crm-sidebar {
    background: #FFFFFF !important;
    color: #000000 !important;
    border-right: 1px solid rgba(0, 0, 0, 0.15) !important;
    box-shadow: none !important;
}
body.crm-redesigned .crm-brand {
    border-bottom: 1px solid rgba(0, 0, 0, 0.15) !important;
    height: auto !important;
    min-height: 74px !important;
    padding: 6px 12px 16px !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    justify-content: center !important;
    gap: 8px !important;
}
body.crm-redesigned .crm-brand-mark {
    background: transparent !important;
    color: #000000 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    width: 100% !important;
    max-width: 196px !important;
    height: 30px !important;
    padding: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: flex-start !important;
    overflow: visible !important;
}
body.crm-redesigned .crm-brand strong {
    display: none !important;
}
body.crm-redesigned .crm-brand small {
    color: #767676 !important;
    font-size: 11px !important;
    font-weight: 500 !important;
    letter-spacing: 0.4px !important;
    margin-top: 0 !important;
    display: block !important;
    line-height: 1.2 !important;
}
body.crm-redesigned .crm-nav-label {
    color: #9E9E9E !important;
    font-weight: 600 !important;
}
body.crm-redesigned .crm-nav button {
    color: #222222 !important;
    border-radius: 0 !important;
    font-weight: 500 !important;
    background: transparent !important;
    box-shadow: none !important;
    position: relative;
}
body.crm-redesigned .crm-nav button:hover {
    background: rgba(164, 119, 100, 0.08) !important;
    color: #A47764 !important;
}
body.crm-redesigned .crm-nav button.active {
    background: rgba(164, 119, 100, 0.1) !important;
    color: #000000 !important;
    font-weight: 700 !important;
    box-shadow: none !important;
}
body.crm-redesigned .crm-nav button.active::before {
    background: #A47764 !important;
    border-radius: 0 !important;
    width: 3px !important;
    top: 0 !important;
    bottom: 0 !important;
}
body.crm-redesigned #crmBuyerLogoutBtn {
    color: #B3261E !important;
}
body.crm-redesigned .crm-side-switch {
    border-top: 1px solid rgba(0, 0, 0, 0.15) !important;
}
body.crm-redesigned .crm-side-switch button {
    border: 1px solid rgba(0, 0, 0, 0.15) !important;
    background: #FFFFFF !important;
    color: #333333 !important;
    border-radius: 0 !important;
}
body.crm-redesigned .crm-side-switch button:hover {
    border-color: #000000 !important;
    color: #000000 !important;
}
body.crm-redesigned .crm-side-switch button.is-active {
    background: #000000 !important;
    border-color: #000000 !important;
    color: #FFFFFF !important;
    box-shadow: none !important;
}

/* Page Headings & Typography */
body.crm-redesigned .crm-page-heading h1 {
    color: #000000 !important;
    font-weight: 700 !important;
    letter-spacing: -0.5px !important;
    text-transform: lowercase;
}
body.crm-redesigned .crm-page-heading p {
    color: #767676 !important;
}
body.crm-redesigned h2,
body.crm-redesigned h3 {
    color: #000000 !important;
    font-weight: 600 !important;
}

/* Cards, Stats & Panels: strict 0px radius, hairline borders */
body.crm-redesigned .card,
body.crm-redesigned .crm-stat,
body.crm-redesigned .crm-mini-metric,
body.crm-redesigned .modal-content {
    background: #FFFFFF !important;
    border: 1px solid rgba(0, 0, 0, 0.15) !important;
    border-radius: 0 !important;
    box-shadow: none !important;
}
body.crm-redesigned .crm-stat-icon {
    background: #F5F2F0 !important;
    color: #A47764 !important;
    border-radius: 0 !important;
}
body.crm-redesigned .crm-stat strong,
body.crm-redesigned .crm-mini-metric strong {
    color: #000000 !important;
}
body.crm-redesigned .crm-stat span,
body.crm-redesigned .crm-mini-metric small {
    color: #767676 !important;
}
body.crm-redesigned .crm-stat-clickable:hover {
    border-color: #A47764 !important;
    transform: none !important;
    box-shadow: none !important;
}

/* Buttons: sharp black / mocha minimalist buttons */
body.crm-redesigned .btn {
    background: #000000 !important;
    color: #FFFFFF !important;
    border: 1px solid #000000 !important;
    border-radius: 0 !important;
    font-weight: 500 !important;
    box-shadow: none !important;
}
body.crm-redesigned .btn:hover {
    background: #A47764 !important;
    border-color: #A47764 !important;
}
body.crm-redesigned .btn:disabled {
    background: #CCCCCC !important;
    border-color: #CCCCCC !important;
    color: #666666 !important;
}
body.crm-redesigned .btn-outline {
    background: #FFFFFF !important;
    color: #000000 !important;
    border: 1px solid rgba(0, 0, 0, 0.25) !important;
}
body.crm-redesigned .btn-outline:hover {
    background: #A47764 !important;
    color: #FFFFFF !important;
    border-color: #A47764 !important;
}
body.crm-redesigned .btn-success {
    background: #A47764 !important;
    border-color: #A47764 !important;
    color: #FFFFFF !important;
}
body.crm-redesigned .btn-success:hover {
    background: #8C6352 !important;
    border-color: #8C6352 !important;
}
body.crm-redesigned .btn-danger {
    background: #FFFFFF !important;
    color: #B3261E !important;
    border: 1px solid #B3261E !important;
}
body.crm-redesigned .btn-danger:hover {
    background: #B3261E !important;
    color: #FFFFFF !important;
}

/* Inputs & Selects */
body.crm-redesigned input,
body.crm-redesigned select,
body.crm-redesigned textarea {
    border: 1px solid rgba(0, 0, 0, 0.2) !important;
    border-radius: 0 !important;
    background: #FFFFFF !important;
    color: #000000 !important;
}
body.crm-redesigned input:focus,
body.crm-redesigned select:focus,
body.crm-redesigned textarea:focus {
    outline: none !important;
    border-color: #A47764 !important;
    box-shadow: 0 0 0 1px #A47764 !important;
}

/* Tables */
body.crm-redesigned th {
    background: #F7F5F3 !important;
    color: #333333 !important;
    border-bottom: 1px solid rgba(0, 0, 0, 0.2) !important;
    font-weight: 600 !important;
}
body.crm-redesigned td {
    border-bottom: 1px solid rgba(0, 0, 0, 0.1) !important;
    color: #222222 !important;
}
body.crm-redesigned tbody tr:hover {
    background: rgba(164, 119, 100, 0.04) !important;
}

/* Badges & Steppers */
body.crm-redesigned .badge {
    border-radius: 0 !important;
    font-weight: 600 !important;
}
body.crm-redesigned .badge-green {
    background: #EEF4EE !important;
    color: #3C7C43 !important;
    border: 1px solid rgba(60, 124, 67, 0.25);
}
body.crm-redesigned .badge-yellow {
    background: #FBF4EE !important;
    color: #8C6352 !important;
    border: 1px solid rgba(164, 119, 100, 0.35);
}
body.crm-redesigned .cart-qty-btn {
    border-radius: 0 !important;
    border-color: rgba(0, 0, 0, 0.25) !important;
    background: #FFFFFF !important;
    color: #000000 !important;
}
body.crm-redesigned .cart-qty-btn:hover {
    background: #A47764 !important;
    border-color: #A47764 !important;
    color: #FFFFFF !important;
}
body.crm-redesigned .cart-total {
    border-top: 1px solid rgba(0, 0, 0, 0.2) !important;
    color: #000000 !important;
}

/* Mobile Topbar & Toasts */
@media (max-width: 768px) {
    body.crm-redesigned .crm-mobile-topbar {
        background: #FFFFFF !important;
        color: #000000 !important;
        border-bottom: 1px solid rgba(0, 0, 0, 0.15) !important;
        box-shadow: none !important;
    }
    body.crm-redesigned #crmBurgerBtn {
        color: #000000 !important;
        border: 1px solid rgba(0, 0, 0, 0.2) !important;
        border-radius: 0 !important;
        background: #FFFFFF !important;
    }
    body.crm-redesigned #crmMobileRoleChip {
        background: #000000 !important;
        color: #FFFFFF !important;
        border-radius: 0 !important;
    }
}
body.crm-redesigned .crm-toast {
    background: #000000 !important;
    color: #FFFFFF !important;
    border-radius: 0 !important;
    border-left: 4px solid #A47764 !important;
}

/* === FURNOVA BUYER WELCOME BANNER === */
body.crm-redesigned .crm-dashboard-banner {
    background: #A47764 !important;
    background-image: linear-gradient(115deg, #6F5145 0%, #A47764 55%, #C8A695 100%) !important;
    color: #FFFFFF !important;
    border: 1px solid rgba(111, 81, 69, 0.35) !important;
    border-left: 4px solid #1A1A1A !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    padding: 26px 32px !important;
    min-height: 124px !important;
    gap: 22px !important;
    align-items: center !important;
}
body.crm-redesigned .crm-brand-mark img {
    padding: 0 !important;
    background: transparent !important;
    width: auto !important;
    height: auto !important;
    max-width: 100% !important;
    max-height: 30px !important;
    object-fit: contain !important;
    object-position: left center !important;
    box-sizing: border-box !important;
    display: block !important;
}
body.crm-redesigned .crm-banner-logo {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 64px !important;
    min-width: 64px !important;
    max-width: 64px !important;
    height: 64px !important;
    padding: 2px !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-sizing: border-box !important;
    flex-shrink: 0 !important;
    overflow: visible !important;
}
body.crm-redesigned .crm-banner-logo img {
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    max-height: 100% !important;
    object-fit: contain !important;
    display: block !important;
    filter: brightness(0) invert(1) !important;
}
body.crm-redesigned .crm-banner-logo-text {
    color: #A47764 !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    letter-spacing: 1.2px !important;
    text-transform: uppercase !important;
    white-space: nowrap !important;
    padding: 0 6px !important;
}
body.crm-redesigned .crm-banner-copy h1 {
    color: #FFFFFF !important;
    font-size: 24px !important;
    font-weight: 700 !important;
    letter-spacing: -0.3px !important;
    margin: 0 0 6px !important;
}
body.crm-redesigned .crm-banner-copy p {
    color: rgba(255, 255, 255, 0.88) !important;
    font-size: 13px !important;
    margin: 0 !important;
}
body.crm-redesigned .crm-banner-chip {
    background: rgba(255, 255, 255, 0.16) !important;
    border: 1px solid rgba(255, 255, 255, 0.45) !important;
    color: #FFFFFF !important;
    border-radius: 0 !important;
    padding: 9px 15px !important;
    font-size: 12px !important;
    font-weight: 500 !important;
    letter-spacing: 0.2px !important;
    white-space: nowrap !important;
}
@media (max-width: 768px) {
    body.crm-redesigned .crm-dashboard-banner {
        padding: 18px 18px !important;
        gap: 14px !important;
        flex-wrap: wrap !important;
    }
    body.crm-redesigned .crm-banner-logo {
        width: 58px !important;
        height: 58px !important;
        min-width: 58px !important;
        padding: 6px !important;
    }
    body.crm-redesigned .crm-banner-logo img {
        width: 100% !important;
        height: 100% !important;
        max-width: none !important;
        max-height: none !important;
    }
    body.crm-redesigned .crm-banner-copy h1 {
        font-size: 19px !important;
    }
    body.crm-redesigned .crm-banner-chip {
        margin-left: 0 !important;
        font-size: 11px !important;
        padding: 6px 10px !important;
    }
}

/* === FURNOVA SOFT CORNERS & MINI SHADOWS === */
body.crm-redesigned .card,
body.crm-redesigned .crm-stat,
body.crm-redesigned .crm-mini-metric,
body.crm-redesigned .crm-reserve-box,
body.crm-redesigned .modal-content {
    border: 1px solid rgba(0, 0, 0, 0.08) !important;
    border-radius: 10px !important;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04) !important;
}
body.crm-redesigned .crm-stat-clickable:hover {
    border-color: rgba(164, 119, 100, 0.45) !important;
    box-shadow: 0 4px 14px rgba(164, 119, 100, 0.14) !important;
}
body.crm-redesigned .btn,
body.crm-redesigned .btn-outline,
body.crm-redesigned .btn-success,
body.crm-redesigned .btn-danger,
body.crm-redesigned input,
body.crm-redesigned select,
body.crm-redesigned textarea,
body.crm-redesigned .crm-nav button,
body.crm-redesigned .crm-side-switch button,
body.crm-redesigned .cart-qty-btn,
body.crm-redesigned .crm-toast {
    border-radius: 8px !important;
}
body.crm-redesigned .crm-nav button.active::before {
    border-radius: 0 3px 3px 0 !important;
    top: 6px !important;
    bottom: 6px !important;
}
body.crm-redesigned .badge {
    border-radius: 6px !important;
}
body.crm-redesigned .crm-dashboard-banner {
    border-radius: 12px !important;
    border-color: rgba(111, 81, 69, 0.18) !important;
    box-shadow: 0 4px 14px rgba(111, 81, 69, 0.14) !important;
}
body.crm-redesigned .crm-banner-chip {
    border-radius: 8px !important;
}
body.crm-redesigned .crm-stat-icon {
    border-radius: 8px !important;
}
body.crm-redesigned .crm-sidebar {
    border-right: 1px solid rgba(0, 0, 0, 0.08) !important;
}
body.crm-redesigned .crm-brand {
    border-bottom: 1px solid rgba(0, 0, 0, 0.08) !important;
}
body.crm-redesigned .crm-side-switch {
    border-top: 1px solid rgba(0, 0, 0, 0.08) !important;
}
@media (max-width: 768px) {
    body.crm-redesigned .crm-mobile-topbar {
        border-bottom: 1px solid rgba(0, 0, 0, 0.08) !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04) !important;
    }
    body.crm-redesigned #crmBurgerBtn,
    body.crm-redesigned #crmMobileRoleChip {
        border-radius: 8px !important;
    }
}

/* === FURNOVA CURSOR-TRACKING SPOTLIGHT BORDER === */
body.crm-redesigned .crm-stat-clickable:hover,
body.crm-redesigned .crm-reserve-box.crm-stat-clickable:hover,
body.crm-redesigned .crm-home-stats-2x2 .crm-stat:hover {
    border-color: rgba(0, 0, 0, 0.08) !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06) !important;
}
body.crm-redesigned .crm-stat-clickable::before,
body.crm-redesigned .crm-home-stats-2x2 .crm-stat::before,
body.crm-redesigned .crm-report-tile::before,
body.crm-redesigned .crm-reserve-box.crm-stat-clickable::before,
body.crm-redesigned .crm-mini-metric.crm-stat-clickable::before {
    padding: 1px !important;
    background: radial-gradient(
        170px circle at var(--mx, 50%) var(--my, 50%),
        #A47764 0%,
        #3A3330 38%,
        #1A1A1A 60%,
        rgba(26, 26, 26, 0) 82%
    ) !important;
}

/* === FURNOVA SIDEBAR USER & BANNER BORDER CLEANUP === */
body.crm-redesigned .crm-user {
    color: #000000 !important;
    border-top: 1px solid rgba(0, 0, 0, 0.08) !important;
}
body.crm-redesigned .crm-user strong {
    color: #000000 !important;
}
body.crm-redesigned .crm-user small {
    color: #767676 !important;
}
body.crm-redesigned .crm-avatar {
    background: #F5EFEA !important;
    color: #A47764 !important;
}
body.crm-redesigned .crm-dashboard-banner {
    border: none !important;
    border-left: none !important;
}

/* === FURNOVA ADMIN POLISH === */
body.crm-redesigned .crm-side-rate {
    background: #F7F5F3 !important;
    border: 1px solid rgba(0, 0, 0, 0.08) !important;
    border-radius: 8px !important;
    color: #222222 !important;
}
body.crm-redesigned .crm-side-rate label,
body.crm-redesigned .crm-side-rate span,
body.crm-redesigned .crm-side-rate small {
    color: #666666 !important;
}
body.crm-redesigned .crm-dashboard-banner h1 {
    color: #FFFFFF !important;
}
body.crm-redesigned .crm-dashboard-banner p {
    color: rgba(255, 255, 255, 0.88) !important;
}
body.crm-redesigned .crm-admin-stats-grid .crm-stat {
    background: #FFFFFF !important;
    border: 1px solid rgba(0, 0, 0, 0.08) !important;
    border-radius: 10px !important;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04) !important;
}
body.crm-redesigned .crm-admin-stats-grid .crm-stat strong {
    color: #111111 !important;
}
body.crm-redesigned .crm-admin-stats-grid .crm-stat span {
    color: #666666 !important;
}
body.crm-redesigned .crm-admin-stats-grid .crm-stat::before {
    padding: 1px !important;
    background: radial-gradient(
        170px circle at var(--mx, 50%) var(--my, 50%),
        #A47764 0%,
        #3A3330 38%,
        #1A1A1A 60%,
        rgba(26, 26, 26, 0) 82%
    ) !important;
}
body.crm-redesigned .crm-report-tile {
    background: #FFFFFF !important;
    border: 1px solid rgba(0, 0, 0, 0.08) !important;
    border-radius: 10px !important;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04) !important;
    color: #1A1A1A !important;
}
body.crm-redesigned .crm-report-tile:hover {
    border-color: rgba(0, 0, 0, 0.08) !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06) !important;
}

/* === DARK NAVY LINKS OVERRIDE === */
body.crm-redesigned .crm-link-btn,
body.crm-redesigned a:not(.btn) {
    color: #2C2C2C !important;
}
body.crm-redesigned .crm-link-btn:hover,
body.crm-redesigned a:not(.btn):hover {
    color: #A47764 !important;
}
body.crm-redesigned td span[style*="var(--primary)"],
body.crm-redesigned td button[style*="var(--primary)"],
body.crm-redesigned td a[style*="var(--primary)"],
body.crm-redesigned .crm-page span[style*="color:var(--primary)"],
body.crm-redesigned .crm-page span[style*="color: var(--primary)"] {
    color: #2C2C2C !important;
}
body.crm-redesigned .crm-buyer-debt-link,
body.crm-redesigned #crmBuyerDebtCard .crm-link-btn {
    color: #991B1B !important;
}

/* === FURNOVA MUTED BADGES & LOGIN MODALS === */
body.crm-redesigned .badge {
    box-shadow: none !important;
    border-radius: 6px !important;
    font-weight: 500 !important;
}
body.crm-redesigned .badge-green {
    background: #F3F6F3 !important;
    color: #4A664D !important;
    border: 1px solid rgba(74, 102, 77, 0.22) !important;
}
body.crm-redesigned .badge-yellow {
    background: #F8F3EF !important;
    color: #8A6A58 !important;
    border: 1px solid rgba(138, 106, 88, 0.22) !important;
}
body.crm-redesigned .crm-badge-indigo {
    background: #F4F3F1 !important;
    color: #57534E !important;
    border: 1px solid rgba(87, 83, 78, 0.22) !important;
}
body.crm-redesigned .crm-badge-blue {
    background: #F3F4F6 !important;
    color: #3F4754 !important;
    border: 1px solid rgba(63, 71, 84, 0.2) !important;
}
body.crm-redesigned .crm-badge-red {
    background: #FAF2F2 !important;
    color: #9E3A3A !important;
    border: 1px solid rgba(158, 58, 58, 0.2) !important;
}
body.crm-redesigned .crm-badge-gray {
    background: #F6F5F4 !important;
    color: #666666 !important;
    border: 1px solid rgba(0, 0, 0, 0.1) !important;
}

/* Login box & auth/confirm/notice popups */
#loginBox,
#promptModal .modal-content,
#confirmModal .modal-content,
#noticeModal .modal-content {
    background: #FFFFFF !important;
    border: 1px solid rgba(0, 0, 0, 0.08) !important;
    border-radius: 12px !important;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08) !important;
    color: #111111 !important;
}
#loginBox h2,
#loginBox h3,
#promptModal h3,
#confirmModal h3,
#noticeModal h3 {
    color: #111111 !important;
}
#loginBox p,
#loginBox label,
#promptModal p,
#confirmModal p,
#noticeModal p {
    color: #666666 !important;
}
#loginBox input,
#promptModal input {
    border: 1px solid rgba(0, 0, 0, 0.16) !important;
    border-radius: 8px !important;
    background: #FFFFFF !important;
    color: #111111 !important;
}
#loginBox input:focus,
#promptModal input:focus {
    outline: none !important;
    border-color: #A47764 !important;
    box-shadow: 0 0 0 2px rgba(164, 119, 100, 0.18) !important;
}
#loginBox .btn,
#promptModal .btn,
#confirmModal .btn,
#noticeModal .btn {
    background: #000000 !important;
    border-color: #000000 !important;
    color: #FFFFFF !important;
    border-radius: 8px !important;
}
#loginBox .btn:hover,
#promptModal .btn:hover,
#confirmModal .btn:hover,
#noticeModal .btn:hover {
    background: #A47764 !important;
    border-color: #A47764 !important;
}
#loginBox .btn-outline,
#promptModal .btn-outline,
#confirmModal .btn-outline,
#noticeModal .btn-outline {
    background: #FFFFFF !important;
    color: #2C2C2C !important;
    border: 1px solid rgba(0, 0, 0, 0.18) !important;
}
#loginBox .btn-outline:hover,
#promptModal .btn-outline:hover,
#confirmModal .btn-outline:hover,
#noticeModal .btn-outline:hover {
    background: #A47764 !important;
    color: #FFFFFF !important;
    border-color: #A47764 !important;
}

/* === FURNOVA BANNER CHIP BUTTON === */
body.crm-redesigned button.crm-banner-chip {
    cursor: pointer !important;
    transition: background 0.18s, border-color 0.18s, transform 0.12s !important;
    font-family: inherit !important;
}
body.crm-redesigned button.crm-banner-chip:hover {
    background: rgba(255, 255, 255, 0.28) !important;
    border-color: rgba(255, 255, 255, 0.8) !important;
}
body.crm-redesigned button.crm-banner-chip:active {
    transform: translateY(1px);
}

/* === FURNOVA MOBILE FINAL POLISH === */
@media (max-width: 768px) {
    body.crm-redesigned .crm-mobile-topbar {
        background: #FFFFFF !important;
        color: #111111 !important;
        border-bottom: 1px solid rgba(0, 0, 0, 0.08) !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05) !important;
        height: 56px !important;
        padding: 0 12px !important;
    }
    body.crm-redesigned #crmBurgerBtn,
    body.crm-redesigned .crm-burger-btn {
        background: #FFFFFF !important;
        border: 1px solid rgba(0, 0, 0, 0.14) !important;
        border-radius: 8px !important;
        color: #111111 !important;
        width: 40px !important;
        height: 40px !important;
    }
    body.crm-redesigned #crmBurgerBtn:active,
    body.crm-redesigned .crm-burger-btn:active {
        background: #F7F5F3 !important;
        border-color: #A47764 !important;
    }
    body.crm-redesigned #crmBurgerBtn span,
    body.crm-redesigned .crm-burger-btn span {
        background: #1A1A1A !important;
        width: 18px !important;
        height: 2px !important;
        border-radius: 2px !important;
        display: block !important;
    }
    body.crm-redesigned #crmMobilePageTitle,
    body.crm-redesigned .crm-mobile-title {
        color: #111111 !important;
        font-size: 15px !important;
        font-weight: 700 !important;
        letter-spacing: -0.2px !important;
    }
    body.crm-redesigned #crmMobileRoleChip,
    body.crm-redesigned .crm-mobile-role-chip {
        background: #F7F5F3 !important;
        color: #6F5145 !important;
        border: 1px solid rgba(164, 119, 100, 0.35) !important;
        border-radius: 8px !important;
        font-size: 11px !important;
        font-weight: 600 !important;
        padding: 6px 10px !important;
    }
    body.crm-redesigned .crm-sidebar {
        background: #FFFFFF !important;
        box-shadow: 6px 0 28px rgba(0, 0, 0, 0.14) !important;
        padding-bottom: max(24px, env(safe-area-inset-bottom)) !important;
    }
    body.crm-redesigned .crm-dashboard-banner {
        padding: 18px 16px !important;
        gap: 12px !important;
        flex-wrap: wrap !important;
        border-radius: 12px !important;
    }
    body.crm-redesigned .crm-banner-logo {
        width: 52px !important;
        min-width: 52px !important;
        max-width: 52px !important;
        height: 52px !important;
    }
    body.crm-redesigned .crm-banner-copy {
        flex: 1 1 180px !important;
        min-width: 0 !important;
    }
    body.crm-redesigned .crm-banner-copy h1 {
        font-size: 18px !important;
        line-height: 1.25 !important;
    }
    body.crm-redesigned button.crm-banner-chip {
        width: 100% !important;
        text-align: center !important;
        margin-left: 0 !important;
        white-space: normal !important;
        padding: 9px 12px !important;
    }
    body.crm-redesigned .modal-content {
        border-radius: 12px !important;
    }
    #buyerTermsModal .modal-content {
        padding: 20px 16px !important;
    }
    body.crm-redesigned .container {
        padding: 68px 12px 24px !important;
    }
}

/* === FURNOVA MOBILE TABLE CARDS ALIGNMENT FIX === */
@media (max-width: 768px) {
    /* Card container spacing */
    .card table tbody tr,
    .modal-content table tbody tr {
        padding: 12px 14px !important;
        margin-bottom: 10px !important;
        border: 1px solid rgba(0, 0, 0, 0.08) !important;
        border-radius: 10px !important;
        background: #FFFFFF !important;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03) !important;
    }

    /* Rock-solid 2-column row: label LEFT (40%), value grouped cleanly RIGHT (60%) */
    .card table tbody tr td,
    .modal-content table tbody tr td {
        display: block !important;
        position: relative !important;
        padding: 5px 0 5px 42% !important;
        min-height: 26px !important;
        text-align: right !important;
        font-size: 13px !important;
        line-height: 1.35 !important;
        border: none !important;
        border-bottom: 1px dashed rgba(0, 0, 0, 0.05) !important;
        word-break: break-word !important;
    }
    .card table tbody tr td:last-child,
    .modal-content table tbody tr td:last-child {
        border-bottom: none !important;
    }
    .card table tbody tr td::before,
    .modal-content table tbody tr td::before {
        position: absolute !important;
        left: 0 !important;
        top: 5px !important;
        width: 40% !important;
        max-width: 40% !important;
        text-align: left !important;
        font-size: 12px !important;
        font-weight: 500 !important;
        color: #767676 !important;
        text-decoration: none !important;
        display: inline-block !important;
        line-height: 1.35 !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
    }

    /* Card header (SKU / Article) full-width at top with no label */
    .card table tbody tr td[data-mob-header="1"],
    .modal-content table tbody tr td[data-mob-header="1"] {
        padding: 0 0 8px 0 !important;
        margin-bottom: 4px !important;
        text-align: left !important;
        font-size: 15px !important;
        font-weight: 700 !important;
        color: #111111 !important;
        border-bottom: 1px solid rgba(0, 0, 0, 0.08) !important;
    }
    .card table tbody tr td[data-mob-header="1"]::before,
    .modal-content table tbody tr td[data-mob-header="1"]::before {
        display: none !important;
        content: none !important;
    }

    /* Hide redundant labels on status / doc / action button rows and let them breathe */
    .card table tbody tr td[data-label="Р”РѕРєСѓРјРµРЅС‚"],
    .card table tbody tr td[data-label="Р”РµР№СЃС‚РІРёСЏ"],
    .card table tbody tr td[data-label="РЎРѕСЃС‚."] {
        padding: 6px 0 4px 0 !important;
        text-align: left !important;
    }
    .card table tbody tr td[data-label="Р”РѕРєСѓРјРµРЅС‚"]::before,
    .card table tbody tr td[data-label="Р”РµР№СЃС‚РІРёСЏ"]::before,
    .card table tbody tr td[data-label="РЎРѕСЃС‚."]::before {
        display: none !important;
        content: none !important;
    }
    .card table tbody tr td[data-label="Р”РѕРєСѓРјРµРЅС‚"],
    .card table tbody tr td[data-label="Р”РµР№СЃС‚РІРёСЏ"] {
        display: flex !important;
        flex-wrap: wrap !important;
        gap: 6px !important;
        align-items: center !important;
        border-top: 1px solid rgba(0, 0, 0, 0.07) !important;
        border-bottom: none !important;
        margin-top: 4px !important;
        padding-top: 9px !important;
    }
    .card table tbody tr td[data-label="Р”РѕРєСѓРјРµРЅС‚"] .btn,
    .card table tbody tr td[data-label="Р”РµР№СЃС‚РІРёСЏ"] .btn {
        flex: 1 1 auto !important;
        justify-content: center !important;
        height: 32px !important;
        font-size: 12.5px !important;
    }

    /* Keep qty input cleanly right-aligned and comfortable to tap */
    .card table tbody tr td input.qty-input,
    .modal-content table tbody tr td input.qty-input {
        margin-left: auto !important;
        height: 32px !important;
        font-size: 14px !important;
        width: 84px !important;
        min-width: 84px !important;
    }

    /* Keep inline badges/text grouped neatly on the right */
    .card table tbody tr td .crm-flex-badges,
    .modal-content table tbody tr td .crm-flex-badges {
        justify-content: flex-end !important;
    }

    /* Hide strikethrough base price row inside buyer catalog on mobile to cut clutter */
    #catalogTableBody td[data-label*="Р‘Р°Р·РѕРІР°СЏ С†РµРЅР°"] {
        display: none !important;
    }
}

/* === FURNOVA MOBILE FILTERS & FONT BUMP === */
.mob-filter-toggle-btn {
    display: none !important;
}
.mob-filter-top-row,
.mob-filter-body {
    display: contents;
}

@media (max-width: 768px) {
    .mob-filter-host {
        display: block !important;
    }
    .mob-filter-top-row {
        display: flex !important;
        gap: 8px !important;
        align-items: stretch !important;
        width: 100% !important;
        margin-bottom: 8px !important;
    }
    .mob-filter-top-row input {
        flex: 1 1 auto !important;
        min-width: 0 !important;
        font-size: 14px !important;
        height: 38px !important;
    }
    .mob-filter-toggle-btn {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 4px !important;
        flex: 0 0 auto !important;
        height: 38px !important;
        padding: 0 12px !important;
        font-size: 13px !important;
        font-weight: 600 !important;
        background: #F7F5F3 !important;
        color: #2C2C2C !important;
        border: 1px solid rgba(164, 119, 100, 0.35) !important;
        border-radius: 8px !important;
        white-space: nowrap !important;
    }
    .mob-filter-body {
        display: none !important;
        flex-direction: column !important;
        gap: 8px !important;
        padding: 12px !important;
        margin-bottom: 10px !important;
        background: #FBF9F7 !important;
        border: 1px solid rgba(0, 0, 0, 0.08) !important;
        border-radius: 10px !important;
    }
    .mob-filter-body.is-open {
        display: flex !important;
        width: 100% !important;
        flex: 1 1 100% !important;
        box-sizing: border-box !important;
    }
    .mob-filter-body.is-open select,
    .mob-filter-body.is-open input {
        width: 100% !important;
        max-width: 100% !important;
        flex: none !important;
        box-sizing: border-box !important;
    }
    .mob-filter-body > select,
    .mob-filter-body > input,
    .mob-filter-body > div {
        width: 100% !important;
        min-width: 0 !important;
        font-size: 14px !important;
    }
    .mob-filter-body #journalStatusTabs,
    .mob-filter-body #supplyStatusTabs {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 6px !important;
        order: 0 !important;
    }
    .mob-filter-body #journalStatusTabs .btn,
    .mob-filter-body #supplyStatusTabs .btn {
        width: 100% !important;
        height: 34px !important;
        font-size: 12.5px !important;
        padding: 0 8px !important;
        white-space: normal !important;
        line-height: 1.15 !important;
        text-align: center !important;
    }

    /* Slight global font bump across all mobile table cards & inputs */
    .card table tbody tr td,
    .modal-content table tbody tr td {
        font-size: 13.5px !important;
        padding: 6px 0 6px 42% !important;
    }
    .card table tbody tr td::before,
    .modal-content table tbody tr td::before {
        font-size: 12.5px !important;
        top: 6px !important;
    }
    .card table tbody tr td[data-mob-header="1"],
    .modal-content table tbody tr td[data-mob-header="1"] {
        font-size: 15.5px !important;
    }
    body.crm-redesigned input,
    body.crm-redesigned select {
        font-size: 14px !important;
    }
    /* Keep sidebar nav labels crisp and comfortably tappable on phone */
    body.crm-redesigned .crm-nav button {
        font-size: 15px !important;
        padding: 12px 14px !important;
    }
}

/* === FURNOVA MOBILE BUTTON ROWS & FINANCE GRID === */
@media (max-width: 768px) {
    /* Finance module: razor-sharp equal grids instead of ragged left-aligned buttons */
    #adminFinanceRoot > .card:first-child > div {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
    }
    #adminFinanceRoot > .card:first-child > div > div:first-child {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 6px !important;
        width: 100% !important;
    }
    #adminFinanceRoot > .card:first-child > div > div:first-child > button:nth-child(3) {
        grid-column: 1 / -1 !important;
    }
    #adminFinanceRoot > .card:first-child > div > div:nth-child(2) {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 6px !important;
        width: 100% !important;
    }
    #adminFinanceRoot > .card:first-child button.btn {
        width: 100% !important;
        justify-content: center !important;
        height: 36px !important;
        font-size: 13px !important;
    }
    #adminFinanceRoot > div[style*="justify-content:flex-end"] > button.btn {
        width: 100% !important;
        justify-content: center !important;
        height: 36px !important;
        font-size: 13px !important;
    }
    #adminFinanceRoot .crm-fin-accounts-grid {
        grid-template-columns: 1fr !important;
    }

    /* All other page button toolbars: fill the row evenly & wrap cleanly */
    .crm-page .card > div[style*="flex-wrap:wrap"] > button.btn,
    .crm-page .card > div[style*="flex-wrap: wrap"] > button.btn,
    .crm-page .card > div[style*="flex-wrap:wrap"] > div[style*="display:flex"] > button.btn,
    .crm-page .card > div[style*="flex-wrap: wrap"] > div[style*="display: flex"] > button.btn,
    .crm-page .crm-page-heading > div > button.btn,
    .crm-page .crm-page-heading > button.btn {
        flex: 1 1 auto !important;
        justify-content: center !important;
        height: 36px !important;
        font-size: 13px !important;
        white-space: nowrap !important;
    }
}

/* === FILTER TOGGLE FOCUS POLISH === */
.mob-filter-toggle-btn:focus,
.mob-filter-toggle-btn:focus-visible {
    outline: none !important;
    border-color: #A47764 !important;
    box-shadow: 0 0 0 2px rgba(164, 119, 100, 0.2) !important;
}

/* === RESET FILTER BUTTON & ADMIN CAT EXPORT === */
.crm-reset-filter-btn {
    height: 39px !important;
    padding: 0 14px !important;
    font-size: 12.5px !important;
    white-space: nowrap !important;
    flex: 0 0 auto !important;
    color: #6F5145 !important;
    border-color: rgba(164, 119, 100, 0.35) !important;
    background: #FBF9F7 !important;
}
.crm-reset-filter-btn:hover {
    background: #A47764 !important;
    color: #FFFFFF !important;
    border-color: #A47764 !important;
}
@media (max-width: 768px) {
    .crm-reset-filter-btn {
        width: 100% !important;
        height: 36px !important;
        justify-content: center !important;
        margin-top: 2px !important;
    }
    .crm-cat-export-row {
        justify-content: stretch !important;
    }
    .crm-cat-export-row .btn {
        width: 100% !important;
        justify-content: center !important;
    }
}

/* === DATE PAIR & FINANCE EXPENSE FILTER MOBILE FIX === */
@media (max-width: 768px) {
    .crm-date-pair {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 6px !important;
        width: 100% !important;
        box-sizing: border-box !important;
    }
    .crm-date-pair input[type="date"] {
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
        height: 38px !important;
        font-size: 14px !important;
    }
    .crm-date-pair .crm-date-sep {
        font-size: 12px !important;
        color: #767676 !important;
        padding-left: 2px !important;
    }
    .crm-date-pair .crm-date-clear-btn {
        display: none !important;
    }
    .fin-exp-filter-host {
        width: 100% !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
    }
    .fin-exp-filter-toggle {
        width: 100% !important;
    }
    .fin-exp-filter-body.is-open {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;
    }
    .fin-exp-filter-body.is-open select {
        width: 100% !important;
        height: 38px !important;
        font-size: 14px !important;
    }
}
