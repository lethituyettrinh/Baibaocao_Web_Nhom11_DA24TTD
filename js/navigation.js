// ================================================================
// 3CÊM - Thanh điều hướng dùng chung cho toàn bộ website
// ================================================================

(function () {
    "use strict";

    var navigationRoot = document.getElementById("siteNavigation");

    if (!navigationRoot) {
        return;
    }

    var activePage = document.body.dataset.page || "";
    var commonHeader = window.ThreeCemCommon;
    var dropdownLinkClasses = "block rounded-xl px-4 py-2.5 text-xs font-medium hover:bg-rose-50 hover:text-rose-600";
    var categoryLinks = commonHeader ? commonHeader.createCategoryLinks(dropdownLinkClasses) : "";
    var navigationItems = [
        { key: "home", label: "Trang chủ", href: "index.html?popup=seen" },
        { key: "products", label: "Sản phẩm", href: "products.html" },
        { key: "collections", label: "Bộ sưu tập", href: "collections.html" },
        { key: "promotions", label: "Khuyến mãi", href: "promotion.html" },
        { key: "blog", label: "Blog làm đẹp", href: "blog.html" },
        { key: "about", label: "Về chúng tôi", href: "about.html" },
        { key: "contact", label: "Liên hệ", href: "contact.html" }
    ];
    var contact = window.StoreData && window.StoreData.contact ? window.StoreData.contact : {};

    function createDesktopLink(item) {
        var isActive = item.key === activePage;
        var activeAttributes = isActive ? ' aria-current="page" style="color:#DB2777"' : "";
        var underline = isActive ? '<span class="absolute bottom-5 left-0 h-px w-full" style="background-color:#EC4899"></span>' : "";
        var productArrow = item.key === "products" ? '<svg class="ml-1 h-3 w-3" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 8 4 4 4-4"/></svg>' : "";

        if (item.key === "products") {
            return [
                '<li class="group relative">',
                '<a class="relative flex items-center py-7 text-[13px] font-medium text-neutral-700 transition hover:text-rose-600" href="products.html" aria-haspopup="true"' + activeAttributes + '>' + item.label + productArrow + underline + '</a>',
                '<div class="invisible absolute left-1/2 top-[70px] z-50 max-h-[70vh] w-64 -translate-x-1/2 translate-y-2 overflow-y-auto rounded-2xl border border-rose-100 bg-white p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">',
                '<a class="' + dropdownLinkClasses + '" href="products.html">Tất cả sản phẩm</a>',
                categoryLinks,
                '</div></li>'
            ].join("");
        }

        return '<li><a class="relative flex items-center py-7 text-[13px] font-medium text-neutral-700 transition hover:text-rose-600" href="' + item.href + '"' + activeAttributes + '>' + item.label + productArrow + underline + "</a></li>";
    }

    function createMobileLink(item) {
        var isActive = item.key === activePage;
        var activeClasses = isActive ? " bg-rose-50 text-rose-600" : " text-neutral-700 hover:bg-rose-50 hover:text-rose-600";
        var currentAttribute = isActive ? ' aria-current="page"' : "";

        if (item.key === "products") {
            return [
                '<li>',
                '<div class="flex items-center rounded-xl' + activeClasses + '">',
                '<a class="min-w-0 flex-1 px-4 py-3 font-medium" href="products.html"' + currentAttribute + '>Sản phẩm</a>',
                '<button class="mr-2 flex h-9 w-9 items-center justify-center rounded-lg" type="button" data-mobile-product-toggle aria-label="Mở danh mục sản phẩm" aria-expanded="false"><svg class="h-4 w-4 transition" data-dropdown-arrow viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 8 4 4 4-4"/></svg></button>',
                '</div>',
                '<div class="ml-4 hidden border-l border-rose-100 pl-3" data-mobile-product-menu>',
                '<a class="' + dropdownLinkClasses + '" href="products.html">Tất cả sản phẩm</a>',
                categoryLinks,
                '</div></li>'
            ].join("");
        }
        return '<li><a class="block rounded-xl px-4 py-3 font-medium transition' + activeClasses + '" href="' + item.href + '"' + currentAttribute + ">" + item.label + "</a></li>";
    }

    var desktopLinks = navigationItems.map(createDesktopLink).join("");
    var mobileLinks = navigationItems.map(createMobileLink).join("");
    var productAnnouncement = [
        '<aside class="max-h-16 overflow-hidden bg-gradient-to-r from-rose-300 via-pink-300 to-rose-300 text-white transition-all duration-300" id="siteAnnouncement" data-header-announcement aria-label="Thông báo cửa hàng">',
        '  <div class="mx-auto grid max-w-[1440px] grid-cols-1 items-center px-4 py-2 text-center text-[11px] font-medium sm:grid-cols-3 sm:text-xs">',
        '    <p>Miễn phí vận chuyển cho đơn từ 499K</p>',
        '    <p class="hidden sm:block">Chính hãng 100% · An tâm mua sắm</p>',
        '    <button class="hidden hover:underline sm:block" type="button" data-account-modal-trigger>Đăng nhập/Đăng ký</button>',
        "  </div>",
        "</aside>"
    ].join("");
    var defaultAnnouncement = [
        '<aside class="max-h-16 overflow-hidden bg-gradient-to-r from-rose-300 via-pink-300 to-rose-300 text-white transition-all duration-300" id="siteAnnouncement" data-header-announcement aria-label="Thông báo cửa hàng">',
        '  <div class="mx-auto flex max-w-[1440px] items-center justify-center px-4 py-2 text-center text-[11px] font-medium sm:justify-between sm:text-xs">',
        '    <p>Miễn phí vận chuyển đơn từ 499.000đ</p>',
        '    <div class="hidden items-center gap-5 sm:flex">',
        '      <button class="transition hover:text-rose-700" type="button" data-account-modal-trigger>Đăng nhập / Đăng ký</button>',
        "    </div>",
        "  </div>",
        "</aside>"
    ].join("");
    var announcementMarkup = activePage === "products" || activePage === "account" ? productAnnouncement : defaultAnnouncement;
    var mobileUtilityLinks = [
        '<li><button class="block w-full rounded-xl px-4 py-3 text-left font-medium transition' + (activePage === "account" ? " bg-rose-50 text-rose-600" : " text-neutral-700 hover:bg-rose-50 hover:text-rose-600") + '" type="button" data-account-modal-trigger>Đăng nhập / Đăng ký</button></li>',
        '<li><a class="block rounded-xl px-4 py-3 font-medium transition' + (activePage === "cart" ? " bg-rose-50 text-rose-600" : " text-neutral-700 hover:bg-rose-50 hover:text-rose-600") + '" href="cart.html"' + (activePage === "cart" ? ' aria-current="page"' : "") + '>Giỏ hàng</a></li>'
    ].join("");

    navigationRoot.className = "sticky top-0 z-50";
    navigationRoot.innerHTML = [
        announcementMarkup,
        '<header class="relative border-b border-rose-100 bg-white/95 shadow-sm backdrop-blur-lg" data-primary-header>',
        '  <div class="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">',
        '    <a class="relative shrink-0 py-2 text-center" href="index.html?popup=seen" aria-label="Trang chủ 3CÊM">',
        '      <span class="block font-brand text-[33px] font-bold leading-[0.88] tracking-[-0.05em] text-rose-600"><span class="relative top-[2px]">3</span><span class="relative -top-px -ml-[0.04em]">CÊM</span></span>',
        '      <span class="mt-1 block text-[8px] font-semibold uppercase tracking-[0.5em] text-rose-300">Beauty</span>',
        "    </a>",
        '    <nav class="hidden flex-1 justify-center lg:flex" aria-label="Menu chính">',
        '      <ul class="flex items-center gap-5 xl:gap-8">' + desktopLinks + "</ul>",
        "    </nav>",
        '    <div class="hidden shrink-0 items-center gap-2 lg:flex">',
        '      <button class="search-toggle-button flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-rose-50 hover:text-rose-600" id="searchToggle" type="button" aria-label="Mở ô tìm kiếm" aria-expanded="false">',
        '        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>',
        "      </button>",
        '      <a class="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-rose-50 hover:text-rose-600" href="cart.html" aria-label="Giỏ hàng">',
        '        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path></svg>',
        '        <span class="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white" id="cartCount">0</span>',
        "      </a>",
        "    </div>",
        '    <div class="flex shrink-0 items-center gap-1 lg:hidden">',
        '      <button class="search-toggle-button flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-rose-50 hover:text-rose-600" id="mobileSearchToggle" type="button" aria-label="Mở ô tìm kiếm" aria-expanded="false"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg></button>',
        '      <a class="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-rose-50 hover:text-rose-600" href="cart.html" aria-label="Giỏ hàng"><svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path></svg><span class="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white" id="mobileCartCount">0</span></a>',
        '      <button class="ml-1 flex h-10 w-10 items-center justify-center rounded-xl border border-rose-100" id="menuToggle" type="button" aria-label="Mở menu" aria-controls="mobileMenu" aria-expanded="false"><span class="flex flex-col gap-1.5"><span class="h-0.5 w-5 bg-neutral-800"></span><span class="h-0.5 w-5 bg-neutral-800"></span><span class="h-0.5 w-5 bg-neutral-800"></span></span></button>',
        "    </div>",
        "  </div>",
        '  <div class="absolute left-0 right-0 top-full hidden border-t border-rose-100 bg-white p-4 shadow-md" id="searchPanel" data-search-panel>',
        '    <div class="mx-auto flex max-w-[45rem] items-center gap-3">',
        '    <form class="flex min-w-0 flex-1 overflow-hidden rounded-2xl border border-[#F5CBD8] bg-[#FFF3F7]" id="headerSearch" data-header-search-form>',
        '      <label class="sr-only" for="homeSearchInput">Tìm kiếm sản phẩm</label>',
        '      <input class="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-[#C88FA3]" id="homeSearchInput" type="search" placeholder="Tìm sản phẩm bạn yêu thích...">',
        '      <button class="bg-[#F7B6C9] px-6 text-sm font-semibold text-[#9B3157] transition hover:bg-[#EEA4BD]" type="submit">Tìm kiếm</button>',
        "    </form>",
        '    <button class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rose-200 bg-white text-lg leading-none text-rose-600 transition hover:bg-rose-50" type="button" data-search-close aria-label="Đóng ô tìm kiếm">×</button>',
        "    </div>",
        "  </div>",
        '  <button class="fixed inset-0 z-40 hidden bg-neutral-950/30 lg:hidden" type="button" data-menu-backdrop aria-label="Đóng menu"></button>',
        '  <nav class="relative z-50 hidden max-h-[calc(100vh-76px)] overflow-y-auto border-t border-rose-100 bg-white px-4 py-4 shadow-md lg:hidden" id="mobileMenu" data-mobile-menu aria-label="Menu di động">',
        '    <div class="mb-2 flex items-center justify-between px-2"><strong class="text-sm text-rose-600">Menu</strong><button class="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-xl text-rose-600" type="button" data-menu-close aria-label="Đóng menu">×</button></div>',
        '    <ul class="space-y-1 text-sm">' + mobileLinks + mobileUtilityLinks + "</ul>",
        "  </nav>",
        "</header>"
    ].join("");

    if (commonHeader) { commonHeader.initializeHeader(navigationRoot); }
    if (commonHeader && commonHeader.initializeHeaderSearch) { commonHeader.initializeHeaderSearch(navigationRoot); }
    if (commonHeader && commonHeader.normalizeFooterAndContact) { commonHeader.normalizeFooterAndContact(); }

    var searchCloseButton = navigationRoot.querySelector("[data-search-close]");
    if (searchCloseButton) {
        searchCloseButton.addEventListener("click", function () {
            var searchPanel = navigationRoot.querySelector("#searchPanel");
            if (searchPanel) {
                searchPanel.classList.add("hidden");
            }
            navigationRoot.querySelectorAll(".search-toggle-button").forEach(function (button) {
                button.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Giữ thanh thông báo ổn định. Trình duyệt có thể khôi phục vị trí cuộn khi
    // tải lại file HTML; co thanh theo scrollY khiến chữ bị cắt ngay lúc mở trang.
})();
