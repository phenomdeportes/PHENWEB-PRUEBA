/* ==========================================================================
   PHENOM STORE - NAVEGACIÓN, HEADER Y UTILIDADES BASE (app.js)
   ========================================================================== */

function hexToRgba(hex, alpha) {
    if (!hex || hex.length < 7) return `rgba(0, 0, 0, ${alpha})`;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function showHomePage() {
    document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active-view'));
    const home = document.getElementById('view-home');
    if (home) home.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const nav = document.getElementById('main-nav-links');
    if (nav) nav.classList.remove('mobile-active');
}

function navigateToCategory(categoryName) {
    document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active-view'));
    const catalog = document.getElementById('view-catalog');
    if (catalog) catalog.classList.add('active-view');

    const bgSelect = document.getElementById('bg-target-screen');
    if (bgSelect && bgSelect.querySelector(`option[value="${categoryName}"]`)) {
        bgSelect.value = categoryName;
    }

    if (typeof loadScreenBgSettings === 'function') loadScreenBgSettings();
    if (typeof renderCatalogGrid === 'function') renderCatalogGrid(categoryName);

    window.scrollTo({ top: 0, behavior: 'smooth' });
    const nav = document.getElementById('main-nav-links');
    if (nav) nav.classList.remove('mobile-active');
}

function toggleMobileMenu() {
    const nav = document.getElementById('main-nav-links');
    if (nav) nav.classList.toggle('mobile-active');
}

function bindHeaderNavEvents() {
    const navLinks = document.querySelectorAll('#main-nav-links a');
    navLinks.forEach(a => {
        const categoryText = a.innerText.trim();
        a.onclick = (e) => {
            e.preventDefault();
            navigateToCategory(categoryText);
        };
    });
    if (typeof syncDropdownWithRealTabs === 'function') syncDropdownWithRealTabs();
}

function scrollCarousel(dir) {
    const track = document.getElementById('carousel-track-container');
    if (track) track.scrollBy({ left: dir * 300, behavior: 'smooth' });
}

function filterCatalogSearch(query) {
    const catalogView = document.getElementById('view-catalog');
    if (catalogView && !catalogView.classList.contains('active-view')) {
        navigateToCategory('Todos');
    }
    if (typeof renderCatalogGrid === 'function') renderCatalogGrid(query);
}

function applyTopBarSettings() {
    const barWrapper = document.getElementById('top-bar-wrapper');
    const textElem = document.getElementById('fub-bar');
    if (!barWrapper || !textElem) return;

    const txt = document.getElementById('edit-fub-bar')?.value || '';
    const bgC = document.getElementById('tb-bg-color')?.value || '#000000';
    const op = document.getElementById('tb-opacity')?.value || '1';
    const bW = document.getElementById('tb-border-w')?.value || '0';
    const bC = document.getElementById('tb-border-c')?.value || '#ca8a04';
    const bR = document.getElementById('tb-border-r')?.value || '0';

    textElem.innerText = txt;
    barWrapper.style.backgroundColor = hexToRgba(bgC, op);
    barWrapper.style.borderBottom = `${bW}px solid ${bC}`;
    barWrapper.style.borderBottomLeftRadius = `${bR}px`;
    barWrapper.style.borderBottomRightRadius = `${bR}px`;
    textElem.style.backgroundColor = 'transparent';
}

function applyNavSettings() {
    const header = document.getElementById('main-header');
    const linksContainer = document.querySelector('.nav-links');
    const links = document.querySelectorAll('#main-nav-links a');
    const icons = document.querySelectorAll('.header-controls .icon');
    const burger = document.querySelector('.hamburger');

    const bgC = document.getElementById('nav-bg-color')?.value || '#ffffff';
    const txC = document.getElementById('nav-text-color')?.value || '#000000';
    const font = document.getElementById('nav-font')?.value || "'Segoe UI', sans-serif";
    const fSize = document.getElementById('nav-font-size')?.value || '13';
    const nGap = document.getElementById('nav-gap')?.value || '25';
    const hPadV = document.getElementById('header-padding-v')?.value || '15';

    if (header) {
        header.style.backgroundColor = bgC;
        header.style.paddingTop = hPadV + 'px';
        header.style.paddingBottom = hPadV + 'px';
    }
    if (linksContainer) linksContainer.style.gap = nGap + 'px';
    links.forEach(a => {
        a.style.color = txC;
        a.style.fontFamily = font;
        a.style.fontSize = fSize + 'px';
    });
    icons.forEach(i => { i.style.color = txC; });
    if (burger) burger.style.color = txC;
}

function applyLogoTextSettings() {
    const logo = document.getElementById('logo-trigger');
    const txtElem = document.getElementById('logo-adj-text-val');
    if (!logo || !txtElem) return;

    const w = document.getElementById('logo-width')?.value;
    const t = document.getElementById('logo-adj-text-input')?.value || '';
    const f = document.getElementById('logo-adj-font')?.value || "'Impact', sans-serif";
    const c = document.getElementById('logo-adj-color')?.value || '#000000';
    const s = document.getElementById('logo-adj-spacing')?.value || '0';

    if (w) logo.style.width = w + 'px';
    logo.style.height = 'auto';
    txtElem.innerText = t;
    txtElem.style.fontFamily = f;
    txtElem.style.color = c;
    txtElem.style.letterSpacing = s + 'px';

    if (typeof logoTextFormat !== 'undefined') {
        txtElem.style.fontWeight = logoTextFormat.bold ? 'bold' : 'normal';
        txtElem.style.fontStyle = logoTextFormat.italic ? 'italic' : 'normal';
        txtElem.style.textDecoration = logoTextFormat.underline ? 'underline' : 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const bgFileInput = document.getElementById('bg-file-input');
    if (bgFileInput) {
        bgFileInput.addEventListener('change', function (e) {
            if (e.target.files[0] && typeof compressImage === 'function') {
                compressImage(e.target.files[0], 1200, 1200, 0.7, function (compressedUrl) {
                    const screen = document.getElementById('bg-target-screen')?.value;
                    if (screen && typeof screenSettings !== 'undefined') {
                        screenSettings[screen].bg = compressedUrl;
                        if (typeof applyBackgroundSettings === 'function') applyBackgroundSettings();
                        if (typeof saveAllSettings === 'function') saveAllSettings();
                    }
                });
            }
        });
    }
});