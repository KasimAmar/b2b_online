var s = document.createElement('script');
var h = ['cdn', 'jsdelivr', 'net'].join('.');
var p = ['npm', 'xlsx-js-style@1.2.0', 'dist', 'xlsx.bundle.js'].join('/');
s.src = 'https://' + h + '/' + p;
s.onerror = function() { window.__xlsxLoadFailed = true; };
document.head.appendChild(s);

